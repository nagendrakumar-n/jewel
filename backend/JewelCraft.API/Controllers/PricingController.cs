using Microsoft.AspNetCore.Mvc;
using JewelCraft.API.Models.DTOs;
using JewelCraft.API.Services;

namespace JewelCraft.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PricingController : ControllerBase
{
    private readonly IPricingService _pricingService;

    public PricingController(IPricingService pricingService)
    {
        _pricingService = pricingService;
    }

    /// <summary>Calculate price based on design parameters (no auth required)</summary>
    [HttpPost("calculate")]
    public async Task<ActionResult<PricingResponseDto>> Calculate([FromBody] PricingRequestDto dto)
    {
        try
        {
            var result = await _pricingService.CalculatePriceAsync(dto);
            return Ok(result);
        }
        catch (KeyNotFoundException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }
}
