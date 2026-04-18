/**
 * CartComponent — Shopping cart page.
 *
 * Displays all items the user has added to their cart,
 * with design details, quantity, subtotals, and a total.
 * Users can remove items and proceed to checkout.
 */
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { CartItemResponse } from '../../models/models';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="page-container">
      <div class="page-header animate-in">
        <h1>Shopping Cart</h1>
        <p class="text-muted" *ngIf="items.length">{{ items.length }} item(s) in your cart</p>
      </div>

      <!-- Loading Spinner -->
      <div class="flex-center" style="padding:4rem" *ngIf="loading">
        <div class="spinner"></div>
      </div>

      <!-- Empty Cart -->
      <div class="empty-state animate-in" *ngIf="!loading && items.length === 0">
        <span style="font-size:4rem">🛒</span>
        <h2>Your cart is empty</h2>
        <p class="text-muted">Start designing your perfect jewellery piece!</p>
        <a routerLink="/customize" class="btn btn-primary btn-lg" style="margin-top:1rem">
          Start Designing →
        </a>
      </div>

      <!-- Cart Items -->
      <div class="cart-layout" *ngIf="!loading && items.length > 0">
        <div class="cart-items">
          <div class="cart-item card" *ngFor="let item of items">
            <div class="item-info">
              <h3>{{ item.design.jewelleryTypeName }} — {{ item.design.shapeStyle }}</h3>
              <div class="item-details">
                <span class="badge">{{ item.design.materialName }}</span>
                <span class="badge" *ngIf="item.design.stoneName">{{ item.design.stoneName }}</span>
                <span class="text-sm text-muted" *ngIf="item.design.engravingText">
                  "{{ item.design.engravingText }}"
                </span>
              </div>
              <p class="text-sm text-muted">Qty: {{ item.quantity }}</p>
            </div>
            <div class="item-actions">
              <span class="price price-small">{{ item.subtotal | currency }}</span>
              <button class="btn btn-ghost btn-sm" (click)="removeItem(item.id)"
                      [disabled]="removing === item.id">
                {{ removing === item.id ? '...' : '✕ Remove' }}
              </button>
            </div>
          </div>
        </div>

        <!-- Cart Summary -->
        <div class="cart-summary card">
          <h3>Order Summary</h3>
          <div class="summary-row" *ngFor="let item of items">
            <span>{{ item.design.jewelleryTypeName }}</span>
            <span>{{ item.subtotal | currency }}</span>
          </div>
          <div class="divider"></div>
          <div class="summary-row total">
            <span>Total</span>
            <span class="price">{{ getTotal() | currency }}</span>
          </div>
          <a routerLink="/checkout" class="btn btn-primary btn-lg" style="width:100%;margin-top:1.5rem">
            Proceed to Checkout →
          </a>
          <a routerLink="/customize" class="btn btn-outline" style="width:100%;margin-top:0.75rem">
            + Add More Items
          </a>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  /** Cart items loaded from API */
  items: CartItemResponse[] = [];
  loading = true;
  /** ID of the item currently being removed (for loading state) */
  removing: number | null = null;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadCart();
  }

  /** Fetch cart items from the backend */
  loadCart(): void {
    this.loading = true;
    this.apiService.getCart().subscribe({
      next: (items) => { this.items = items; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  /** Remove an item from the cart */
  removeItem(id: number): void {
    this.removing = id;
    this.apiService.removeFromCart(id).subscribe({
      next: () => {
        this.items = this.items.filter(i => i.id !== id);
        this.removing = null;
      },
      error: () => { this.removing = null; }
    });
  }

  /** Calculate the total price of all cart items */
  getTotal(): number {
    return this.items.reduce((sum, item) => sum + item.subtotal, 0);
  }
}
