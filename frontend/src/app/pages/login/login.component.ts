/**
 * LoginComponent — User sign-in page.
 *
 * Features:
 * - Email and password form with validation
 * - Error message display for invalid credentials
 * - Redirects to dashboard on successful login
 * - Link to registration page for new users
 */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LoginDto } from '../../models/models';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="auth-page">
      <div class="auth-card animate-in">
        <div class="auth-header">
          <span class="auth-icon">💎</span>
          <h1>Welcome Back</h1>
          <p class="text-muted">Sign in to your JewelCraft account</p>
        </div>

        <!-- Error Message -->
        <div class="error-banner" *ngIf="error">
          <span>⚠️</span> {{ error }}
        </div>

        <!-- Login Form -->
        <form (ngSubmit)="onSubmit()" #loginForm="ngForm">
          <div class="form-group">
            <label class="form-label" for="email">Email Address</label>
            <input id="email" type="email" class="form-input"
                   [(ngModel)]="credentials.email" name="email"
                   required email placeholder="you@example.com">
          </div>

          <div class="form-group">
            <label class="form-label" for="password">Password</label>
            <input id="password" type="password" class="form-input"
                   [(ngModel)]="credentials.password" name="password"
                   required minlength="8" placeholder="Enter your password">
          </div>

          <button type="submit" class="btn btn-primary btn-lg"
                  style="width:100%" [disabled]="loading">
            {{ loading ? 'Signing in...' : 'Sign In' }}
          </button>
        </form>

        <p class="auth-footer">
          Don't have an account?
          <a routerLink="/register">Create one</a>
        </p>
      </div>
    </div>
  `,
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  /** Form model for login credentials */
  credentials: LoginDto = { email: '', password: '' };

  /** Error message displayed on login failure */
  error = '';

  /** Loading state to disable submit button */
  loading = false;

  constructor(private authService: AuthService, private router: Router) {}

  /** Handle form submission */
  onSubmit(): void {
    this.error = '';
    this.loading = true;

    this.authService.login(this.credentials).subscribe({
      next: () => {
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.error = err.error?.message || 'Invalid email or password.';
        this.loading = false;
      }
    });
  }
}
