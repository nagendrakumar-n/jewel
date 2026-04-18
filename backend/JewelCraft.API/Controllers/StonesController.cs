using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using JewelCraft.API.Data;
using JewelCraft.API.Models.DTOs;

namespace JewelCraft.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class StonesController : ControllerBase
{
    private readonly JewelCraftDbContext _db;

    public StonesController(JewelCraftDbContext db) => _db = db;

    /// <summary>Get all available stones</summary>
    [HttpGet]
    public async Task<ActionResult<List<StoneDto>>> GetAll()
    {
        var stones = await _db.Stones.ToListAsync();

        var dtos = stones.Select(s => new StoneDto
        {
            Id = s.Id,
            Name = s.Name,
            Type = s.Type,
            BasePricePerCarat = s.BasePricePerCarat,
            ColorOptions = JsonSerializer.Deserialize<List<string>>(s.ColorOptions) ?? new()
        }).ToList();

        return Ok(dtos);
    }

    /// <summary>Get stone by ID</summary>
    [HttpGet("{id}")]
    public async Task<ActionResult<StoneDto>> GetById(int id)
    {
        var s = await _db.Stones.FindAsync(id);
        if (s == null) return NotFound();

        return Ok(new StoneDto
        {
            Id = s.Id,
            Name = s.Name,
            Type = s.Type,
            BasePricePerCarat = s.BasePricePerCarat,
            ColorOptions = JsonSerializer.Deserialize<List<string>>(s.ColorOptions) ?? new()
        });
    }
}
