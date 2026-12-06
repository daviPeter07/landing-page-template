import { RenderMode, ServerRoute } from '@angular/ssr';

import { lojaServerRoutes } from './features/loja/loja.routes.server';

// Todas as páginas são pré-renderizadas no build (HTML pronto, bom para SEO).
export const serverRoutes: ServerRoute[] = [
  // Loja (opcional): para remover, apague esta linha e o import acima
  ...lojaServerRoutes,
  { path: '**', renderMode: RenderMode.Prerender },
];
