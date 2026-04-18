using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using JewelCraft.API.Data;
using JewelCraft.API.Models.DTOs;
using JewelCraft.API.Models.Entities;

namespace JewelCraft.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class CartController : ControllerBase
{
    private readonly JewelCraftDbContext _db;

    public CartController(JewelCraftDbContext db) => _db = db;

    /// <summary>Get cart items for current user</summary>
    [HttpGet]
    public async Task<ActionResult<List<CartItemResponseDto>>> GetCart()
    {
        var userId = GetUserId();
        var items = await _db.CartItems
            .Include(c => c.SavedDesign)
                .ThenInclude(d => d.JewelleryType)
            .Include(c => c.SavedDesign)
                .ThenInclude(d => d.Material)
            .Include(c => c.SavedDesign)
                .ThenInclude(d => d.Stone)
            .Where(c => c.UserId == userId)
            .OrderByDescending(c => c.AddedAt)
            .ToListAsync();

        var dtos = items.Select(c => new CartItemResponseDto
        {
            Id = c.Id,
            SavedDesignId = c.SavedDesignId,
            Quantity = c.Quantity,
            Subtotal = c.SavedDesign.CalculatedPrice * c.Quantity,
            AddedAt = c.AddedAt,
            Design = new DesignResponseDto
            {
                Id = c.SavedDesign.Id,
                JewelleryTypeId = c.SavedDesign.JewelleryTypeId,
                JewelleryTypeName = c.SavedDesign.JewelleryType.Name,
                MaterialId = c.SavedDesign.MaterialId,
                MaterialName = c.SavedDesign.Material.Name,
                StoneId = c.SavedDesign.StoneId,
                StoneName = c.SavedDesign.Stone?.Name,
                ShapeStyle = c.SavedDesign.ShapeStyle,
                Size = c.SavedDesign.Size,
                EngravingText = c.SavedDesign.EngravingText,
                CalculatedPrice = c.SavedDesign.CalculatedPrice
            }
        }).ToList();

        return Ok(dtos);
    }

    /// <summary>Add a saved design to cart</summary>
    [HttpPost]
    public async Task<ActionResult<CartItemResponseDto>> AddToCart([FromBody] AddToCartDto dto)
    {
        var userId = GetUserId();

        var design = await _db.SavedDesigns.FindAsync(dto.SavedDesignId);
        if (design == null || design.UserId != userId)
            return BadRequest(new { message = "Design not found." });

        // Check if already in cart
        var existing = await _db.CartItems
            .FirstOrDefaultAsync(c => c.UserId == userId && c.SavedDesignId == dto.SavedDesignId);

        if (existing != null)
        {
            existing.Quantity += dto.Quantity;
        }
        else
        {
            _db.CartItems.Add(new CartItem
            {
                UserId = userId,
                SavedDesignId = dto.SavedDesignId,
                Quantity = dto.Quantity,
                AddedAt = DateTime.UtcNow
            });
        }

        await _db.SaveChangesAsync();
        return Ok(new { message = "Added to cart." });
    }

    /// <summary>Remove an item from cart</summary>
    [HttpDelete("{id}")]
    public async Task<ActionResult> RemoveFromCart(int id)
    {
        var userId = GetUserId();
        var item = await _db.CartItems.FirstOrDefaultAsync(c => c.Id == id && c.UserId == userId);
        if (item == null) return NotFound();

        _db.CartItems.Remove(item);
        await _db.SaveChangesAsync();
        return NoContent();
    }

    /// <summary>Get cart item count</summary>
    [HttpGet("count")]
    public async Task<ActionResult<int>> GetCount()
    {
        var userId = GetUserId();
        var count = await _db.CartItems.Where(c => c.UserId == userId).SumAsync(c => c.Quantity);
        return Ok(count);
    }

    private int GetUserId() =>
        int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
}
