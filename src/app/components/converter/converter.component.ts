import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-converter',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="conv">
      <label>Converter</label>
      <div style="display:flex;gap:8px;margin-bottom:10px">
        <button class="btn" (click)="dir='brl2x'">R$ → moeda</button>
        <button class="btn" (click)="dir='x2brl'">Moeda → R$</button>
      </div>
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
  dir: 'brl2x' | 'x2brl' = 'brl2x';
  usd(): string {
    if (this.dir === 'brl2x') return (this.amount / (this.usdRate || 1)).toFixed(2);
    return (this.amount * (this.usdRate || 1)).toFixed(2);
  }
  eur(): string {
    if (this.dir === 'brl2x') return (this.amount / (this.eurRate || 1)).toFixed(2);
    return (this.amount * (this.eurRate || 1)).toFixed(2);
  }
  btc(): string {
    if (this.dir === 'brl2x') return (this.amount / (this.btcRate || 1)).toFixed(6);
    return (this.amount * (this.btcRate || 1)).toFixed(2);
  }
}
