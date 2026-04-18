using Microsoft.EntityFrameworkCore;
using JewelCraft.API.Models.Entities;

namespace JewelCraft.API.Data;

public class JewelCraftDbContext : DbContext
{
    public JewelCraftDbContext(DbContextOptions<JewelCraftDbContext> options)
        : base(options) { }

    public DbSet<User> Users => Set<User>();
    public DbSet<JewelleryType> JewelleryTypes => Set<JewelleryType>();
    public DbSet<Material> Materials => Set<Material>();
    public DbSet<Stone> Stones => Set<Stone>();
    public DbSet<SavedDesign> SavedDesigns => Set<SavedDesign>();
    public DbSet<CartItem> CartItems => Set<CartItem>();
    public DbSet<Order> Orders => Set<Order>();
    public DbSet<OrderItem> OrderItems => Set<OrderItem>();
    public DbSet<OrderStatusHistory> OrderStatusHistories => Set<OrderStatusHistory>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // User
        modelBuilder.Entity<User>(e =>
        {
            e.HasIndex(u => u.Email).IsUnique();
            e.Property(u => u.Email).HasMaxLength(256);
            e.Property(u => u.FirstName).HasMaxLength(100);
            e.Property(u => u.LastName).HasMaxLength(100);
        });

        // Material
        modelBuilder.Entity<Material>(e =>
        {
            e.Property(m => m.PricePerGram).HasColumnType("decimal(18,2)");
        });

        // Stone
        modelBuilder.Entity<Stone>(e =>
        {
            e.Property(s => s.BasePricePerCarat).HasColumnType("decimal(18,2)");
        });

        // SavedDesign
        modelBuilder.Entity<SavedDesign>(e =>
        {
            e.Property(d => d.Size).HasColumnType("decimal(18,2)");
            e.Property(d => d.StoneSize).HasColumnType("decimal(18,2)");
            e.Property(d => d.CalculatedPrice).HasColumnType("decimal(18,2)");
            e.Property(d => d.EngravingText).HasMaxLength(100);
            e.Property(d => d.ShapeStyle).HasMaxLength(50);

            e.HasOne(d => d.User).WithMany(u => u.SavedDesigns).HasForeignKey(d => d.UserId);
            e.HasOne(d => d.JewelleryType).WithMany(j => j.SavedDesigns).HasForeignKey(d => d.JewelleryTypeId);
            e.HasOne(d => d.Material).WithMany(m => m.SavedDesigns).HasForeignKey(d => d.MaterialId);
            e.HasOne(d => d.Stone).WithMany(s => s.SavedDesigns).HasForeignKey(d => d.StoneId);
        });

        // CartItem
        modelBuilder.Entity<CartItem>(e =>
        {
            e.HasOne(c => c.User).WithMany(u => u.CartItems).HasForeignKey(c => c.UserId).OnDelete(DeleteBehavior.Restrict);
            e.HasOne(c => c.SavedDesign).WithMany().HasForeignKey(c => c.SavedDesignId).OnDelete(DeleteBehavior.Restrict);
        });

        // Order
        modelBuilder.Entity<Order>(e =>
        {
            e.Property(o => o.TotalAmount).HasColumnType("decimal(18,2)");
            e.Property(o => o.OrderNumber).HasMaxLength(20);
            e.HasIndex(o => o.OrderNumber).IsUnique();
            e.HasOne(o => o.User).WithMany(u => u.Orders).HasForeignKey(o => o.UserId).OnDelete(DeleteBehavior.Restrict);
        });

        // OrderItem
        modelBuilder.Entity<OrderItem>(e =>
        {
            e.Property(oi => oi.UnitPrice).HasColumnType("decimal(18,2)");
            e.HasOne(oi => oi.Order).WithMany(o => o.OrderItems).HasForeignKey(oi => oi.OrderId).OnDelete(DeleteBehavior.Cascade);
            e.HasOne(oi => oi.SavedDesign).WithMany().HasForeignKey(oi => oi.SavedDesignId).OnDelete(DeleteBehavior.Restrict);
        });

        // OrderStatusHistory
        modelBuilder.Entity<OrderStatusHistory>(e =>
        {
            e.HasOne(h => h.Order).WithMany(o => o.StatusHistory).HasForeignKey(h => h.OrderId);
        });

        // Seed Data
        SeedData.Seed(modelBuilder);
    }
}
