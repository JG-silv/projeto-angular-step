import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { Auth } from '../services/auth';

export const adminGuard: CanActivateFn = (_route, state) => {
  const auth = inject(Auth);
  const router = inject(Router);

  return auth.getMe().pipe(
    map((user) => (user.role === 'admin' ? true : router.createUrlTree(['/produtos']))),
    catchError((error: unknown) => {
      console.error('Não foi possível verificar a permissão de administrador:', error);
      auth.logout();
      return of(
        router.createUrlTree(['/login'], {
          queryParams: { returnUrl: state.url },
        }),
      );
    }),
  );
};
