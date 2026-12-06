import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { contato, empresa } from '../../core/empresa';
import { Reveal } from '../../shared/directives/reveal';
import { CtaAtendimento } from '../../shared/ui/cta-atendimento/cta-atendimento';
import { Eyebrow } from '../../shared/ui/eyebrow/eyebrow';
import { Icon } from '../../shared/ui/icon/icon';
import { PageHero } from '../../shared/ui/page-hero/page-hero';
import { linhas, numeros } from './sobre.data';

@Component({
  selector: 'app-sobre',
  imports: [CtaAtendimento, Eyebrow, Icon, NgOptimizedImage, PageHero, Reveal, RouterLink],
  templateUrl: './sobre.html',
})
export class Sobre {
  protected readonly empresa = empresa;
  protected readonly contato = contato;
  protected readonly linhas = linhas;
  protected readonly numeros = numeros;
}
