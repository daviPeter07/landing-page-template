// Itens do menu, usados no cabeçalho e no rodapé.

export const navegacao = [
  { href: '/', label: 'Início' },
  // Loja (opcional): para remover, apague esta linha
  { href: '/loja', label: 'Loja' },
  { href: '/sobre', label: 'Sobre' },
  { href: '/duvidas', label: 'Dúvidas' },
  { href: '/contato', label: 'Contato' },
] as const;
