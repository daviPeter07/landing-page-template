import { contato } from '../../core/empresa';

// Perguntas frequentes, em grupos. Cada grupo vira um acordeão (só uma pergunta aberta por vez).

export const grupos = [
  {
    titulo: 'Pedidos',
    perguntas: [
      {
        p: 'Como faço um pedido?',
        r: 'Escolha os produtos na loja do site e coloque no carrinho. Depois, toque em “Enviar pedido pelo WhatsApp”: abre uma conversa com a lista pronta, e é só mandar.',
      },
      {
        p: 'Dá para pedir um produto só?',
        r: 'Sim. Na página do produto, “Comprar agora” manda só aquele item direto para o WhatsApp.',
      },
      {
        p: 'Posso pagar pelo site?',
        r: 'Não. O site monta o pedido, e o pagamento é combinado na conversa pelo WhatsApp.',
      },
      {
        p: 'Vocês fazem entrega?',
        r: 'Sim. Ao mandar o pedido pelo WhatsApp, combine a entrega ou a retirada.',
      },
    ],
  },
  {
    titulo: 'Produtos',
    perguntas: [
      {
        p: 'As peças são todas iguais às fotos?',
        r: 'Quase. Como são feitas à mão, cada peça tem pequenas diferenças de cor e de forma.',
      },
      {
        p: 'O produto que eu quero está esgotado. E agora?',
        r: `Mande uma mensagem no WhatsApp ${contato.telefone} perguntando pela próxima fornada.`,
      },
      {
        p: 'Vocês fazem encomendas?',
        r: 'Sim: peças com nome, em outra cor ou em quantidade para eventos. Conte o que precisa pelo WhatsApp.',
      },
    ],
  },
];
