import { contato, empresa } from './empresa';

/** Link que abre a conversa no WhatsApp da empresa, já com a mensagem escrita. */
export function whatsappLink(mensagem = `Olá! Vim pelo site do ${empresa.nome}.`) {
  return `https://api.whatsapp.com/send?phone=${contato.whatsapp}&text=${encodeURIComponent(mensagem)}`;
}
