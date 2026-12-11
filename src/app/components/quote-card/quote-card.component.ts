import { Component, Input } from '@angular/core';
import { AwesomeQuote } from '../../models/quote.model';

@Component({
  selector: 'app-quote-card',
  standalone: true,
  template: `
    <article class="card">
      <div class="quote-head">
        <span class="symbol">{{ label.split('-')[0] }}</span>
        <span class="name">{{ quote?.name ?? label }}</span>
      </div>
      <div class="price">{{ quote ? ('R$ ' + quote.bid) : '—' }}</div>
      <span class="var" [class.up]="!isNeg()" [class.down]="isNeg()">
        {{ isNeg() ? '↓' : '↑' }} {{ quote?.pctChange ?? '0' }}%
      </span>
      <div class="time">Atualizado em {{ quote?.create_date ?? '—' }}</div>
    </article>
  `,
  styles: [``]
})
export class QuoteCardComponent {
  @Input() label = '';
  @Input() quote: AwesomeQuote | null = null;
  isNeg(): boolean { return Number(this.quote?.pctChange ?? 0) < 0; }
}
