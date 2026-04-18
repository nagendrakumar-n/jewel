using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace JewelCraft.API.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "JewelleryTypes",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Name = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    IconUrl = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_JewelleryTypes", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Materials",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Name = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    PricePerGram = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    ColorHex = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    TextureUrl = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Materials", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Stones",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Name = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Type = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    BasePricePerCarat = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    ColorOptions = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Stones", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Users",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Email = table.Column<string>(type: "nvarchar(256)", maxLength: 256, nullable: false),
                    PasswordHash = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    FirstName = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    LastName = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    Phone = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Users", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Orders",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    UserId = table.Column<int>(type: "int", nullable: false),
                    OrderNumber = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    TotalAmount = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Status = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ShippingAddress = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    PaymentStatus = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    PaymentId = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    OrderDate = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Orders", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Orders_Users_UserId",
                        column: x => x.UserId,
                        principalTable: "Users",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "SavedDesigns",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    UserId = table.Column<int>(type: "int", nullable: false),
                    JewelleryTypeId = table.Column<int>(type: "int", nullable: false),
                    MaterialId = table.Column<int>(type: "int", nullable: false),
                    StoneId = table.Column<int>(type: "int", nullable: true),
                    ShapeStyle = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    Size = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    EngravingText = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    EngravingFont = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    FingerprintImageUrl = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    StoneSize = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    StoneColor = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    StonePlacement = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    CalculatedPrice = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    IsTemporary = table.Column<bool>(type: "bit", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_SavedDesigns", x => x.Id);
                    table.ForeignKey(
                        name: "FK_SavedDesigns_JewelleryTypes_JewelleryTypeId",
                        column: x => x.JewelleryTypeId,
                        principalTable: "JewelleryTypes",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_SavedDesigns_Materials_MaterialId",
                        column: x => x.MaterialId,
                        principalTable: "Materials",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_SavedDesigns_Stones_StoneId",
                        column: x => x.StoneId,
                        principalTable: "Stones",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_SavedDesigns_Users_UserId",
                        column: x => x.UserId,
                        principalTable: "Users",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "OrderStatusHistories",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    OrderId = table.Column<int>(type: "int", nullable: false),
                    Status = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Notes = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ChangedAt = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_OrderStatusHistories", x => x.Id);
                    table.ForeignKey(
                        name: "FK_OrderStatusHistories_Orders_OrderId",
                        column: x => x.OrderId,
                        principalTable: "Orders",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "CartItems",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    UserId = table.Column<int>(type: "int", nullable: false),
                    SavedDesignId = table.Column<int>(type: "int", nullable: false),
                    Quantity = table.Column<int>(type: "int", nullable: false),
                    AddedAt = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_CartItems", x => x.Id);
                    table.ForeignKey(
                        name: "FK_CartItems_SavedDesigns_SavedDesignId",
                        column: x => x.SavedDesignId,
                        principalTable: "SavedDesigns",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_CartItems_Users_UserId",
                        column: x => x.UserId,
                        principalTable: "Users",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "OrderItems",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    OrderId = table.Column<int>(type: "int", nullable: false),
                    SavedDesignId = table.Column<int>(type: "int", nullable: false),
                    Quantity = table.Column<int>(type: "int", nullable: false),
                    UnitPrice = table.Column<decimal>(type: "decimal(18,2)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_OrderItems", x => x.Id);
                    table.ForeignKey(
                        name: "FK_OrderItems_Orders_OrderId",
                        column: x => x.OrderId,
                        principalTable: "Orders",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_OrderItems_SavedDesigns_SavedDesignId",
                        column: x => x.SavedDesignId,
                        principalTable: "SavedDesigns",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.InsertData(
                table: "JewelleryTypes",
                columns: new[] { "Id", "Description", "IconUrl", "Name" },
                values: new object[,]
                {
                    { 1, "Elegant rings for every occasion — classic bands, solitaires, and statement pieces.", "/icons/ring.svg", "Ring" },
                    { 2, "Beautiful pendants to express your personal style — hearts, teardrops, and more.", "/icons/pendant.svg", "Pendant" },
                    { 3, "Stunning bracelets from delicate chains to bold cuffs, crafted to perfection.", "/icons/bracelet.svg", "Bracelet" },
                    { 4, "Eye-catching earrings — studs, hoops, drops, and chandelier designs.", "/icons/earring.svg", "Earring" }
                });

            migrationBuilder.InsertData(
                table: "Materials",
                columns: new[] { "Id", "ColorHex", "Name", "PricePerGram", "TextureUrl" },
                values: new object[,]
                {
                    { 1, "#FFD700", "24K Gold", 65.00m, null },
                    { 2, "#DAA520", "18K Gold", 48.00m, null },
                    { 3, "#C0C0C0", "Sterling Silver", 1.50m, null },
                    { 4, "#E5E4E2", "Platinum", 32.00m, null },
                    { 5, "#B76E79", "Rose Gold", 52.00m, null },
                    { 6, "#FFFFF0", "White Gold", 45.00m, null }
                });

            migrationBuilder.InsertData(
                table: "Stones",
                columns: new[] { "Id", "BasePricePerCarat", "ColorOptions", "Name", "Type" },
                values: new object[,]
                {
                    { 1, 5000.00m, "[\"#FFFFFF\",\"#FFFACD\",\"#F0E68C\",\"#FFB6C1\"]", "Diamond", "Precious" },
                    { 2, 3000.00m, "[\"#E0115F\",\"#9B111E\",\"#FF0038\"]", "Ruby", "Precious" },
                    { 3, 2500.00m, "[\"#0F52BA\",\"#082567\",\"#FF69B4\",\"#FFFF00\"]", "Sapphire", "Precious" },
                    { 4, 2800.00m, "[\"#50C878\",\"#046307\",\"#009B76\"]", "Emerald", "Precious" },
                    { 5, 150.00m, "[\"#9966CC\",\"#7851A9\",\"#E0B0FF\"]", "Amethyst", "Semi-Precious" },
                    { 6, 200.00m, "[\"#FFC87C\",\"#0198E1\",\"#FF1493\"]", "Topaz", "Semi-Precious" },
                    { 7, 350.00m, "[\"#A8C3BC\",\"#FF4500\",\"#FFFFFF\"]", "Opal", "Semi-Precious" },
                    { 8, 100.00m, "[\"#FDEEF4\",\"#F5F5DC\",\"#2F4F4F\"]", "Pearl", "Organic" }
                });

            migrationBuilder.CreateIndex(
                name: "IX_CartItems_SavedDesignId",
                table: "CartItems",
                column: "SavedDesignId");

            migrationBuilder.CreateIndex(
                name: "IX_CartItems_UserId",
                table: "CartItems",
                column: "UserId");

            migrationBuilder.CreateIndex(
                name: "IX_OrderItems_OrderId",
                table: "OrderItems",
                column: "OrderId");

            migrationBuilder.CreateIndex(
                name: "IX_OrderItems_SavedDesignId",
                table: "OrderItems",
                column: "SavedDesignId");

            migrationBuilder.CreateIndex(
                name: "IX_Orders_OrderNumber",
                table: "Orders",
                column: "OrderNumber",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Orders_UserId",
                table: "Orders",
                column: "UserId");

            migrationBuilder.CreateIndex(
                name: "IX_OrderStatusHistories_OrderId",
                table: "OrderStatusHistories",
                column: "OrderId");

            migrationBuilder.CreateIndex(
                name: "IX_SavedDesigns_JewelleryTypeId",
                table: "SavedDesigns",
                column: "JewelleryTypeId");

            migrationBuilder.CreateIndex(
                name: "IX_SavedDesigns_MaterialId",
                table: "SavedDesigns",
                column: "MaterialId");

            migrationBuilder.CreateIndex(
                name: "IX_SavedDesigns_StoneId",
                table: "SavedDesigns",
                column: "StoneId");

            migrationBuilder.CreateIndex(
                name: "IX_SavedDesigns_UserId",
                table: "SavedDesigns",
                column: "UserId");

            migrationBuilder.CreateIndex(
                name: "IX_Users_Email",
                table: "Users",
                column: "Email",
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "CartItems");

            migrationBuilder.DropTable(
                name: "OrderItems");

            migrationBuilder.DropTable(
                name: "OrderStatusHistories");

            migrationBuilder.DropTable(
                name: "SavedDesigns");

            migrationBuilder.DropTable(
                name: "Orders");

            migrationBuilder.DropTable(
                name: "JewelleryTypes");

            migrationBuilder.DropTable(
                name: "Materials");

            migrationBuilder.DropTable(
                name: "Stones");

            migrationBuilder.DropTable(
                name: "Users");
        }
    }
}
