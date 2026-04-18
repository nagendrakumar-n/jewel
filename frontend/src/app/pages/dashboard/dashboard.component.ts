/**
 * DashboardComponent — User dashboard with orders and saved designs.
 *
 * Features:
 * - Tab-based navigation: Orders | Saved Designs | Profile
 * - Order list with status badges and detail view
 * - Saved designs gallery with load/delete actions
 * - Profile display with user info
 */
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import { OrderResponse, DesignResponse, AuthResponse } from '../../models/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="page-container">
      <div class="page-header animate-in">
        <h1>My Dashboard</h1>
        <p class="text-muted">Welcome back, {{ currentUser?.firstName }}!</p>
      </div>

      <!-- Tabs -->
      <div class="tabs">
        <button class="tab" [class.active]="activeTab==='orders'" (click)="activeTab='orders'">
          📦 Orders
        </button>
        <button class="tab" [class.active]="activeTab==='designs'" (click)="activeTab='designs'; loadDesigns()">
          💎 Saved Designs
        </button>
        <button class="tab" [class.active]="activeTab==='profile'" (click)="activeTab='profile'">
          👤 Profile
        </button>
      </div>

      <!-- ═══ Orders Tab ═══ -->
      <div *ngIf="activeTab==='orders'" class="tab-content animate-in">
        <div class="flex-center" style="padding:3rem" *ngIf="ordersLoading">
          <div class="spinner"></div>
        </div>

        <div class="empty-state" *ngIf="!ordersLoading && orders.length===0">
          <span style="font-size:3rem">📦</span>
          <h3>No orders yet</h3>
          <p class="text-muted">Your order history will appear here.</p>
          <a routerLink="/customize" class="btn btn-primary" style="margin-top:1rem">Design Something →</a>
        </div>

        <div class="order-card card" *ngFor="let order of orders">
          <div class="order-header">
            <div>
              <span class="text-gold" style="font-weight:600">{{ order.orderNumber }}</span>
              <span class="text-sm text-muted" style="margin-left:1rem">
                {{ order.orderDate | date:'mediumDate' }}
              </span>
            </div>
            <div class="flex gap-sm">
              <span class="badge" [class.badge-success]="order.status==='Placed'">
                {{ order.status }}
              </span>
              <span class="badge badge-success">{{ order.paymentStatus }}</span>
            </div>
          </div>
          <div class="order-items">
            <div class="order-item" *ngFor="let item of order.items">
              <span>{{ item.design.jewelleryTypeName }} — {{ item.design.shapeStyle }}
                <span class="text-muted">({{ item.design.materialName }})</span>
              </span>
              <span>{{ item.unitPrice | currency }} × {{ item.quantity }}</span>
            </div>
          </div>
          <div class="order-footer">
            <span class="text-muted text-sm" *ngIf="order.shippingAddress">
              📍 {{ order.shippingAddress | slice:0:50 }}...
            </span>
            <span class="price price-small">{{ order.totalAmount | currency }}</span>
          </div>
        </div>
      </div>

      <!-- ═══ Saved Designs Tab ═══ -->
      <div *ngIf="activeTab==='designs'" class="tab-content animate-in">
        <div class="flex-center" style="padding:3rem" *ngIf="designsLoading">
          <div class="spinner"></div>
        </div>

        <div class="empty-state" *ngIf="!designsLoading && designs.length===0">
          <span style="font-size:3rem">💎</span>
          <h3>No saved designs</h3>
          <p class="text-muted">Your saved jewellery designs will appear here.</p>
          <a routerLink="/customize" class="btn btn-primary" style="margin-top:1rem">Create a Design →</a>
        </div>

        <div class="designs-grid">
          <div class="design-card card" *ngFor="let d of designs">
            <div class="design-header">
              <h3>{{ d.jewelleryTypeName }}</h3>
              <span class="badge">{{ d.materialName }}</span>
            </div>
            <div class="design-details">
              <p><strong>Style:</strong> {{ d.shapeStyle }}</p>
              <p *ngIf="d.stoneName"><strong>Stone:</strong> {{ d.stoneName }}</p>
              <p *ngIf="d.engravingText"><strong>Engraving:</strong> "{{ d.engravingText }}"</p>
              <p class="text-sm text-muted">Updated {{ d.updatedAt | date:'short' }}</p>
            </div>
            <div class="design-footer">
              <span class="price price-small">{{ d.calculatedPrice | currency }}</span>
              <div class="flex gap-sm">
                <a routerLink="/customize" class="btn btn-outline btn-sm">Edit</a>
                <button class="btn btn-ghost btn-sm" (click)="deleteDesign(d.id)">Delete</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ═══ Profile Tab ═══ -->
      <div *ngIf="activeTab==='profile'" class="tab-content animate-in">
        <div class="card" style="max-width:500px">
          <h3 style="margin-bottom:1.5rem">Profile Information</h3>
          <div class="profile-row">
            <span class="form-label">Name</span>
            <span>{{ currentUser?.firstName }} {{ currentUser?.lastName }}</span>
          </div>
          <div class="profile-row">
            <span class="form-label">Email</span>
            <span>{{ currentUser?.email }}</span>
          </div>
          <div class="profile-row">
            <span class="form-label">Member Since</span>
            <span>Account active</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  /** Currently active tab */
  activeTab: 'orders' | 'designs' | 'profile' = 'orders';

  /** Current authenticated user */
  currentUser: AuthResponse | null = null;

  /** User's order history */
  orders: OrderResponse[] = [];
  ordersLoading = true;

  /** User's saved designs */
  designs: DesignResponse[] = [];
  designsLoading = false;

  constructor(
    private apiService: ApiService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.currentUser;
    this.loadOrders();
  }

  /** Fetch orders from the backend */
  loadOrders(): void {
    this.ordersLoading = true;
    this.apiService.getMyOrders().subscribe({
      next: orders => { this.orders = orders; this.ordersLoading = false; },
      error: () => { this.ordersLoading = false; }
    });
  }

  /** Fetch saved designs from the backend */
  loadDesigns(): void {
    if (this.designs.length > 0) return; // Already loaded
    this.designsLoading = true;
    this.apiService.getMyDesigns().subscribe({
      next: designs => { this.designs = designs; this.designsLoading = false; },
      error: () => { this.designsLoading = false; }
    });
  }

  /** Delete a saved design with confirmation */
  deleteDesign(id: number): void {
    if (confirm('Delete this design?')) {
      this.apiService.deleteDesign(id).subscribe({
        next: () => { this.designs = this.designs.filter(d => d.id !== id); }
      });
    }
  }
}
