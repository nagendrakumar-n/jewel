/**
 * CheckoutComponent — Order placement and payment page.
 *
 * Features:
 * - Shipping address form
 * - Order summary with all items and total
 * - Mock payment processing
 * - Order confirmation display after successful placement
 */
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { CartItemResponse, OrderResponse } from '../../models/models';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="page-container">
      <!-- Order Confirmation (shown after successful order) -->
      <div class="confirmation animate-in" *ngIf="orderPlaced">
        <span style="font-size:4rem">🎉</span>
        <h1>Order Confirmed!</h1>
        <p class="text-lg text-muted">Your custom jewellery is being crafted with care.</p>
        <div class="card" style="max-width:400px;margin:2rem auto">
          <div class="summary-row"><span>Order Number</span><span class="text-gold">{{ placedOrder?.orderNumber }}</span></div>
          <div class="summary-row"><span>Total</span><span class="price price-small">{{ placedOrder?.totalAmount | currency }}</span></div>
          <div class="summary-row"><span>Status</span><span class="badge badge-success">{{ placedOrder?.status }}</span></div>
        </div>
        <a routerLink="/dashboard" class="btn btn-primary btn-lg">View My Orders →</a>
      </div>

      <!-- Checkout Form (before order placed) -->
      <div *ngIf="!orderPlaced">
        <div class="page-header animate-in">
          <h1>Checkout</h1>
          <p class="text-muted">Complete your order</p>
        </div>

        <div class="flex-center" style="padding:3rem" *ngIf="loading">
          <div class="spinner"></div>
        </div>

        <div class="cart-layout" *ngIf="!loading">
          <!-- Shipping Form -->
          <div>
            <div class="card">
              <h3 style="margin-bottom:1.5rem">Shipping Address</h3>
              <div class="form-group">
                <label class="form-label" for="address">Full Address</label>
                <textarea id="address" class="form-input" rows="4"
                          [(ngModel)]="shippingAddress"
                          placeholder="Street address, city, state, ZIP code, country"
                          required></textarea>
              </div>
            </div>

            <!-- Items Review -->
            <div class="card" style="margin-top:1rem">
              <h3 style="margin-bottom:1rem">Items ({{ cartItems.length }})</h3>
              <div class="checkout-item" *ngFor="let item of cartItems">
                <span>{{ item.design.jewelleryTypeName }} — {{ item.design.shapeStyle }}
                  <span class="text-muted text-sm">({{ item.design.materialName }})</span>
                </span>
                <span>{{ item.subtotal | currency }}</span>
              </div>
            </div>
          </div>

          <!-- Order Summary & Pay -->
          <div class="cart-summary card">
            <h3>Order Total</h3>
            <div class="summary-row" *ngFor="let item of cartItems">
              <span>{{ item.design.jewelleryTypeName }}</span>
              <span>{{ item.subtotal | currency }}</span>
            </div>
            <div class="divider"></div>
            <div class="summary-row total">
              <span>Total</span>
              <span class="price">{{ getTotal() | currency }}</span>
            </div>
            <button class="btn btn-primary btn-lg" style="width:100%;margin-top:1.5rem"
                    (click)="placeOrder()"
                    [disabled]="placing || !shippingAddress.trim()">
              {{ placing ? 'Processing Payment...' : '💳 Place Order' }}
            </button>
            <p class="text-sm text-muted text-center" style="margin-top:0.75rem">
              🔒 Secure mock payment for development
            </p>

            <!-- Error -->
            <div class="error-banner" *ngIf="error" style="margin-top:1rem">
              ⚠️ {{ error }}
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['../cart/cart.component.css']
})
export class CheckoutComponent implements OnInit {
  cartItems: CartItemResponse[] = [];
  loading = true;
  placing = false;
  orderPlaced = false;
  placedOrder: OrderResponse | null = null;
  shippingAddress = '';
  error = '';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.apiService.getCart().subscribe({
      next: items => { this.cartItems = items; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  /** Calculate total from cart items */
  getTotal(): number {
    return this.cartItems.reduce((sum, i) => sum + i.subtotal, 0);
  }

  /** Place the order using the mock payment service */
  placeOrder(): void {
    this.placing = true;
    this.error = '';

    this.apiService.createOrder({
      shippingAddress: this.shippingAddress,
      paymentMethod: 'mock'
    }).subscribe({
      next: (order) => {
        this.placedOrder = order;
        this.orderPlaced = true;
        this.placing = false;
      },
      error: (err) => {
        this.error = err.error?.message || 'Order failed. Please try again.';
        this.placing = false;
      }
    });
  }
}
