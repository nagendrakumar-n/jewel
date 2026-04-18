/**
 * Auth Guard — Protects routes that require authentication.
 *
 * If the user is not logged in, they are redirected to the login page.
 * Uses Angular 18's functional guard pattern.
 */
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn) {
    return true;
  }

  // Redirect unauthenticated users to the login page
  router.navigate(['/login']);
  return false;
};
