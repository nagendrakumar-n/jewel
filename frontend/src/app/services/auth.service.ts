/**
 * AuthService — Handles user authentication state and API calls.
 *
 * Responsibilities:
 * - Login / Register via the backend API
 * - Store and retrieve JWT tokens from localStorage
 * - Expose an observable `currentUser$` for reactive auth state
 * - Provide helper methods for checking authentication status
 */
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '@env/environment';
import { AuthResponse, LoginDto, RegisterDto, ProfileDto, UpdateProfileDto } from '../models/models';

/** Key used to persist the JWT token in localStorage */
const TOKEN_KEY = 'jewelcraft_token';
/** Key used to persist user info in localStorage */
const USER_KEY = 'jewelcraft_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;

  /**
   * BehaviorSubject holding the current authenticated user.
   * Emits `null` when no user is logged in.
   * Components can subscribe to `currentUser$` for reactive updates.
   */
  private currentUserSubject = new BehaviorSubject<AuthResponse | null>(this.loadStoredUser());
  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {}

  /**
   * Register a new user account.
   * On success, stores the JWT token and user info.
   */
  register(dto: RegisterDto): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, dto).pipe(
      tap(response => this.storeAuth(response))
    );
  }

  /**
   * Log in with email and password.
   * On success, stores the JWT token and user info.
   */
  login(dto: LoginDto): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, dto).pipe(
      tap(response => this.storeAuth(response))
    );
  }

  /** Fetch the current user's profile from the backend */
  getProfile(): Observable<ProfileDto> {
    return this.http.get<ProfileDto>(`${this.apiUrl}/profile`);
  }

  /** Update the current user's profile */
  updateProfile(dto: UpdateProfileDto): Observable<ProfileDto> {
    return this.http.put<ProfileDto>(`${this.apiUrl}/profile`, dto);
  }

  /** Log out: clear stored token and user info */
  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.currentUserSubject.next(null);
  }

  /** Check if a user is currently authenticated */
  get isLoggedIn(): boolean {
    return !!this.getToken();
  }

  /** Retrieve the stored JWT token */
  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  /** Get the current user synchronously */
  get currentUser(): AuthResponse | null {
    return this.currentUserSubject.value;
  }

  // ── Private Helpers ──

  /** Persist auth data to localStorage and update the subject */
  private storeAuth(response: AuthResponse): void {
    localStorage.setItem(TOKEN_KEY, response.token);
    localStorage.setItem(USER_KEY, JSON.stringify(response));
    this.currentUserSubject.next(response);
  }

  /** Load previously stored user from localStorage (on app startup) */
  private loadStoredUser(): AuthResponse | null {
    const stored = localStorage.getItem(USER_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return null;
      }
    }
    return null;
  }
}
