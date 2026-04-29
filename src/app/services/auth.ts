import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environment';
import { Observable, Subscription, timer } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private router = inject(Router);
  private refreshSubscription: Subscription | null = null;

  constructor(private http : HttpClient){

  }

  login(payload : any){
    return this.http.post(`${environment.apiUrl}/auth/login`, payload)

  }

  register(payload : any){
    return this.http.post(`${environment.apiUrl}/auth/register`, payload)
  }

  refreshToken(payload: { accessToken: string; refreshToken: string }): Observable<any> {
    return this.http.post(`${environment.apiUrl}/auth/refresh`, payload);
  }

  storeAuthData(data: any): void {
    if (data?.accessToken) {
      localStorage.setItem('token', data.accessToken);
    }

    if (data?.refreshToken) {
      localStorage.setItem('refreshToken', data.refreshToken);
    }

    if (data?.userId) {
      localStorage.setItem('userId', data.userId.toString());
    }

    if (data?.userName) {
      localStorage.setItem('userName', data.userName);
    }

    if (data?.email) {
      localStorage.setItem('email', data.email);
    }

    if (data?.role) {
      localStorage.setItem('role', data.role);
    }

    this.startTokenRefreshTimer();
  }

  getAccessToken(): string | null {
    return localStorage.getItem('token');
  }

  getRefreshToken(): string | null {
    return localStorage.getItem('refreshToken');
  }

  clearAuthData(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    localStorage.removeItem('email');
    localStorage.removeItem('role');

    if (this.refreshSubscription) {
      this.refreshSubscription.unsubscribe();
      this.refreshSubscription = null;
    }
  }

  initializeAuth(): void {
    const accessToken = this.getAccessToken();
    const refreshToken = this.getRefreshToken();

    if (!accessToken || !refreshToken) {
      return;
    }

    if (this.isTokenExpired(accessToken)) {
      this.tryRefreshToken().subscribe({
        error: () => this.clearAuthData()
      });
      return;
    }

    this.startTokenRefreshTimer();
  }

  startTokenRefreshTimer(): void {
    const accessToken = this.getAccessToken();

    if (!accessToken) {
      return;
    }

    const expiresAt = this.getTokenExpiryTime(accessToken);
    if (!expiresAt) {
      return;
    }

    const refreshBeforeMs = 60 * 1000;
    const timeout = Math.max(expiresAt - Date.now() - refreshBeforeMs, 0);

    if (this.refreshSubscription) {
      this.refreshSubscription.unsubscribe();
    }

    this.refreshSubscription = timer(timeout).subscribe(() => {
      this.tryRefreshToken().subscribe({
        error: () => this.clearAuthData()
      });
    });
  }

  tryRefreshToken(): Observable<any> {
    const accessToken = this.getAccessToken();
    const refreshToken = this.getRefreshToken();

    return new Observable(observer => {
      if (!accessToken || !refreshToken) {
        observer.error('No tokens found');
        return;
      }

      this.refreshToken({
        accessToken: accessToken,
        refreshToken: refreshToken
      }).subscribe({
        next: (res: any) => {
          const authData = res?.data;

          if (authData) {
            this.storeAuthData(authData);
          }

          observer.next(res);
          observer.complete();
        },
        error: (err) => {
          observer.error(err);
        }
      });
    });
  }

  private getTokenExpiryTime(token: string): number | null {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload?.exp ? payload.exp * 1000 : null;
    } catch {
      return null;
    }
  }

  private isTokenExpired(token: string): boolean {
    const expiryTime = this.getTokenExpiryTime(token);

    if (!expiryTime) {
      return true;
    }

    return Date.now() >= expiryTime;
  }

   

  logout(): void {
    this.clearAuthData();
    this.router.navigate(['/login']);
  }
}

