import { Routes } from '@angular/router';
import { adminGuard } from './guards/admin.guard';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'produtos',
  },
  {
    path: 'produtos',
    loadComponent: () => import('./aula3/aula3').then((module) => module.Aula3),
  },
  {
    path: 'login',
    loadComponent: () => import('./formulario/formulario').then((module) => module.Formulario),
  },
  {
    path: 'cadastro',
    loadComponent: () => import('./cadastro/cadastro').then((module) => module.Cadastro),
  },
  {
    path: 'rxjs-busca',
    loadComponent: () =>
      import('./pages/busca-produtos/busca-produtos').then((module) => module.BuscaProdutos),
  },
  {
    path: 'rxjs-filtro-local',
    loadComponent: () =>
      import('./pages/busca-local/busca-local').then((module) => module.BuscaLocal),
  },
  {
    path: 'componente-pai',
    loadComponent: () =>
      import('./componente-pai/componente-pai').then((module) => module.ComponentePai),
  },
  {
    path: 'produto/:id',
    loadComponent: () =>
      import('./produto-detalhe/produto-detalhe').then((module) => module.ProdutoDetalhe),
    canActivate: [authGuard, roleGuard],
  },
  {
    path: 'painel-adm',
    loadComponent: () => import('./painel-adm/painel-adm').then((module) => module.PainelAdm),
    canActivate: [authGuard, adminGuard],
  },
  {
    path: '**',
    redirectTo: 'produtos',
  },
];
