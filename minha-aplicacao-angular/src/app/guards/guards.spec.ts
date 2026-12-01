import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { provideRouter, Router } from '@angular/router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { firstValueFrom } from 'rxjs';
import { routes } from '../app.routes';
import { AuthService } from '../services/auth.service';

const apiMeUrl = 'https://dummyjson.com/auth/me';
const apiLoginUrl = 'https://dummyjson.com/auth/login';
const testUser = {
  id: 1,
  username: 'test',
  firstName: 'Test',
  lastName: 'User',
  email: 'test@example.com',
};

function waitForProfileRequest(httpTestingController: HttpTestingController) {
  return vi.waitFor(() => {
    const request = httpTestingController.match(apiMeUrl)[0];

    if (!request) {
      throw new Error('The guard has not requested the authenticated profile.');
    }

    return request;
  });
}

describe('route guards', () => {
  let router: Router;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });

    router = TestBed.inject(Router);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    localStorage.clear();
    httpTestingController.verify();
  });

  it('redirects an unauthenticated visitor from the admin panel to login', async () => {
    await router.navigateByUrl('/painel-adm');

    expect(router.url).toBe('/login');
    httpTestingController.expectNone(apiMeUrl);
  });

  it('allows an admin to enter the admin panel', async () => {
    localStorage.setItem('token', 'valid-token');

    const navigation = router.navigateByUrl('/painel-adm');
    (await waitForProfileRequest(httpTestingController)).flush({
      ...testUser,
      role: 'admin',
    });
    await navigation;

    expect(router.url).toBe('/painel-adm');
  });

  it('redirects a non-admin away from the admin panel', async () => {
    localStorage.setItem('token', 'valid-token');

    const navigation = router.navigateByUrl('/painel-adm');
    (await waitForProfileRequest(httpTestingController)).flush({
      ...testUser,
      role: 'user',
    });
    await navigation;

    expect(router.url).toBe('/produtos');
  });

  it('allows a user role into the user area', async () => {
    localStorage.setItem('token', 'valid-token');

    const navigation = router.navigateByUrl('/area-usuario');
    (await waitForProfileRequest(httpTestingController)).flush({
      ...testUser,
      role: 'user',
    });
    await navigation;

    expect(router.url).toBe('/area-usuario');
  });

  it('redirects a non-user role away from the user area', async () => {
    localStorage.setItem('token', 'valid-token');

    const navigation = router.navigateByUrl('/area-usuario');
    (await waitForProfileRequest(httpTestingController)).flush({
      ...testUser,
      role: 'admin',
    });
    await navigation;

    expect(router.url).toBe('/produtos');
  });

  it('protects product details using the isAdmin flag', async () => {
    await router.navigateByUrl('/produto/42');
    expect(router.url).toBe('/produtos');

    localStorage.setItem('isAdmin', 'true');
    await router.navigateByUrl('/produto/42');
    expect(router.url).toBe('/produto/42');
  });

  it('stores the JWT and admin flag after loading the authenticated profile', async () => {
    const authService = TestBed.inject(AuthService);
    const login = firstValueFrom(authService.login('emilys', 'emilyspass'));

    httpTestingController.expectOne(apiLoginUrl).flush({
      accessToken: 'admin-token',
    });
    httpTestingController.expectOne(apiMeUrl).flush({
      ...testUser,
      role: 'admin',
    });

    const user = await login;

    expect(user.role).toBe('admin');
    expect(localStorage.getItem('token')).toBe('admin-token');
    expect(localStorage.getItem('isAdmin')).toBe('true');
  });
});
