namespace JewelCraft.API.Models.Entities;

public class Material
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public decimal PricePerGram { get; set; }
    public string ColorHex { get; set; } = string.Empty;
    public string? TextureUrl { get; set; }

    public ICollection<SavedDesign> SavedDesigns { get; set; } = new List<SavedDesign>();
}
