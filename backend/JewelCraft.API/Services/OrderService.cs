using Microsoft.EntityFrameworkCore;
using JewelCraft.API.Data;
using JewelCraft.API.Models.DTOs;
using JewelCraft.API.Models.Entities;

namespace JewelCraft.API.Services;

public class OrderService : IOrderService
{
    private readonly JewelCraftDbContext _db;
    private readonly IEmailService _email;

    public OrderService(JewelCraftDbContext db, IEmailService email)
    {
        _db = db;
        _email = email;
    }

    public async Task<OrderResponseDto> CreateOrderAsync(int userId, CreateOrderDto dto)
    {
        var cartItems = await _db.CartItems
            .Include(c => c.SavedDesign)
                .ThenInclude(d => d.JewelleryType)
            .Include(c => c.SavedDesign)
                .ThenInclude(d => d.Material)
            .Include(c => c.SavedDesign)
                .ThenInclude(d => d.Stone)
            .Where(c => c.UserId == userId)
            .ToListAsync();

        if (!cartItems.Any())
            throw new InvalidOperationException("Cart is empty.");

        var orderNumber = $"JC-{DateTime.UtcNow:yyyyMMdd}-{Guid.NewGuid().ToString()[..6].ToUpper()}";

        var order = new Order
        {
            UserId = userId,
            OrderNumber = orderNumber,
            ShippingAddress = dto.ShippingAddress,
            OrderDate = DateTime.UtcNow,
            Status = "Placed",
            PaymentStatus = "Paid", // Mock payment
            PaymentId = $"mock_{Guid.NewGuid():N}",
            TotalAmount = cartItems.Sum(c => c.SavedDesign.CalculatedPrice * c.Quantity)
        };

        _db.Orders.Add(order);
        await _db.SaveChangesAsync();

        // Create order items
        foreach (var cartItem in cartItems)
        {
            _db.OrderItems.Add(new OrderItem
            {
                OrderId = order.Id,
                SavedDesignId = cartItem.SavedDesignId,
                Quantity = cartItem.Quantity,
                UnitPrice = cartItem.SavedDesign.CalculatedPrice
            });
        }

        // Add initial status
        _db.OrderStatusHistories.Add(new OrderStatusHistory
        {
            OrderId = order.Id,
            Status = "Placed",
            Notes = "Order placed successfully.",
            ChangedAt = DateTime.UtcNow
        });

        // Clear cart
        _db.CartItems.RemoveRange(cartItems);

        await _db.SaveChangesAsync();

        // Send email (fire-and-forget)
        var user = await _db.Users.FindAsync(userId);
        if (user != null)
        {
            _ = _email.SendOrderConfirmationAsync(user.Email, orderNumber, order.TotalAmount);
        }

        return await GetOrderAsync(userId, order.Id) ?? throw new Exception("Failed to load order.");
    }

    public async Task<List<OrderResponseDto>> GetUserOrdersAsync(int userId)
    {
        var orders = await _db.Orders
            .Include(o => o.OrderItems)
                .ThenInclude(oi => oi.SavedDesign)
                    .ThenInclude(d => d.JewelleryType)
            .Include(o => o.OrderItems)
                .ThenInclude(oi => oi.SavedDesign)
                    .ThenInclude(d => d.Material)
            .Include(o => o.StatusHistory)
            .Where(o => o.UserId == userId)
            .OrderByDescending(o => o.OrderDate)
            .ToListAsync();

        return orders.Select(MapToDto).ToList();
    }

    public async Task<OrderResponseDto?> GetOrderAsync(int userId, int orderId)
    {
        var order = await _db.Orders
            .Include(o => o.OrderItems)
                .ThenInclude(oi => oi.SavedDesign)
                    .ThenInclude(d => d.JewelleryType)
            .Include(o => o.OrderItems)
                .ThenInclude(oi => oi.SavedDesign)
                    .ThenInclude(d => d.Material)
            .Include(o => o.OrderItems)
                .ThenInclude(oi => oi.SavedDesign)
                    .ThenInclude(d => d.Stone)
            .Include(o => o.StatusHistory)
            .FirstOrDefaultAsync(o => o.Id == orderId && o.UserId == userId);

        return order == null ? null : MapToDto(order);
    }

    private static OrderResponseDto MapToDto(Order order)
    {
        return new OrderResponseDto
        {
            Id = order.Id,
            OrderNumber = order.OrderNumber,
            TotalAmount = order.TotalAmount,
            Status = order.Status,
            PaymentStatus = order.PaymentStatus,
            ShippingAddress = order.ShippingAddress,
            OrderDate = order.OrderDate,
            Items = order.OrderItems.Select(oi => new OrderItemDto
            {
                Id = oi.Id,
                Quantity = oi.Quantity,
                UnitPrice = oi.UnitPrice,
                Design = new DesignResponseDto
                {
                    Id = oi.SavedDesign.Id,
                    JewelleryTypeId = oi.SavedDesign.JewelleryTypeId,
                    JewelleryTypeName = oi.SavedDesign.JewelleryType?.Name ?? "",
                    MaterialId = oi.SavedDesign.MaterialId,
                    MaterialName = oi.SavedDesign.Material?.Name ?? "",
                    StoneId = oi.SavedDesign.StoneId,
                    StoneName = oi.SavedDesign.Stone?.Name,
                    ShapeStyle = oi.SavedDesign.ShapeStyle,
                    Size = oi.SavedDesign.Size,
                    EngravingText = oi.SavedDesign.EngravingText,
                    CalculatedPrice = oi.SavedDesign.CalculatedPrice
                }
            }).ToList(),
            StatusHistory = order.StatusHistory
                .OrderByDescending(h => h.ChangedAt)
                .Select(h => new OrderStatusDto
                {
                    Status = h.Status,
                    Notes = h.Notes,
                    ChangedAt = h.ChangedAt
                }).ToList()
        };
    }
}
