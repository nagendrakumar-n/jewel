/**
 * FooterComponent — Site footer with links, branding, and social icons.
 */
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterModule],
  template: `
    <footer class="footer">
      <div class="footer-container">
        <!-- Brand Column -->
        <div class="footer-brand">
          <span class="brand-icon">💎</span>
          <span class="brand-name">Jewel<span class="brand-accent">Craft</span></span>
          <p class="brand-tagline">Crafting unique jewellery, one design at a time.</p>
        </div>

        <!-- Quick Links -->
        <div class="footer-col">
          <h4>Explore</h4>
          <a routerLink="/customize">Design Jewellery</a>
          <a routerLink="/">Collections</a>
          <a routerLink="/">About Us</a>
        </div>

        <!-- Account Links -->
        <div class="footer-col">
          <h4>Account</h4>
          <a routerLink="/login">Sign In</a>
          <a routerLink="/register">Register</a>
          <a routerLink="/dashboard">My Orders</a>
        </div>

        <!-- Contact -->
        <div class="footer-col">
          <h4>Contact</h4>
          <p>support&#64;jewelcraft.com</p>
          <p>+1 (555) 123-4567</p>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; 2026 JewelCraft. All rights reserved.</p>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: var(--bg-secondary);
      border-top: 1px solid var(--border-subtle);
      padding: 3rem 0 0;
      margin-top: 4rem;
      position: relative;
      z-index: 1;
    }
    .footer-container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 2rem;
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr;
      gap: 2rem;
    }
    .footer-brand {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
    .brand-icon { font-size: 2rem; }
    .brand-name {
      font-family: var(--font-display);
      font-size: 1.3rem;
      font-weight: 700;
      color: var(--text-primary);
    }
    .brand-accent { color: var(--color-primary); }
    .brand-tagline {
      color: var(--text-muted);
      font-size: 0.9rem;
      max-width: 250px;
    }
    .footer-col h4 {
      font-family: var(--font-body);
      font-size: 0.85rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--text-secondary);
      margin-bottom: 1rem;
    }
    .footer-col a, .footer-col p {
      display: block;
      color: var(--text-muted);
      font-size: 0.9rem;
      margin-bottom: 0.5rem;
      transition: color var(--transition-fast);
    }
    .footer-col a:hover { color: var(--color-primary); }
    .footer-bottom {
      margin-top: 2rem;
      padding: 1.5rem 2rem;
      border-top: 1px solid var(--border-subtle);
      text-align: center;
      color: var(--text-muted);
      font-size: 0.8rem;
    }
    @media (max-width: 768px) {
      .footer-container {
        grid-template-columns: 1fr 1fr;
      }
    }
    @media (max-width: 480px) {
      .footer-container {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class FooterComponent {}
