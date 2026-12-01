import { Routes } from '@angular/router';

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
  },
  {
    path: 'painel-adm',
    loadComponent: () =>
      import('./painel-adm/painel-adm').then((module) => module.PainelAdm),
  },
  {
    path: '**',
    redirectTo: 'produtos',
  },
];
