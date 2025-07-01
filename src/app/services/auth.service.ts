import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ApiService, User, LoginRequest, RegisterRequest } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  
  currentUser$ = this.currentUserSubject.asObservable();
  isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor(private apiService: ApiService) {
    this.checkAuthStatus();
  }

  private checkAuthStatus(): void {
    if (this.apiService.isAuthenticated()) {
      this.loadUserProfile();
    }
  }

  private loadUserProfile(): void {
    this.apiService.getProfile().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.currentUserSubject.next(response.data);
          this.isAuthenticatedSubject.next(true);
        }
      },
      error: () => {
        this.logout();
      }
    });
  }

  login(credentials: LoginRequest): Observable<any> {
    return new Observable(observer => {
      this.apiService.login(credentials).subscribe({
        next: (response) => {
          if (response.success && response.data) {
            this.apiService.setToken(response.data.token);
            this.currentUserSubject.next(response.data.user);
            this.isAuthenticatedSubject.next(true);
            observer.next(response);
          } else {
            observer.error(response.message || 'Erreur de connexion');
          }
          observer.complete();
        },
        error: (error) => {
          observer.error(error);
          observer.complete();
        }
      });
    });
  }

  register(userData: RegisterRequest): Observable<any> {
    return new Observable(observer => {
      this.apiService.register(userData).subscribe({
        next: (response) => {
          if (response.success && response.data) {
            this.apiService.setToken(response.data.token);
            this.currentUserSubject.next(response.data.user);
            this.isAuthenticatedSubject.next(true);
            observer.next(response);
          } else {
            observer.error(response.message || 'Erreur d\'inscription');
          }
          observer.complete();
        },
        error: (error) => {
          observer.error(error);
          observer.complete();
        }
      });
    });
  }

  logout(): void {
    this.apiService.removeToken();
    this.currentUserSubject.next(null);
    this.isAuthenticatedSubject.next(false);
  }

  isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  hasRole(role: string): boolean {
    const user = this.getCurrentUser();
    return user ? user.role === role : false;
  }

  isStudent(): boolean {
    return this.hasRole('student');
  }

  isCompany(): boolean {
    return this.hasRole('company');
  }

  isAdmin(): boolean {
    return this.hasRole('admin');
  }
}
