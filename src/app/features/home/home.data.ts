// Textos e imagens da página inicial. As imagens de exemplo ficam em public/images/exemplo.
// Os links com /loja apontam para a loja; se você remover a loja, troque-os (ver README).

/** As três imagens ao lado do título, no topo. */
export const vitrine = [
  { imagem: '/images/exemplo/caneca-terracota.svg', alt: 'Caneca de cerâmica terracota' },
  { imagem: '/images/exemplo/vela-alecrim.svg', alt: 'Vela de alecrim em pote de vidro' },
  { imagem: '/images/exemplo/caderno-verde.svg', alt: 'Caderno costurado com capa verde' },
] as const;

/** Frases da faixa rolante logo abaixo do topo. */
export const faixa = [
  'Cerâmica torneada',
  'Velas de cera vegetal',
  'Cadernos costurados',
  'Kits de presente',
  'Encomendas sob medida',
] as const;

/** "Em destaque": produtos com link para a busca na loja. */
export const destaques = [
  {
    nome: 'Caneca Terracota',
    linha: 'Cerâmica',
    texto: '350 ml, torneada à mão e esmaltada peça por peça.',
    imagem: '/images/exemplo/caneca-terracota.svg',
    busca: 'Caneca',
  },
  {
    nome: 'Vela Alecrim e Limão',
    linha: 'Velas',
    texto: 'Cera vegetal em pote de vidro, cerca de 35 horas de queima.',
    imagem: '/images/exemplo/vela-alecrim.svg',
    busca: 'Vela',
  },
  {
    nome: 'Caderno Costurado A5',
    linha: 'Papelaria',
    texto: '96 folhas pólen e costura aparente.',
    imagem: '/images/exemplo/caderno-terracota.svg',
    busca: 'Caderno',
  },
  {
    nome: 'Kit Café da Manhã',
    linha: 'Presentes',
    texto: 'Duas canecas e um caderno de bolso em caixa com laço.',
    imagem: '/images/exemplo/kit-cafe.svg',
    busca: 'Kit',
  },
] as const;

/** Atalhos para as categorias da loja (ids de src/app/features/loja/data/catalogo.json). */
export const categorias = [
  { nome: 'Canecas e xícaras', id: 1 },
  { nome: 'Velas', id: 2 },
  { nome: 'Papelaria', id: 3 },
  { nome: 'Mesa posta', id: 4 },
  { nome: 'Kits de presente', id: 5 },
] as const;

export const passos = [
  {
    titulo: 'Escolha na loja',
    texto: 'Busque pelo nome, filtre por categoria ou preço e coloque os produtos no carrinho.',
  },
  {
    titulo: 'Envie pelo WhatsApp',
    texto: 'O carrinho vira uma mensagem com os produtos, as quantidades e o total.',
  },
  {
    titulo: 'Combine a entrega',
    texto: 'Confirmamos a disponibilidade e os valores e combinamos o pagamento e a entrega.',
  },
] as const;
