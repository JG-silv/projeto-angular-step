import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  provideRouter,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { firstValueFrom, Observable } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { adminGuard } from './admin.guard';

describe('adminGuard', () => {
  let httpTesting: HttpTestingController;
  let router: Router;

  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem('token', 'test-access-token');
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    httpTesting = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);
  });

  afterEach(() => {
    httpTesting.verify();
    localStorage.clear();
  });

  it('allows the route when the API confirms the admin role', async () => {
    const result = TestBed.runInInjectionContext(() =>
      adminGuard({} as ActivatedRouteSnapshot, { url: '/painel-adm' } as RouterStateSnapshot),
    ) as Observable<boolean | UrlTree>;
    const guardResult = firstValueFrom(result);

    const request = httpTesting.expectOne('https://dummyjson.com/auth/me');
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

    await expect(guardResult).resolves.toBe(true);
  });

  it('redirects non-admin users to products', async () => {
    const result = TestBed.runInInjectionContext(() =>
      adminGuard({} as ActivatedRouteSnapshot, { url: '/painel-adm' } as RouterStateSnapshot),
    ) as Observable<boolean | UrlTree>;
    const guardResult = firstValueFrom(result);

    const request = httpTesting.expectOne('https://dummyjson.com/auth/me');
    request.flush({
      id: 2,
      username: 'user',
      email: 'user@example.com',
      firstName: 'Regular',
      lastName: 'User',
      image: 'https://dummyjson.com/icon/user/128',
      role: 'user',
    });

    const redirect = await guardResult;
    expect(router.serializeUrl(redirect as UrlTree)).toBe('/produtos');
  });
});
