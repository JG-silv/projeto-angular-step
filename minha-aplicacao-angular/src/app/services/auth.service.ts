import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, switchMap, tap, throwError, catchError } from 'rxjs';

export interface AuthenticatedUser {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  role?: string;
}

interface LoginResponse {
  accessToken?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly api = 'https://dummyjson.com/auth';
  private readonly tokenKey = 'token';

  login(username: string, password: string): Observable<AuthenticatedUser> {
    return this.http
      .post<LoginResponse>(`${this.api}/login`, { username, password })
      .pipe(
        switchMap(({ accessToken }) => {
          if (!accessToken) {
            return throwError(() => new Error('A API não retornou um token.'));
          }

          localStorage.setItem(this.tokenKey, accessToken);

          return this.getMe().pipe(
            tap((user) => this.storeRole(user.role)),
            catchError((error: unknown) => {
              this.logout();
              return throwError(() => error);
            }),
          );
        }),
      );
  }

  getMe(): Observable<AuthenticatedUser> {
    const token = localStorage.getItem(this.tokenKey);

    if (!token) {
      return throwError(() => new Error('Não há token de autenticação.'));
    }

    return this.http.get<AuthenticatedUser>(`${this.api}/me`, {
      headers: new HttpHeaders({ Authorization: `Bearer ${token}` }),
    });
  }

  hasToken(): boolean {
    return Boolean(localStorage.getItem(this.tokenKey));
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem('isAdmin');
  }

  private storeRole(role?: string): void {
    localStorage.setItem('isAdmin', String(role === 'admin'));
  }
}
