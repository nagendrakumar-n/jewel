using JewelCraft.API.Models.DTOs;

namespace JewelCraft.API.Services;

public interface IPricingService
{
    Task<PricingResponseDto> CalculatePriceAsync(PricingRequestDto dto);
}
