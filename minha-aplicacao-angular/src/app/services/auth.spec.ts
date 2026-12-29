import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { Auth, AuthResponse } from './auth';

describe('Auth', () => {
  let service: Auth;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(Auth);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
    localStorage.clear();
  });

  it('sends login credentials and stores the access token', () => {
    const response: AuthResponse = {
      id: 1,
      username: 'emilys',
      email: 'emily@example.com',
      firstName: 'Emily',
      lastName: 'Johnson',
      image: 'https://dummyjson.com/icon/emilys/128',
      accessToken: 'test-access-token',
      refreshToken: 'test-refresh-token',
    };

    service.login('emilys', 'emilyspass').subscribe();

    const request = httpTesting.expectOne('https://dummyjson.com/auth/login');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      username: 'emilys',
      password: 'emilyspass',
    });
    request.flush(response);

    expect(service.getToken()).toBe('test-access-token');
  });

  it('sends the stored bearer token when requesting the current user', () => {
    localStorage.setItem('token', 'test-access-token');

    service.getMe().subscribe();

    const request = httpTesting.expectOne('https://dummyjson.com/auth/me');
    expect(request.request.method).toBe('GET');
    expect(request.request.headers.get('Authorization')).toBe('Bearer test-access-token');
    request.flush({
      id: 1,
      username: 'emilys',
      email: 'emily@example.com',
      firstName: 'Emily',
      lastName: 'Johnson',
      image: 'https://dummyjson.com/icon/emilys/128',
      role: 'admin',
    });
  });
});
