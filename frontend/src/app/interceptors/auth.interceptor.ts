/**
 * Auth Interceptor — Attaches JWT token to outgoing HTTP requests.
 *
 * This functional interceptor checks if a JWT token exists in localStorage.
 * If found, it clones the outgoing request and adds an Authorization header
 * with the Bearer token. This ensures all authenticated API calls include
 * the token without manually adding it in each service method.
 */
import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // Retrieve the stored JWT token
  const token = localStorage.getItem('jewelcraft_token');

  // If token exists, clone the request with the Authorization header
  if (token) {
    const authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(authReq);
  }

  // No token — pass through the original request
  return next(req);
};
