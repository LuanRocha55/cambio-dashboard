import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

type Cur = 'BRL' | 'USD' | 'EUR' | 'BTC';

@Component({
  selector: 'app-converter',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <section class="conv">
      <label>Converter</label>
      <div class="swap-row">
        <input type="number" [(ngModel)]="amount" placeholder="0,00" />
        <span class="cur">{{ inputCur }}</span>
        <button class="swap" (click)="swapTo(nextCur)" title="Trocar">⇄</button>
        <div class="selector">
          <button *ngFor="let c of others()" class="sel" (click)="swapTo(c)">{{ c }}</button>
        </div>
      </div>
      <div class="conv-results">
        <div class="conv-res" *ngFor="let c of others()">
          <div class="code">{{ c }}</div>
          <div class="val">{{ convert(c) }}</div>
        </div>
      </div>
    </section>
  `,
  styles: [`.swap-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.swap{background:#16203a;border:1px solid #1f2a44;color:#e8ecf4;border-radius:10px;padding:10px 14px;cursor:pointer;font-size:1.2rem}.cur{color:#7d86a0;font-weight:600;min-width:40px}.selector{display:flex;gap:6px}.sel{background:#070b14;border:1px solid #1a2338;color:#e8ecf4;border-radius:8px;padding:6px 10px;cursor:pointer}.conv-res{background:#070b14;border:1px solid #1a2338;border-radius:10px;padding:12px}`]
})
export class ConverterComponent {
  @Input() usdRate = 0;
  @Input() eurRate = 0;
  @Input() btcRate = 0;
  amount = 0;
  inputCur: Cur = 'BRL';
  get nextCur(): Cur { return this.others()[0]; }
  rate(c: Cur): number {
    if (c === 'BRL') return 1;
    if (c === 'USD') return this.usdRate || 1;
    if (c === 'EUR') return this.eurRate || 1;
    return this.btcRate || 1;
  }
  all(): Cur[] { return ['BRL', 'USD', 'EUR', 'BTC']; }
  others(): Cur[] { return this.all().filter(c => c !== this.inputCur); }
  swapTo(c: Cur): void { this.inputCur = c; }
  convert(c: Cur): string {
    const v = this.amount * (this.rate(c) / this.rate(this.inputCur));
    const dec = c === 'BTC' ? 6 : 2;
    return v.toFixed(dec);
  }
}
