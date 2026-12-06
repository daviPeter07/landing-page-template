import { Component, input } from '@angular/core';

import { contato } from '../../../core/empresa';
import { whatsappLink } from '../../../core/whatsapp';
import { Icon } from '../icon/icon';
import { Logo } from '../logo/logo';

/** Faixa na cor da marca com o WhatsApp e o Instagram, no fim das páginas. */
@Component({
  selector: 'app-cta-atendimento',
  imports: [Icon, Logo],
  host: { class: 'secao-escura block bg-background text-foreground' },
  templateUrl: './cta-atendimento.html',
})
export class CtaAtendimento {
  readonly titulo = input('Ficou com alguma dúvida?');
  readonly texto = input(
    'Chame no WhatsApp para perguntar sobre um produto ou fazer uma encomenda. No Instagram, você acompanha as novidades.',
  );
  protected readonly contato = contato;
  protected readonly whatsapp = whatsappLink();
}
