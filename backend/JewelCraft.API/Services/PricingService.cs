using Microsoft.EntityFrameworkCore;
using JewelCraft.API.Data;
using JewelCraft.API.Models.DTOs;

namespace JewelCraft.API.Services;

public class PricingService : IPricingService
{
    private readonly JewelCraftDbContext _db;

    // Base weight (grams) by jewellery type
    private static readonly Dictionary<int, decimal> BaseWeights = new()
    {
        { 1, 5.0m },   // Ring
        { 2, 8.0m },   // Pendant
        { 3, 15.0m },  // Bracelet
        { 4, 3.0m }    // Earring
    };

    // Shape complexity multipliers
    private static readonly Dictionary<string, decimal> ShapeMultipliers = new()
    {
        { "Classic Band", 1.0m },
        { "Solitaire", 1.2m },
        { "Halo", 1.5m },
        { "Three-Stone", 1.4m },
        { "Eternity", 1.6m },
        { "Heart", 1.3m },
        { "Oval", 1.1m },
        { "Teardrop", 1.2m },
        { "Circle", 1.0m },
        { "Cross", 1.3m },
        { "Chain", 1.0m },
        { "Bangle", 1.2m },
        { "Cuff", 1.4m },
        { "Tennis", 1.6m },
        { "Stud", 1.0m },
        { "Hoop", 1.1m },
        { "Drop", 1.2m },
        { "Chandelier", 1.5m }
    };

    private const decimal EngravingBaseFee = 25.00m;
    private const decimal EngravingPerCharFee = 2.50m;
    private const decimal FingerprintFee = 75.00m;
    private const decimal BaseCraftingFee = 50.00m;

    public PricingService(JewelCraftDbContext db)
    {
        _db = db;
    }

    public async Task<PricingResponseDto> CalculatePriceAsync(PricingRequestDto dto)
    {
        var material = await _db.Materials.FindAsync(dto.MaterialId);
        if (material == null)
            throw new KeyNotFoundException("Material not found.");

        // 1. Material cost: base weight * size factor * price per gram
        decimal baseWeight = BaseWeights.GetValueOrDefault(dto.JewelleryTypeId, 5.0m);
        decimal sizeFactor = dto.Size > 0 ? dto.Size / 7.0m : 1.0m; // Normalize around ring size 7
        decimal materialWeight = baseWeight * sizeFactor;
        decimal materialCost = materialWeight * material.PricePerGram;

        // 2. Stone cost
        decimal stoneCost = 0;
        if (dto.StoneId.HasValue)
        {
            var stone = await _db.Stones.FindAsync(dto.StoneId.Value);
            if (stone != null)
            {
                decimal stoneCarats = dto.StoneSize ?? 0.5m;
                stoneCost = stoneCarats * stone.BasePricePerCarat;
            }
        }

        // 3. Engraving cost
        decimal engravingCost = 0;
        if (!string.IsNullOrWhiteSpace(dto.EngravingText))
        {
            engravingCost = EngravingBaseFee + (dto.EngravingText.Length * EngravingPerCharFee);
        }

        // 4. Fingerprint cost
        decimal fingerprintCost = dto.HasFingerprint ? FingerprintFee : 0;

        // 5. Shape multiplier
        decimal shapeMultiplier = ShapeMultipliers.GetValueOrDefault(dto.ShapeStyle, 1.0m);
        decimal shapeMultiplierCost = (materialCost * shapeMultiplier) - materialCost;

        // Total
        decimal totalPrice = BaseCraftingFee + (materialCost * shapeMultiplier) + stoneCost + engravingCost + fingerprintCost;

        return new PricingResponseDto
        {
            BaseCost = BaseCraftingFee,
            MaterialCost = Math.Round(materialCost, 2),
            StoneCost = Math.Round(stoneCost, 2),
            EngravingCost = Math.Round(engravingCost, 2),
            FingerprintCost = Math.Round(fingerprintCost, 2),
            ShapeMultiplierCost = Math.Round(shapeMultiplierCost, 2),
            TotalPrice = Math.Round(totalPrice, 2)
        };
    }
}
