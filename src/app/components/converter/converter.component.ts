import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-converter',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="conv">
      <label>Converter</label>
      <div class="swap-row">
        <input type="number" [(ngModel)]="amount" placeholder="0,00" />
        <button class="swap" (click)="swap()" title="Trocar direcao">⇄</button>
        <span class="cur">{{ inputCur }}</span>
      </div>
      <div class="conv-results">
        <div class="conv-res"><div class="code">USD</div><div class="val">{{ usd() }}</div></div>
        <div class="conv-res"><div class="code">EUR</div><div class="val">{{ eur() }}</div></div>
        <div class="conv-res"><div class="code">BTC</div><div class="val">{{ btc() }}</div></div>
      </div>
    </section>
  `,
  styles: [`.swap-row{display:flex;align-items:center;gap:8px}.swap{background:#16203a;border:1px solid #1f2a44;color:#e8ecf4;border-radius:10px;padding:10px 14px;cursor:pointer;font-size:1.2rem}.cur{color:#7d86a0;font-weight:600}`]
})
export class ConverterComponent {
  @Input() usdRate = 0;
  @Input() eurRate = 0;
  @Input() btcRate = 0;
  amount = 0;
  dir: 'brl2x' | 'x2brl' = 'brl2x';
  selected: 'USD' | 'EUR' | 'BTC' = 'USD';
  get inputCur(): string { return this.dir === 'brl2x' ? 'BRL' : this.selected; }
  swap(): void { this.dir = this.dir === 'brl2x' ? 'x2brl' : 'brl2x'; }
  private rate(): number {
    if (this.selected === 'USD') return this.usdRate;
    if (this.selected === 'EUR') return this.eurRate;
    return this.btcRate;
  }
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
