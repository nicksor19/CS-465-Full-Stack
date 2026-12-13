import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

@Injectable({providedIn: 'root'})
export class AuthService {
  private token = signal(sessionStorage.getItem('travlr_token') || '');

  constructor(private http: HttpClient) {}

  login(email: string, password: string) {
    return this.http.post<{token: string}>(
      'http://localhost:3000/api/login',
      {email, password}
    ).pipe(tap(result => {
      sessionStorage.setItem('travlr_token', result.token);
      this.token.set(result.token);
    }));
  }

  getToken() {
    return this.token();
  }

  isLoggedIn() {
    try {
      const payload = JSON.parse(
        atob(this.token().split('.')[1]
          .replace(/-/g, '+').replace(/_/g, '/'))
      );
      return payload.exp * 1000 > Date.now();
    } catch {
      return false;
    }
  }

  logout() {
    sessionStorage.removeItem('travlr_token');
    this.token.set('');
  }
}
