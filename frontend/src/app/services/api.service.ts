/**
 * ApiService — Centralized HTTP client for all non-auth API calls.
 *
 * Provides methods for:
 * - Fetching catalog data (jewellery types, materials, stones)
 * - Real-time pricing calculation
 * - CRUD operations on saved designs
 * - Shopping cart management
 * - Order placement and retrieval
 * - File uploads (fingerprint images)
 */
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@env/environment';
import {
  JewelleryType, Material, Stone,
  SaveDesignDto, DesignResponse,
  PricingRequest, PricingResponse,
  AddToCartDto, CartItemResponse,
  CreateOrderDto, OrderResponse
} from '../models/models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // ── Catalog Endpoints ──

  /** Fetch all jewellery types (Ring, Pendant, Bracelet, Earring) */
  getJewelleryTypes(): Observable<JewelleryType[]> {
    return this.http.get<JewelleryType[]>(`${this.api}/jewellery-types`);
  }

  /** Fetch all available materials with pricing */
  getMaterials(): Observable<Material[]> {
    return this.http.get<Material[]>(`${this.api}/materials`);
  }

  /** Fetch all available gemstones */
  getStones(): Observable<Stone[]> {
    return this.http.get<Stone[]>(`${this.api}/stones`);
  }

  // ── Pricing ──

  /**
   * Calculate price based on current design parameters.
   * This endpoint does NOT require authentication, allowing
   * guests to see pricing while customizing.
   */
  calculatePrice(request: PricingRequest): Observable<PricingResponse> {
    return this.http.post<PricingResponse>(`${this.api}/pricing/calculate`, request);
  }

  // ── Saved Designs (requires auth) ──

  /** Save a new jewellery design */
  saveDesign(dto: SaveDesignDto): Observable<DesignResponse> {
    return this.http.post<DesignResponse>(`${this.api}/designs`, dto);
  }

  /** Update an existing saved design */
  updateDesign(id: number, dto: SaveDesignDto): Observable<DesignResponse> {
    return this.http.put<DesignResponse>(`${this.api}/designs/${id}`, dto);
  }

  /** Get all saved designs for the current user */
  getMyDesigns(): Observable<DesignResponse[]> {
    return this.http.get<DesignResponse[]>(`${this.api}/designs`);
  }

  /** Get a specific design by ID */
  getDesign(id: number): Observable<DesignResponse> {
    return this.http.get<DesignResponse>(`${this.api}/designs/${id}`);
  }

  /** Delete a saved design */
  deleteDesign(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/designs/${id}`);
  }

  // ── Shopping Cart (requires auth) ──

  /** Get all items in the user's cart */
  getCart(): Observable<CartItemResponse[]> {
    return this.http.get<CartItemResponse[]>(`${this.api}/cart`);
  }

  /** Add a saved design to the cart */
  addToCart(dto: AddToCartDto): Observable<any> {
    return this.http.post(`${this.api}/cart`, dto);
  }

  /** Remove an item from the cart */
  removeFromCart(cartItemId: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/cart/${cartItemId}`);
  }

  /** Get the total number of items in the cart */
  getCartCount(): Observable<number> {
    return this.http.get<number>(`${this.api}/cart/count`);
  }

  // ── Orders (requires auth) ──

  /** Place a new order from cart items */
  createOrder(dto: CreateOrderDto): Observable<OrderResponse> {
    return this.http.post<OrderResponse>(`${this.api}/orders`, dto);
  }

  /** Get all orders for the current user */
  getMyOrders(): Observable<OrderResponse[]> {
    return this.http.get<OrderResponse[]>(`${this.api}/orders`);
  }

  /** Get a specific order by ID */
  getOrder(id: number): Observable<OrderResponse> {
    return this.http.get<OrderResponse>(`${this.api}/orders/${id}`);
  }

  // ── File Upload ──

  /**
   * Upload a fingerprint image for engraving.
   * Uses FormData for multipart file upload.
   * Returns the URL path of the uploaded file.
   */
  uploadFingerprint(file: File): Observable<{ url: string; fileName: string }> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<{ url: string; fileName: string }>(`${this.api}/upload/fingerprint`, formData);
  }
}
