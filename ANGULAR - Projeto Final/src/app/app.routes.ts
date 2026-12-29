import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'dashboard',
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/dashboard/dashboard').then((m) => m.Dashboard),
  },
  {
    path: 'produtos',
    loadComponent: () =>
      import('./features/produtos/produtos').then((m) => m.Produtos),
  },
  {
    path: 'produto/:id',
    loadComponent: () =>
      import('./features/produto-detalhe/produto-detalhe').then((m) => m.ProdutoDetalhe),
  },
  {
    path: 'painel-adm',
    loadComponent: () =>
      import('./features/painel-adm/painel-adm').then((m) => m.PainelAdm),
    canActivate: [authGuard, roleGuard],
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/login/login').then((m) => m.Login),
  },
  {
    path: '**',
    redirectTo: 'dashboard',
  },
];
