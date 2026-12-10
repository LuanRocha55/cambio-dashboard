import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-converter',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="conv">
      <label>Valor em R$ <input type="number" [(ngModel)]="amount" /></label>
      <ul>
        <li>USD: {{ usd() }}</li>
        <li>EUR: {{ eur() }}</li>
        <li>BTC: {{ btc() }}</li>
      </ul>
    </section>
  `,
  styles: [`.conv{border:1px solid #ddd;padding:1rem;border-radius:8px;margin-top:1rem}`]
})
export class ConverterComponent {
  @Input() usdRate = 0;
  @Input() eurRate = 0;
  @Input() btcRate = 0;
  amount = 0;
  usd(): string { return (this.amount / (this.usdRate || 1)).toFixed(2); }
  eur(): string { return (this.amount / (this.eurRate || 1)).toFixed(2); }
  btc(): string { return (this.amount / (this.btcRate || 1)).toFixed(6); }
}
