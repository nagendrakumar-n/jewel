namespace JewelCraft.API.Models.Entities;

public class Stone
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Type { get; set; } = string.Empty;
    public decimal BasePricePerCarat { get; set; }
    public string ColorOptions { get; set; } = "[]"; // JSON array of color hex values

    public ICollection<SavedDesign> SavedDesigns { get; set; } = new List<SavedDesign>();
}
