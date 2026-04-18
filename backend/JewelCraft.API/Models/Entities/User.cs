namespace JewelCraft.API.Models.Entities;

/// <summary>
/// User entity — represents a registered customer in JewelCraft.
/// Linked to saved designs, cart items, and orders via navigation properties.
/// Password is stored as a BCrypt hash (never plain text).
/// </summary>
public class User
{
    public int Id { get; set; }
    public string Email { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty;
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string? Phone { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    // Navigation properties
    public ICollection<SavedDesign> SavedDesigns { get; set; } = new List<SavedDesign>();
    public ICollection<CartItem> CartItems { get; set; } = new List<CartItem>();
    public ICollection<Order> Orders { get; set; } = new List<Order>();
}
