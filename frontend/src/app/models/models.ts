/**
 * TypeScript interfaces matching the backend DTOs.
 * These models define the shape of data exchanged between
 * the Angular frontend and the ASP.NET Core Web API.
 */

// ── Authentication Models ──

/** Registration request payload */
export interface RegisterDto {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
}

/** Login request payload */
export interface LoginDto {
  email: string;
  password: string;
}

/** Authentication response containing JWT token and user info */
export interface AuthResponse {
  token: string;
  email: string;
  firstName: string;
  lastName: string;
  userId: number;
}

/** User profile data */
export interface ProfileDto {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  createdAt: string;
}

/** Profile update request */
export interface UpdateProfileDto {
  firstName: string;
  lastName: string;
  phone?: string;
}

// ── Catalog Models ──

/** Jewellery category (Ring, Pendant, Bracelet, Earring) */
export interface JewelleryType {
  id: number;
  name: string;
  description: string;
  iconUrl: string;
}

/** Material with pricing info (Gold, Silver, Platinum, etc.) */
export interface Material {
  id: number;
  name: string;
  pricePerGram: number;
  colorHex: string;
  textureUrl?: string;
}

/** Gemstone with color options */
export interface Stone {
  id: number;
  name: string;
  type: string;            // "Precious", "Semi-Precious", "Organic"
  basePricePerCarat: number;
  colorOptions: string[];  // Array of hex color codes
}

// ── Design Models ──

/** Request payload for saving/updating a jewellery design */
export interface SaveDesignDto {
  jewelleryTypeId: number;
  materialId: number;
  stoneId?: number;
  shapeStyle: string;
  size: number;
  engravingText?: string;
  engravingFont?: string;
  fingerprintImageUrl?: string;
  stoneSize?: number;
  stoneColor?: string;
  stonePlacement?: string;
  isTemporary: boolean;
}

/** Design response with calculated price and catalog names */
export interface DesignResponse {
  id: number;
  jewelleryTypeId: number;
  jewelleryTypeName: string;
  materialId: number;
  materialName: string;
  stoneId?: number;
  stoneName?: string;
  shapeStyle: string;
  size: number;
  engravingText?: string;
  engravingFont?: string;
  fingerprintImageUrl?: string;
  stoneSize?: number;
  stoneColor?: string;
  stonePlacement?: string;
  calculatedPrice: number;
  createdAt: string;
  updatedAt: string;
}

// ── Pricing Models ──

/** Request payload for real-time price calculation */
export interface PricingRequest {
  jewelleryTypeId: number;
  materialId: number;
  stoneId?: number;
  shapeStyle: string;
  size: number;
  engravingText?: string;
  hasFingerprint: boolean;
  stoneSize?: number;
}

/** Detailed price breakdown response */
export interface PricingResponse {
  materialCost: number;
  stoneCost: number;
  engravingCost: number;
  fingerprintCost: number;
  baseCost: number;
  shapeMultiplierCost: number;
  totalPrice: number;
}

// ── Cart Models ──

/** Add item to cart request */
export interface AddToCartDto {
  savedDesignId: number;
  quantity: number;
}

/** Cart item with design details and subtotal */
export interface CartItemResponse {
  id: number;
  savedDesignId: number;
  design: DesignResponse;
  quantity: number;
  subtotal: number;
  addedAt: string;
}

// ── Order Models ──

/** Create order request with shipping address */
export interface CreateOrderDto {
  shippingAddress: string;
  paymentMethod: string;
}

/** Order response with items and status history */
export interface OrderResponse {
  id: number;
  orderNumber: string;
  totalAmount: number;
  status: string;
  paymentStatus: string;
  shippingAddress?: string;
  orderDate: string;
  items: OrderItemDto[];
  statusHistory: OrderStatusDto[];
}

/** Individual order item */
export interface OrderItemDto {
  id: number;
  design: DesignResponse;
  quantity: number;
  unitPrice: number;
}

/** Order status timeline entry */
export interface OrderStatusDto {
  status: string;
  notes?: string;
  changedAt: string;
}

// ── Customization Options ──

/**
 * Shape/style options available for each jewellery type.
 * These are used by the customization wizard to show
 * type-appropriate shape selections.
 */
export const SHAPE_OPTIONS: Record<string, string[]> = {
  'Ring': ['Classic Band', 'Solitaire', 'Halo', 'Three-Stone', 'Eternity'],
  'Pendant': ['Heart', 'Oval', 'Teardrop', 'Circle', 'Cross'],
  'Bracelet': ['Chain', 'Bangle', 'Cuff', 'Tennis'],
  'Earring': ['Stud', 'Hoop', 'Drop', 'Chandelier']
};

/** Stone placement options for the stone selector */
export const STONE_PLACEMENTS = ['Center', 'Side', 'Halo', 'Channel', 'Pavé', 'Bezel'];

/** Engraving font options */
export const ENGRAVING_FONTS = ['Script', 'Block', 'Serif', 'Modern'];

/**
 * Ring size chart (US standard sizes).
 * Maps display label to numeric value sent to API.
 */
export const RING_SIZES = [
  { label: '3', value: 3 }, { label: '3.5', value: 3.5 },
  { label: '4', value: 4 }, { label: '4.5', value: 4.5 },
  { label: '5', value: 5 }, { label: '5.5', value: 5.5 },
  { label: '6', value: 6 }, { label: '6.5', value: 6.5 },
  { label: '7', value: 7 }, { label: '7.5', value: 7.5 },
  { label: '8', value: 8 }, { label: '8.5', value: 8.5 },
  { label: '9', value: 9 }, { label: '9.5', value: 9.5 },
  { label: '10', value: 10 }, { label: '10.5', value: 10.5 },
  { label: '11', value: 11 }, { label: '12', value: 12 },
  { label: '13', value: 13 }
];

/** Bracelet length options in inches */
export const BRACELET_SIZES = [
  { label: '6"', value: 6 }, { label: '6.5"', value: 6.5 },
  { label: '7"', value: 7 }, { label: '7.5"', value: 7.5 },
  { label: '8"', value: 8 }
];

/** Generic size options for pendants and earrings */
export const GENERIC_SIZES = [
  { label: 'Small', value: 1 },
  { label: 'Medium', value: 2 },
  { label: 'Large', value: 3 }
];
