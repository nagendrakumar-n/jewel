namespace JewelCraft.API.Models.Entities;

/// <summary>
/// SavedDesign entity — stores all customization choices for a jewellery design.
/// Each design captures the selected type, material, stone, shape, size, engraving,
/// fingerprint, and the auto-calculated price. Designs can be temporary (auto-saved)
/// or permanent (explicitly saved by the user).
/// </summary>
public class SavedDesign
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public int JewelleryTypeId { get; set; }
    public int MaterialId { get; set; }
    public int? StoneId { get; set; }
    public string ShapeStyle { get; set; } = string.Empty;
    public decimal Size { get; set; }
    public string? EngravingText { get; set; }
    public string? EngravingFont { get; set; }
    public string? FingerprintImageUrl { get; set; }
    public decimal? StoneSize { get; set; }
    public string? StoneColor { get; set; }
    public string? StonePlacement { get; set; }
    public decimal CalculatedPrice { get; set; }
    public bool IsTemporary { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    // Navigation
    public User User { get; set; } = null!;
    public JewelleryType JewelleryType { get; set; } = null!;
    public Material Material { get; set; } = null!;
    public Stone? Stone { get; set; }
}
