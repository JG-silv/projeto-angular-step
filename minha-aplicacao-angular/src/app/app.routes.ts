import { Routes } from '@angular/router';
import { adminGuard } from './guards/admin.guard';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';
import { userGuard } from './guards/user.guard';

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
    path: 'produto/:id',
    loadComponent: () =>
      import('./produto-detalhe/produto-detalhe').then(
        (module) => module.ProdutoDetalhe,
      ),
    canActivate: [roleGuard],
  },
  {
    path: 'login',
    loadComponent: () => import('./login/login').then((module) => module.Login),
  },
  {
    path: 'area-usuario',
    loadComponent: () =>
      import('./area-usuario/area-usuario').then(
        (module) => module.AreaUsuario,
      ),
    canActivate: [authGuard, userGuard],
  },
  {
    path: 'painel-adm',
    loadComponent: () =>
      import('./painel-adm/painel-adm').then((module) => module.PainelAdm),
    canActivate: [authGuard, adminGuard],
  },
  {
    path: '**',
    redirectTo: 'produtos',
  },
];
