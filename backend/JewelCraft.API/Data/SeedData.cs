using Microsoft.EntityFrameworkCore;
using JewelCraft.API.Models.Entities;

namespace JewelCraft.API.Data;

public static class SeedData
{
    public static void Seed(ModelBuilder modelBuilder)
    {
        // Jewellery Types
        modelBuilder.Entity<JewelleryType>().HasData(
            new JewelleryType { Id = 1, Name = "Ring", Description = "Elegant rings for every occasion — classic bands, solitaires, and statement pieces.", IconUrl = "/icons/ring.svg" },
            new JewelleryType { Id = 2, Name = "Pendant", Description = "Beautiful pendants to express your personal style — hearts, teardrops, and more.", IconUrl = "/icons/pendant.svg" },
            new JewelleryType { Id = 3, Name = "Bracelet", Description = "Stunning bracelets from delicate chains to bold cuffs, crafted to perfection.", IconUrl = "/icons/bracelet.svg" },
            new JewelleryType { Id = 4, Name = "Earring", Description = "Eye-catching earrings — studs, hoops, drops, and chandelier designs.", IconUrl = "/icons/earring.svg" }
        );

        // Materials
        modelBuilder.Entity<Material>().HasData(
            new Material { Id = 1, Name = "24K Gold", PricePerGram = 65.00m, ColorHex = "#FFD700" },
            new Material { Id = 2, Name = "18K Gold", PricePerGram = 48.00m, ColorHex = "#DAA520" },
            new Material { Id = 3, Name = "Sterling Silver", PricePerGram = 1.50m, ColorHex = "#C0C0C0" },
            new Material { Id = 4, Name = "Platinum", PricePerGram = 32.00m, ColorHex = "#E5E4E2" },
            new Material { Id = 5, Name = "Rose Gold", PricePerGram = 52.00m, ColorHex = "#B76E79" },
            new Material { Id = 6, Name = "White Gold", PricePerGram = 45.00m, ColorHex = "#FFFFF0" }
        );

        // Stones
        modelBuilder.Entity<Stone>().HasData(
            new Stone { Id = 1, Name = "Diamond", Type = "Precious", BasePricePerCarat = 5000.00m, ColorOptions = "[\"#FFFFFF\",\"#FFFACD\",\"#F0E68C\",\"#FFB6C1\"]" },
            new Stone { Id = 2, Name = "Ruby", Type = "Precious", BasePricePerCarat = 3000.00m, ColorOptions = "[\"#E0115F\",\"#9B111E\",\"#FF0038\"]" },
            new Stone { Id = 3, Name = "Sapphire", Type = "Precious", BasePricePerCarat = 2500.00m, ColorOptions = "[\"#0F52BA\",\"#082567\",\"#FF69B4\",\"#FFFF00\"]" },
            new Stone { Id = 4, Name = "Emerald", Type = "Precious", BasePricePerCarat = 2800.00m, ColorOptions = "[\"#50C878\",\"#046307\",\"#009B76\"]" },
            new Stone { Id = 5, Name = "Amethyst", Type = "Semi-Precious", BasePricePerCarat = 150.00m, ColorOptions = "[\"#9966CC\",\"#7851A9\",\"#E0B0FF\"]" },
            new Stone { Id = 6, Name = "Topaz", Type = "Semi-Precious", BasePricePerCarat = 200.00m, ColorOptions = "[\"#FFC87C\",\"#0198E1\",\"#FF1493\"]" },
            new Stone { Id = 7, Name = "Opal", Type = "Semi-Precious", BasePricePerCarat = 350.00m, ColorOptions = "[\"#A8C3BC\",\"#FF4500\",\"#FFFFFF\"]" },
            new Stone { Id = 8, Name = "Pearl", Type = "Organic", BasePricePerCarat = 100.00m, ColorOptions = "[\"#FDEEF4\",\"#F5F5DC\",\"#2F4F4F\"]" }
        );
    }
}
