using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using JewelCraft.API.Data;
using JewelCraft.API.Models.DTOs;

namespace JewelCraft.API.Controllers;

[ApiController]
[Route("api/jewellery-types")]
public class JewelleryTypesController : ControllerBase
{
    private readonly JewelCraftDbContext _db;

    public JewelleryTypesController(JewelCraftDbContext db) => _db = db;

    /// <summary>Get all jewellery types</summary>
    [HttpGet]
    public async Task<ActionResult<List<JewelleryTypeDto>>> GetAll()
    {
        var types = await _db.JewelleryTypes
            .Select(t => new JewelleryTypeDto
            {
                Id = t.Id,
                Name = t.Name,
                Description = t.Description,
                IconUrl = t.IconUrl
            })
            .ToListAsync();

        return Ok(types);
    }

    /// <summary>Get a jewellery type by ID</summary>
    [HttpGet("{id}")]
    public async Task<ActionResult<JewelleryTypeDto>> GetById(int id)
    {
        var type = await _db.JewelleryTypes.FindAsync(id);
        if (type == null) return NotFound();

        return Ok(new JewelleryTypeDto
        {
            Id = type.Id,
            Name = type.Name,
            Description = type.Description,
            IconUrl = type.IconUrl
        });
    }
}
