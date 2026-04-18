using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using JewelCraft.API.Models.DTOs;
using JewelCraft.API.Services;

namespace JewelCraft.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class DesignsController : ControllerBase
{
    private readonly IDesignService _designService;

    public DesignsController(IDesignService designService)
    {
        _designService = designService;
    }

    /// <summary>Save a new design</summary>
    [HttpPost]
    public async Task<ActionResult<DesignResponseDto>> Save([FromBody] SaveDesignDto dto)
    {
        var result = await _designService.SaveDesignAsync(GetUserId(), dto);
        return CreatedAtAction(nameof(GetById), new { id = result.Id }, result);
    }

    /// <summary>Update an existing design</summary>
    [HttpPut("{id}")]
    public async Task<ActionResult<DesignResponseDto>> Update(int id, [FromBody] SaveDesignDto dto)
    {
        try
        {
            var result = await _designService.UpdateDesignAsync(GetUserId(), id, dto);
            return Ok(result);
        }
        catch (KeyNotFoundException)
        {
            return NotFound();
        }
    }

    /// <summary>Get all saved designs for current user</summary>
    [HttpGet]
    public async Task<ActionResult<List<DesignResponseDto>>> GetAll()
    {
        var designs = await _designService.GetUserDesignsAsync(GetUserId());
        return Ok(designs);
    }

    /// <summary>Get a specific design by ID</summary>
    [HttpGet("{id}")]
    public async Task<ActionResult<DesignResponseDto>> GetById(int id)
    {
        var design = await _designService.GetDesignAsync(GetUserId(), id);
        if (design == null) return NotFound();
        return Ok(design);
    }

    /// <summary>Delete a saved design</summary>
    [HttpDelete("{id}")]
    public async Task<ActionResult> Delete(int id)
    {
        var deleted = await _designService.DeleteDesignAsync(GetUserId(), id);
        if (!deleted) return NotFound();
        return NoContent();
    }

    private int GetUserId() =>
        int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
}
