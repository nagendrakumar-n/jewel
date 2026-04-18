namespace JewelCraft.API.Models.Entities;

public class OrderItem
{
    public int Id { get; set; }
    public int OrderId { get; set; }
    public int SavedDesignId { get; set; }
    public int Quantity { get; set; } = 1;
    public decimal UnitPrice { get; set; }

    public Order Order { get; set; } = null!;
    public SavedDesign SavedDesign { get; set; } = null!;
}
