namespace JewelCraft.API.Models.Entities;

/// <summary>
/// Order entity — represents a placed customer order.
/// Contains order number, total amount, payment info, shipping address,
/// and links to order items and status history for tracking.
/// Status flow: Placed → Processing → Shipped → Delivered
/// </summary>
public class Order
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public string OrderNumber { get; set; } = string.Empty;
    public decimal TotalAmount { get; set; }
    public string Status { get; set; } = "Placed";
    public string? ShippingAddress { get; set; }
    public string PaymentStatus { get; set; } = "Pending";
    public string? PaymentId { get; set; }
    public DateTime OrderDate { get; set; } = DateTime.UtcNow;

    public User User { get; set; } = null!;
    public ICollection<OrderItem> OrderItems { get; set; } = new List<OrderItem>();
    public ICollection<OrderStatusHistory> StatusHistory { get; set; } = new List<OrderStatusHistory>();
}
