// Dados da empresa usados em mais de uma página: nome, frase, cidade, domínio e canais de contato.
// Junto com o bloco MARCA de src/styles.css, é o que muda de um site para outro.
//
// Tudo aqui é de exemplo: o Ateliê Aurora é uma marca inventada.

export const empresa = {
  nome: 'Ateliê Aurora',
  /** Frase curta que acompanha o nome no título da página inicial e no compartilhamento. */
  slogan: 'Cerâmica, velas e papelaria feitas à mão',
  /** Descrição padrão das páginas (meta description), com 140 a 160 caracteres. */
  descricao:
    'Canecas de cerâmica, velas aromáticas, cadernos costurados à mão e kits de presente. Escolha na loja do site e finalize o pedido pelo WhatsApp.',
  cidade: 'Sua cidade - UF',
  /** Quem responde no WhatsApp, para os textos "Falar com..." e "... confirma o pedido". */
  atendimento: 'a equipe do ateliê',
  // Domínio do site, sem barra no fim. O scripts/pos-build.mjs lê daqui para o sitemap e o robots.
  site: 'https://example.com',
} as const;

export const contato = {
  telefone: '(00) 90000-0000',
  /** Número do WhatsApp com DDI e DDD, só dígitos. */
  whatsapp: '5500900000000',
  instagram: {
    usuario: '@seu.perfil',
    url: 'https://www.instagram.com/',
  },
} as const;
