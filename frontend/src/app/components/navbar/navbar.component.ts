/**
 * NavbarComponent — Main navigation bar for JewelCraft.
 *
 * Features:
 * - Displays brand logo and navigation links
 * - Auth-aware: shows Login/Register for guests, Profile/Logout for users
 * - Cart icon with live item count badge
 * - Mobile-responsive hamburger menu
 * - Glass-morphism design with scroll-aware background
 */
import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { AuthService } from '../../services/auth.service';
import { ApiService } from '../../services/api.service';
import { AuthResponse } from '../../models/models';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit, OnDestroy {
  /** Current authenticated user (null if guest) */
  currentUser: AuthResponse | null = null;

  /** Number of items in the shopping cart */
  cartCount = 0;

  /** Whether the mobile menu is open */
  mobileMenuOpen = false;

  /** Whether the navbar has a solid background (triggered on scroll) */
  isScrolled = false;

  private authSub!: Subscription;

  constructor(
    private authService: AuthService,
    private apiService: ApiService
  ) {}

  ngOnInit(): void {
    // Subscribe to auth state changes
    this.authSub = this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      // Fetch cart count when user logs in
      if (user) {
        this.loadCartCount();
      } else {
        this.cartCount = 0;
      }
    });
  }

  ngOnDestroy(): void {
    this.authSub?.unsubscribe();
  }

  /** Listen for scroll events to apply navbar background */
  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled = window.scrollY > 50;
  }

  /** Log the user out and reset state */
  logout(): void {
    this.authService.logout();
    this.mobileMenuOpen = false;
  }

  /** Toggle mobile menu visibility */
  toggleMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  /** Fetch the current cart item count from the API */
  private loadCartCount(): void {
    this.apiService.getCartCount().subscribe({
      next: count => this.cartCount = count,
      error: () => this.cartCount = 0
    });
  }
}
