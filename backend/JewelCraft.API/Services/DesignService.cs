using Microsoft.EntityFrameworkCore;
using JewelCraft.API.Data;
using JewelCraft.API.Models.DTOs;
using JewelCraft.API.Models.Entities;

namespace JewelCraft.API.Services;

public class DesignService : IDesignService
{
    private readonly JewelCraftDbContext _db;
    private readonly IPricingService _pricing;

    public DesignService(JewelCraftDbContext db, IPricingService pricing)
    {
        _db = db;
        _pricing = pricing;
    }

    public async Task<DesignResponseDto> SaveDesignAsync(int userId, SaveDesignDto dto)
    {
        var price = await _pricing.CalculatePriceAsync(new PricingRequestDto
        {
            JewelleryTypeId = dto.JewelleryTypeId,
            MaterialId = dto.MaterialId,
            StoneId = dto.StoneId,
            ShapeStyle = dto.ShapeStyle,
            Size = dto.Size,
            EngravingText = dto.EngravingText,
            HasFingerprint = !string.IsNullOrEmpty(dto.FingerprintImageUrl),
            StoneSize = dto.StoneSize
        });

        var design = new SavedDesign
        {
            UserId = userId,
            JewelleryTypeId = dto.JewelleryTypeId,
            MaterialId = dto.MaterialId,
            StoneId = dto.StoneId,
            ShapeStyle = dto.ShapeStyle,
            Size = dto.Size,
            EngravingText = dto.EngravingText,
            EngravingFont = dto.EngravingFont,
            FingerprintImageUrl = dto.FingerprintImageUrl,
            StoneSize = dto.StoneSize,
            StoneColor = dto.StoneColor,
            StonePlacement = dto.StonePlacement,
            CalculatedPrice = price.TotalPrice,
            IsTemporary = dto.IsTemporary,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        _db.SavedDesigns.Add(design);
        await _db.SaveChangesAsync();

        return await MapToDto(design);
    }

    public async Task<DesignResponseDto> UpdateDesignAsync(int userId, int designId, SaveDesignDto dto)
    {
        var design = await _db.SavedDesigns
            .FirstOrDefaultAsync(d => d.Id == designId && d.UserId == userId)
            ?? throw new KeyNotFoundException("Design not found.");

        var price = await _pricing.CalculatePriceAsync(new PricingRequestDto
        {
            JewelleryTypeId = dto.JewelleryTypeId,
            MaterialId = dto.MaterialId,
            StoneId = dto.StoneId,
            ShapeStyle = dto.ShapeStyle,
            Size = dto.Size,
            EngravingText = dto.EngravingText,
            HasFingerprint = !string.IsNullOrEmpty(dto.FingerprintImageUrl),
            StoneSize = dto.StoneSize
        });

        design.JewelleryTypeId = dto.JewelleryTypeId;
        design.MaterialId = dto.MaterialId;
        design.StoneId = dto.StoneId;
        design.ShapeStyle = dto.ShapeStyle;
        design.Size = dto.Size;
        design.EngravingText = dto.EngravingText;
        design.EngravingFont = dto.EngravingFont;
        design.FingerprintImageUrl = dto.FingerprintImageUrl;
        design.StoneSize = dto.StoneSize;
        design.StoneColor = dto.StoneColor;
        design.StonePlacement = dto.StonePlacement;
        design.CalculatedPrice = price.TotalPrice;
        design.IsTemporary = dto.IsTemporary;
        design.UpdatedAt = DateTime.UtcNow;

        await _db.SaveChangesAsync();
        return await MapToDto(design);
    }

    public async Task<List<DesignResponseDto>> GetUserDesignsAsync(int userId)
    {
        var designs = await _db.SavedDesigns
            .Include(d => d.JewelleryType)
            .Include(d => d.Material)
            .Include(d => d.Stone)
            .Where(d => d.UserId == userId && !d.IsTemporary)
            .OrderByDescending(d => d.UpdatedAt)
            .ToListAsync();

        return designs.Select(d => new DesignResponseDto
        {
            Id = d.Id,
            JewelleryTypeId = d.JewelleryTypeId,
            JewelleryTypeName = d.JewelleryType.Name,
            MaterialId = d.MaterialId,
            MaterialName = d.Material.Name,
            StoneId = d.StoneId,
            StoneName = d.Stone?.Name,
            ShapeStyle = d.ShapeStyle,
            Size = d.Size,
            EngravingText = d.EngravingText,
            EngravingFont = d.EngravingFont,
            FingerprintImageUrl = d.FingerprintImageUrl,
            StoneSize = d.StoneSize,
            StoneColor = d.StoneColor,
            StonePlacement = d.StonePlacement,
            CalculatedPrice = d.CalculatedPrice,
            CreatedAt = d.CreatedAt,
            UpdatedAt = d.UpdatedAt
        }).ToList();
    }

    public async Task<DesignResponseDto?> GetDesignAsync(int userId, int designId)
    {
        var design = await _db.SavedDesigns
            .Include(d => d.JewelleryType)
            .Include(d => d.Material)
            .Include(d => d.Stone)
            .FirstOrDefaultAsync(d => d.Id == designId && d.UserId == userId);

        return design == null ? null : await MapToDto(design);
    }

    public async Task<bool> DeleteDesignAsync(int userId, int designId)
    {
        var design = await _db.SavedDesigns
            .FirstOrDefaultAsync(d => d.Id == designId && d.UserId == userId);

        if (design == null) return false;

        _db.SavedDesigns.Remove(design);
        await _db.SaveChangesAsync();
        return true;
    }

    private async Task<DesignResponseDto> MapToDto(SavedDesign design)
    {
        if (design.JewelleryType == null)
            await _db.Entry(design).Reference(d => d.JewelleryType).LoadAsync();
        if (design.Material == null)
            await _db.Entry(design).Reference(d => d.Material).LoadAsync();
        if (design.StoneId.HasValue && design.Stone == null)
            await _db.Entry(design).Reference(d => d.Stone).LoadAsync();

        return new DesignResponseDto
        {
            Id = design.Id,
            JewelleryTypeId = design.JewelleryTypeId,
            JewelleryTypeName = design.JewelleryType.Name,
            MaterialId = design.MaterialId,
            MaterialName = design.Material.Name,
            StoneId = design.StoneId,
            StoneName = design.Stone?.Name,
            ShapeStyle = design.ShapeStyle,
            Size = design.Size,
            EngravingText = design.EngravingText,
            EngravingFont = design.EngravingFont,
            FingerprintImageUrl = design.FingerprintImageUrl,
            StoneSize = design.StoneSize,
            StoneColor = design.StoneColor,
            StonePlacement = design.StonePlacement,
            CalculatedPrice = design.CalculatedPrice,
            CreatedAt = design.CreatedAt,
            UpdatedAt = design.UpdatedAt
        };
    }
}
