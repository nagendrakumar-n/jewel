/**
 * Test Data & Scenarios for JewelCraft Development Testing
 *
 * This file contains sample data payloads that can be used
 * with Swagger UI or Postman to test all API endpoints.
 */

// ═══════════════════════════════════════════════════════
// 1. AUTH - Register Test Users
// ═══════════════════════════════════════════════════════

// POST /api/auth/register
const testUsers = [
  {
    email: "alice@test.com",
    password: "Password123!",
    firstName: "Alice",
    lastName: "Johnson",
    phone: "+1-555-0101"
  },
  {
    email: "bob@test.com",
    password: "Password123!",
    firstName: "Bob",
    lastName: "Smith",
    phone: "+1-555-0102"
  },
  {
    email: "carol@test.com",
    password: "Password123!",
    firstName: "Carol",
    lastName: "Williams"
  }
];

// POST /api/auth/login
const loginPayload = {
  email: "alice@test.com",
  password: "Password123!"
};

// ═══════════════════════════════════════════════════════
// 2. PRICING - Test Price Calculations
// ═══════════════════════════════════════════════════════

// POST /api/pricing/calculate
const pricingScenarios = [
  {
    name: "Simple Gold Ring",
    payload: {
      jewelleryTypeId: 1,  // Ring
      materialId: 1,       // 24K Gold
      shapeStyle: "Classic Band",
      size: 7,
      hasFingerprint: false
    },
    expectedRange: "$350-$450"
  },
  {
    name: "Platinum Solitaire Ring with Diamond",
    payload: {
      jewelleryTypeId: 1,  // Ring
      materialId: 4,       // Platinum
      stoneId: 1,          // Diamond
      shapeStyle: "Solitaire",
      size: 6,
      stoneSize: 1.0,
      hasFingerprint: false
    },
    expectedRange: "$5,200-$5,400"
  },
  {
    name: "Rose Gold Heart Pendant with Ruby & Engraving",
    payload: {
      jewelleryTypeId: 2,  // Pendant
      materialId: 5,       // Rose Gold
      stoneId: 2,          // Ruby
      shapeStyle: "Heart",
      size: 2,             // Medium
      engravingText: "Forever Yours",
      stoneSize: 0.5,
      hasFingerprint: false
    },
    expectedRange: "$2,100-$2,300"
  },
  {
    name: "Silver Tennis Bracelet with Amethyst",
    payload: {
      jewelleryTypeId: 3,  // Bracelet
      materialId: 3,       // Sterling Silver
      stoneId: 5,          // Amethyst
      shapeStyle: "Tennis",
      size: 7,             // 7 inches
      stoneSize: 2.0,
      hasFingerprint: false
    },
    expectedRange: "$350-$450"
  },
  {
    name: "White Gold Chandelier Earring with Sapphire + Fingerprint",
    payload: {
      jewelleryTypeId: 4,  // Earring
      materialId: 6,       // White Gold
      stoneId: 3,          // Sapphire
      shapeStyle: "Chandelier",
      size: 2,             // Medium
      engravingText: "My Love",
      stoneSize: 0.75,
      hasFingerprint: true
    },
    expectedRange: "$2,150-$2,350"
  }
];

// ═══════════════════════════════════════════════════════
// 3. DESIGNS - Save Test Designs
// ═══════════════════════════════════════════════════════

// POST /api/designs (requires JWT token)
const testDesigns = [
  {
    name: "Engagement Ring - Gold Solitaire Diamond",
    payload: {
      jewelleryTypeId: 1,
      materialId: 2,       // 18K Gold
      stoneId: 1,          // Diamond
      shapeStyle: "Solitaire",
      size: 6,
      engravingText: "A+B 2026",
      engravingFont: "Script",
      stoneSize: 1.0,
      stoneColor: "#FFFFFF",
      stonePlacement: "Center",
      isTemporary: false
    }
  },
  {
    name: "Birthday Pendant - Silver Oval Sapphire",
    payload: {
      jewelleryTypeId: 2,
      materialId: 3,       // Sterling Silver
      stoneId: 3,          // Sapphire
      shapeStyle: "Oval",
      size: 2,
      engravingText: "Happy Birthday Mom",
      engravingFont: "Serif",
      stoneSize: 0.5,
      stoneColor: "#0F52BA",
      stonePlacement: "Center",
      isTemporary: false
    }
  },
  {
    name: "Anniversary Bracelet - Rose Gold Bangle",
    payload: {
      jewelleryTypeId: 3,
      materialId: 5,       // Rose Gold
      shapeStyle: "Bangle",
      size: 7,
      engravingText: "25 Years Together",
      engravingFont: "Block",
      isTemporary: false
    }
  }
];

// ═══════════════════════════════════════════════════════
// 4. CART - Add to Cart
// ═══════════════════════════════════════════════════════

// POST /api/cart (requires JWT, use savedDesignId from step 3)
const cartPayload = {
  savedDesignId: 1,  // Replace with actual ID from design save
  quantity: 1
};

// ═══════════════════════════════════════════════════════
// 5. ORDERS - Place Order
// ═══════════════════════════════════════════════════════

// POST /api/orders (requires JWT, must have items in cart)
const orderPayloads = [
  {
    shippingAddress: "123 Main Street, Apt 4B, New York, NY 10001, USA",
    paymentMethod: "mock"
  },
  {
    shippingAddress: "456 Oak Avenue, London, SW1A 1AA, United Kingdom",
    paymentMethod: "mock"
  }
];

// ═══════════════════════════════════════════════════════
// 6. TESTING WORKFLOW
// ═══════════════════════════════════════════════════════
//
// Step-by-step testing flow:
//
// 1. Register a user:  POST /api/auth/register  (use testUsers[0])
// 2. Copy the JWT token from the response
// 3. Test pricing:     POST /api/pricing/calculate  (no auth needed)
// 4. Save a design:    POST /api/designs  (with JWT)
// 5. Add to cart:      POST /api/cart  (with JWT, use design ID)
// 6. View cart:        GET  /api/cart  (with JWT)
// 7. Place order:      POST /api/orders  (with JWT)
// 8. View orders:      GET  /api/orders  (with JWT)
// 9. View dashboard:   GET  /api/designs + GET /api/orders
//
// In Swagger UI:
// - Click "Authorize" button
// - Enter: Bearer <your-jwt-token>
// - All subsequent requests include the token

// ═══════════════════════════════════════════════════════
// 7. CATALOG DATA (auto-seeded in database)
// ═══════════════════════════════════════════════════════
//
// Jewellery Types: Ring(1), Pendant(2), Bracelet(3), Earring(4)
//
// Materials:
//   1: 24K Gold    ($65.00/g)  - #FFD700
//   2: 18K Gold    ($48.00/g)  - #DAA520
//   3: Sterling Silver ($1.50/g) - #C0C0C0
//   4: Platinum    ($32.00/g)  - #E5E4E2
//   5: Rose Gold   ($52.00/g)  - #B76E79
//   6: White Gold  ($45.00/g)  - #FFFFF0
//
// Stones:
//   1: Diamond     ($5000/ct)  - Precious
//   2: Ruby        ($3000/ct)  - Precious
//   3: Sapphire    ($2500/ct)  - Precious
//   4: Emerald     ($2800/ct)  - Precious
//   5: Amethyst    ($150/ct)   - Semi-Precious
//   6: Topaz       ($200/ct)   - Semi-Precious
//   7: Opal        ($350/ct)   - Semi-Precious
//   8: Pearl       ($100/ct)   - Organic
//
// Test Images (in frontend/public/images/):
//   - ring-gold-diamond.png
//   - pendant-silver-ruby.png
//   - bracelet-rosegold-emerald.png
//   - earring-platinum-sapphire.png

export { testUsers, loginPayload, pricingScenarios, testDesigns, cartPayload, orderPayloads };
