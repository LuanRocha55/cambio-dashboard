import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-converter',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="conv">
      <label>Converter reais</label>
      <input type="number" [(ngModel)]="amount" placeholder="0,00" />
      <div class="conv-results">
        <div class="conv-res"><div class="code">USD</div><div class="val">{{ usd() }}</div></div>
        <div class="conv-res"><div class="code">EUR</div><div class="val">{{ eur() }}</div></div>
        <div class="conv-res"><div class="code">BTC</div><div class="val">{{ btc() }}</div></div>
      </div>
    </section>
  `,
  styles: [``]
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
