import { booleanAttribute, Component, input } from '@angular/core';

/**
 * Logo da empresa na cor do texto (os desenhos ficam em public/logo.svg).
 * Completa: o emblema. Sem `completo`, só o monograma.
 */
@Component({
  selector: 'app-logo',
  host: { class: 'inline-block' },
  templateUrl: './logo.html',
})
export class Logo {
  readonly completo = input(false, { transform: booleanAttribute });
}
