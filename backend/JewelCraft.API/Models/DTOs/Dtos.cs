using System.ComponentModel.DataAnnotations;

namespace JewelCraft.API.Models.DTOs;

// ── Auth DTOs ──
public class RegisterDto
{
    [Required, EmailAddress]
    public string Email { get; set; } = string.Empty;

    [Required, MinLength(8)]
    public string Password { get; set; } = string.Empty;

    [Required]
    public string FirstName { get; set; } = string.Empty;

    [Required]
    public string LastName { get; set; } = string.Empty;

    public string? Phone { get; set; }
}

public class LoginDto
{
    [Required, EmailAddress]
    public string Email { get; set; } = string.Empty;

    [Required]
    public string Password { get; set; } = string.Empty;
}

public class AuthResponseDto
{
    public string Token { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public int UserId { get; set; }
}

public class ProfileDto
{
    public int Id { get; set; }
    public string Email { get; set; } = string.Empty;
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string? Phone { get; set; }
    public DateTime CreatedAt { get; set; }
}

public class UpdateProfileDto
{
    [Required]
    public string FirstName { get; set; } = string.Empty;
    [Required]
    public string LastName { get; set; } = string.Empty;
    public string? Phone { get; set; }
}

// ── Design DTOs ──
public class SaveDesignDto
{
    [Required]
    public int JewelleryTypeId { get; set; }
    [Required]
    public int MaterialId { get; set; }
    public int? StoneId { get; set; }
    [Required]
    public string ShapeStyle { get; set; } = string.Empty;
    [Required]
    public decimal Size { get; set; }
    public string? EngravingText { get; set; }
    public string? EngravingFont { get; set; }
    public string? FingerprintImageUrl { get; set; }
    public decimal? StoneSize { get; set; }
    public string? StoneColor { get; set; }
    public string? StonePlacement { get; set; }
    public bool IsTemporary { get; set; }
}

public class DesignResponseDto
{
    public int Id { get; set; }
    public int JewelleryTypeId { get; set; }
    public string JewelleryTypeName { get; set; } = string.Empty;
    public int MaterialId { get; set; }
    public string MaterialName { get; set; } = string.Empty;
    public int? StoneId { get; set; }
    public string? StoneName { get; set; }
    public string ShapeStyle { get; set; } = string.Empty;
    public decimal Size { get; set; }
    public string? EngravingText { get; set; }
    public string? EngravingFont { get; set; }
    public string? FingerprintImageUrl { get; set; }
    public decimal? StoneSize { get; set; }
    public string? StoneColor { get; set; }
    public string? StonePlacement { get; set; }
    public decimal CalculatedPrice { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
}

// ── Pricing DTOs ──
public class PricingRequestDto
{
    public int JewelleryTypeId { get; set; }
    public int MaterialId { get; set; }
    public int? StoneId { get; set; }
    public string ShapeStyle { get; set; } = string.Empty;
    public decimal Size { get; set; }
    public string? EngravingText { get; set; }
    public bool HasFingerprint { get; set; }
    public decimal? StoneSize { get; set; }
}

public class PricingResponseDto
{
    public decimal MaterialCost { get; set; }
    public decimal StoneCost { get; set; }
    public decimal EngravingCost { get; set; }
    public decimal FingerprintCost { get; set; }
    public decimal BaseCost { get; set; }
    public decimal ShapeMultiplierCost { get; set; }
    public decimal TotalPrice { get; set; }
}

// ── Cart DTOs ──
public class AddToCartDto
{
    [Required]
    public int SavedDesignId { get; set; }
    public int Quantity { get; set; } = 1;
}

public class CartItemResponseDto
{
    public int Id { get; set; }
    public int SavedDesignId { get; set; }
    public DesignResponseDto Design { get; set; } = null!;
    public int Quantity { get; set; }
    public decimal Subtotal { get; set; }
    public DateTime AddedAt { get; set; }
}

// ── Order DTOs ──
public class CreateOrderDto
{
    [Required]
    public string ShippingAddress { get; set; } = string.Empty;
    public string PaymentMethod { get; set; } = "mock";
}

public class OrderResponseDto
{
    public int Id { get; set; }
    public string OrderNumber { get; set; } = string.Empty;
    public decimal TotalAmount { get; set; }
    public string Status { get; set; } = string.Empty;
    public string PaymentStatus { get; set; } = string.Empty;
    public string? ShippingAddress { get; set; }
    public DateTime OrderDate { get; set; }
    public List<OrderItemDto> Items { get; set; } = new();
    public List<OrderStatusDto> StatusHistory { get; set; } = new();
}

public class OrderItemDto
{
    public int Id { get; set; }
    public DesignResponseDto Design { get; set; } = null!;
    public int Quantity { get; set; }
    public decimal UnitPrice { get; set; }
}

public class OrderStatusDto
{
    public string Status { get; set; } = string.Empty;
    public string? Notes { get; set; }
    public DateTime ChangedAt { get; set; }
}

// ── Catalog DTOs ──
public class JewelleryTypeDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string IconUrl { get; set; } = string.Empty;
}

public class MaterialDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public decimal PricePerGram { get; set; }
    public string ColorHex { get; set; } = string.Empty;
    public string? TextureUrl { get; set; }
}

public class StoneDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Type { get; set; } = string.Empty;
    public decimal BasePricePerCarat { get; set; }
    public List<string> ColorOptions { get; set; } = new();
}
