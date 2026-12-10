import { Component, Input } from '@angular/core';
import { AwesomeQuote } from '../../models/quote.model';

@Component({
  selector: 'app-quote-card',
  standalone: true,
  template: `
    <article class="card">
      <h3>{{ quote?.name ?? label }}</h3>
      <p class="value">{{ quote ? ('R$ ' + quote.bid) : '—' }}</p>
      <p class="var" [class.neg]="isNeg()">Variação: {{ quote?.pctChange ?? '0' }}%</p>
      <p class="time">{{ quote?.create_date ?? '' }}</p>
    </article>
  `,
  styles: [`.card{border:1px solid #ddd;padding:1rem;border-radius:8px}.value{font-size:1.5rem;font-weight:bold}.neg{color:#c00}`]
})
export class QuoteCardComponent {
  @Input() label = '';
  @Input() quote: AwesomeQuote | null = null;
  isNeg(): boolean { return Number(this.quote?.pctChange ?? 0) < 0; }
}
