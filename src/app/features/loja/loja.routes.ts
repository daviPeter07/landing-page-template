import { Routes } from '@angular/router';

export const lojaRoutes: Routes = [
  {
    path: '',
    title: 'Loja',
    data: {
      descricao:
        'Canecas, velas, cadernos e kits de presente feitos à mão. Escolha os produtos e finalize o pedido pelo WhatsApp.',
    },
    loadComponent: () => import('./lista/lista').then((m) => m.Lista),
  },
  {
    path: 'produto/:id',
    title: 'Loja',
    loadComponent: () => import('./detalhe/detalhe').then((m) => m.Detalhe),
  },
];
