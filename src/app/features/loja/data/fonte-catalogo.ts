import { Injectable } from '@angular/core';

import arquivo from './catalogo.json';
import { Catalogo, DetalheProduto, Produto } from './modelos';

/** Formato de catalogo.json: o catálogo, com a descrição e as fotos de cada produto. */
interface ArquivoCatalogo extends Catalogo {
  produtos: (Produto & Partial<DetalheProduto>)[];
}

const catalogo = arquivo as ArquivoCatalogo;

/**
 * De onde vem o catálogo: o arquivo catalogo.json, ao lado deste. Ele entra no pacote da loja,
 * então serve igual na pré-renderização e no navegador, sem servidor.
 *
 * Para buscar de uma API, troque o corpo dos dois métodos (por exemplo, com HttpClient) e mantenha
 * o formato de modelos.ts. Na pré-renderização não há servidor local: use endereços completos.
 */
@Injectable({ providedIn: 'root' })
export class FonteCatalogo {
  lista(): Promise<Catalogo> {
    return Promise.resolve(catalogo);
  }

  detalhe(id: number): Promise<DetalheProduto | null> {
    const produto = catalogo.produtos.find((p) => p.id === id);
    if (!produto) return Promise.resolve(null);
    return Promise.resolve({
      descricao: produto.descricao ?? '',
      fotos: produto.fotos ?? (produto.foto ? [produto.foto] : []),
    });
  }
}
