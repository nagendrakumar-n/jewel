# JewelCraft API Reference

## Base URL
- **Development:** `https://localhost:5001/api`
- **Swagger UI:** `https://localhost:5001/swagger`

## Authentication
All endpoints marked with 🔒 require a JWT Bearer token.
Include in request header: `Authorization: Bearer <token>`

---

## Auth Endpoints

### POST `/api/auth/register`
Register a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "Password123!",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1-555-0100"
}
```

**Response (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "userId": 1
}
```

### POST `/api/auth/login`
Login with email and password.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "Password123!"
}
```

### 🔒 GET `/api/auth/profile`
Get current user's profile information.

### 🔒 PUT `/api/auth/profile`
Update current user's profile.

---

## Catalog Endpoints

### GET `/api/jewellery-types`
Returns all jewellery categories.

**Response:** Array of `{ id, name, description, iconUrl }`

### GET `/api/materials`
Returns all materials with pricing.

**Response:** Array of `{ id, name, pricePerGram, colorHex, textureUrl }`

### GET `/api/stones`
Returns all available gemstones.

**Response:** Array of `{ id, name, type, basePricePerCarat, colorOptions[] }`

---

## Pricing Endpoint

### POST `/api/pricing/calculate`
Calculate real-time price based on design parameters. No authentication required.

**Request Body:**
```json
{
  "jewelleryTypeId": 1,
  "materialId": 1,
  "stoneId": 1,
  "shapeStyle": "Solitaire",
  "size": 7,
  "engravingText": "My Love",
  "hasFingerprint": false,
  "stoneSize": 1.0
}
```

**Response:**
```json
{
  "baseCost": 50.00,
  "materialCost": 325.00,
  "shapeMultiplierCost": 65.00,
  "stoneCost": 5000.00,
  "engravingCost": 42.50,
  "fingerprintCost": 0.00,
  "totalPrice": 5482.50
}
```

---

## 🔒 Design Endpoints

### POST `/api/designs` — Save a new design
### GET `/api/designs` — List all saved designs
### GET `/api/designs/{id}` — Get a specific design
### PUT `/api/designs/{id}` — Update a design
### DELETE `/api/designs/{id}` — Delete a design

---

## 🔒 Cart Endpoints

### GET `/api/cart` — Get cart items
### POST `/api/cart` — Add design to cart
### DELETE `/api/cart/{id}` — Remove from cart
### GET `/api/cart/count` — Get item count

---

## 🔒 Order Endpoints

### POST `/api/orders` — Place order from cart
### GET `/api/orders` — List all orders
### GET `/api/orders/{id}` — Get order details

---

## Upload Endpoint

### POST `/api/upload/fingerprint`
Upload a fingerprint image. Uses `multipart/form-data`.

**Form Field:** `file` (JPG/PNG, max 5MB)

**Response:**
```json
{
  "url": "/uploads/fingerprints/abc123.png",
  "fileName": "abc123.png"
}
```
