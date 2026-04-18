/**
 * RegisterComponent — New user registration page.
 *
 * Features:
 * - Full registration form (name, email, password, phone)
 * - Client-side validation with error messages
 * - Redirects to customization page after registration
 * - Link to login page for existing users
 */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { RegisterDto } from '../../models/models';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="auth-page">
      <div class="auth-card animate-in">
        <div class="auth-header">
          <span class="auth-icon">💎</span>
          <h1>Create Account</h1>
          <p class="text-muted">Join JewelCraft and start designing</p>
        </div>

        <!-- Error Message -->
        <div class="error-banner" *ngIf="error">
          <span>⚠️</span> {{ error }}
        </div>

        <!-- Registration Form -->
        <form (ngSubmit)="onSubmit()" #regForm="ngForm">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem">
            <div class="form-group">
              <label class="form-label" for="firstName">First Name</label>
              <input id="firstName" type="text" class="form-input"
                     [(ngModel)]="user.firstName" name="firstName"
                     required placeholder="John">
            </div>
            <div class="form-group">
              <label class="form-label" for="lastName">Last Name</label>
              <input id="lastName" type="text" class="form-input"
                     [(ngModel)]="user.lastName" name="lastName"
                     required placeholder="Doe">
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="regEmail">Email Address</label>
            <input id="regEmail" type="email" class="form-input"
                   [(ngModel)]="user.email" name="email"
                   required email placeholder="you@example.com">
          </div>

          <div class="form-group">
            <label class="form-label" for="regPassword">Password</label>
            <input id="regPassword" type="password" class="form-input"
                   [(ngModel)]="user.password" name="password"
                   required minlength="8" placeholder="Min. 8 characters">
          </div>

          <div class="form-group">
            <label class="form-label" for="phone">Phone (Optional)</label>
            <input id="phone" type="tel" class="form-input"
                   [(ngModel)]="user.phone" name="phone"
                   placeholder="+1 (555) 123-4567">
          </div>

          <button type="submit" class="btn btn-primary btn-lg"
                  style="width:100%" [disabled]="loading">
            {{ loading ? 'Creating Account...' : 'Create Account' }}
          </button>
        </form>

        <p class="auth-footer">
          Already have an account?
          <a routerLink="/login">Sign In</a>
        </p>
      </div>
    </div>
  `,
  styleUrls: ['../login/login.component.css']
})
export class RegisterComponent {
  /** Form model for registration fields */
  user: RegisterDto = { email: '', password: '', firstName: '', lastName: '' };

  error = '';
  loading = false;

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit(): void {
    this.error = '';
    this.loading = true;

    this.authService.register(this.user).subscribe({
      next: () => {
        this.router.navigate(['/customize']);
      },
      error: (err) => {
        this.error = err.error?.message || 'Registration failed. Please try again.';
        this.loading = false;
      }
    });
  }
}
