using JewelCraft.API.Models.DTOs;

namespace JewelCraft.API.Services;

public interface IOrderService
{
    Task<OrderResponseDto> CreateOrderAsync(int userId, CreateOrderDto dto);
    Task<List<OrderResponseDto>> GetUserOrdersAsync(int userId);
    Task<OrderResponseDto?> GetOrderAsync(int userId, int orderId);
}
