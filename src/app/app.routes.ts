import { Routes } from '@angular/router';

// Cada página: o endereço, o título (vira "Título · Nome da empresa") e a descrição para buscadores.

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  // Loja (opcional): para remover, apague este bloco (ver README)
  {
    path: 'loja',
    loadChildren: () => import('./features/loja/loja.routes').then((m) => m.lojaRoutes),
  },
  {
    path: 'sobre',
    title: 'Sobre',
    data: {
      descricao:
        'Conheça o ateliê: cerâmica, velas e papelaria feitas à mão, em pequenas fornadas, do barro à embalagem.',
    },
    loadComponent: () => import('./features/sobre/sobre').then((m) => m.Sobre),
  },
  {
    path: 'duvidas',
    title: 'Dúvidas',
    data: {
      descricao: 'Como pedir pelo WhatsApp, pagamento, entrega, encomendas e produtos esgotados.',
    },
    loadComponent: () => import('./features/duvidas/duvidas').then((m) => m.Duvidas),
  },
  {
    path: 'contato',
    title: 'Contato',
    data: {
      descricao:
        'Fale com o ateliê pelo WhatsApp ou pelo Instagram, ou mande uma mensagem pelo site.',
    },
    loadComponent: () => import('./features/contato/contato').then((m) => m.Contato),
  },
  {
    path: '**',
    title: 'Página não encontrada',
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
  },
];
