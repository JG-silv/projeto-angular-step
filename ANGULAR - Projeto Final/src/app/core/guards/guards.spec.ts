import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';
import { authGuard } from './auth.guard';
import { roleGuard } from './role.guard';

describe('guards do Projeto Final', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  it('bloqueia rota protegida sem token e redireciona para login', () => {
    const result = TestBed.runInInjectionContext(() =>
      authGuard({} as never, { url: '/painel-adm' } as never),
    );
    expect(result).not.toBe(true);
  });

  it('permite rota protegida com token', () => {
    localStorage.setItem('token', '123456');
    const result = TestBed.runInInjectionContext(() =>
      authGuard({} as never, { url: '/painel-adm' } as never),
    );
    expect(result).toBe(true);
  });

  it('exige isAdmin = true no roleGuard', () => {
    expect(
      TestBed.runInInjectionContext(() => roleGuard({} as never, {} as never)),
    ).not.toBe(true);

    localStorage.setItem('isAdmin', 'true');
    expect(
      TestBed.runInInjectionContext(() => roleGuard({} as never, {} as never)),
    ).toBe(true);
  });
});
