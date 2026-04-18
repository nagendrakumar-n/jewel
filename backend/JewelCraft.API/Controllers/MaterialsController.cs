using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using JewelCraft.API.Data;
using JewelCraft.API.Models.DTOs;

namespace JewelCraft.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MaterialsController : ControllerBase
{
    private readonly JewelCraftDbContext _db;

    public MaterialsController(JewelCraftDbContext db) => _db = db;

    /// <summary>Get all available materials with pricing</summary>
    [HttpGet]
    public async Task<ActionResult<List<MaterialDto>>> GetAll()
    {
        var materials = await _db.Materials
            .Select(m => new MaterialDto
            {
                Id = m.Id,
                Name = m.Name,
                PricePerGram = m.PricePerGram,
                ColorHex = m.ColorHex,
                TextureUrl = m.TextureUrl
            })
            .ToListAsync();

        return Ok(materials);
    }

    /// <summary>Get material by ID</summary>
    [HttpGet("{id}")]
    public async Task<ActionResult<MaterialDto>> GetById(int id)
    {
        var m = await _db.Materials.FindAsync(id);
        if (m == null) return NotFound();

        return Ok(new MaterialDto
        {
            Id = m.Id,
            Name = m.Name,
            PricePerGram = m.PricePerGram,
            ColorHex = m.ColorHex,
            TextureUrl = m.TextureUrl
        });
    }
}
