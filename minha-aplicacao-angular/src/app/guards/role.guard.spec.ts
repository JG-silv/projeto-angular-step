import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  provideRouter,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';
import { roleGuard } from './role.guard';

describe('roleGuard', () => {
  let router: Router;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRouter([])],
    });
    router = TestBed.inject(Router);
  });

  it('allows the route when isAdmin is true in localStorage', () => {
    localStorage.setItem('isAdmin', 'true');

    const result = TestBed.runInInjectionContext(() =>
      roleGuard({} as ActivatedRouteSnapshot, { url: '/produto/10' } as RouterStateSnapshot),
    );

    expect(result).toBe(true);
    localStorage.clear();
  });

  it('redirects to products when isAdmin is not true', () => {
    localStorage.setItem('isAdmin', 'false');

    const result = TestBed.runInInjectionContext(() =>
      roleGuard({} as ActivatedRouteSnapshot, { url: '/produto/10' } as RouterStateSnapshot),
    ) as UrlTree;

    expect(router.serializeUrl(result)).toBe('/produtos');
    localStorage.clear();
  });
});
