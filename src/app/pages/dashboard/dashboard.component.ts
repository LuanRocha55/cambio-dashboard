import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ExchangeService } from '../../services/exchange.service';
import { AwesomeQuote, QuoteMap } from '../../models/quote.model';
import { QuoteCardComponent } from '../../components/quote-card/quote-card.component';
import { ConverterComponent } from '../../components/converter/converter.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, QuoteCardComponent, ConverterComponent],
  template: `
    <main>
      <h1>Cotações</h1>
      <p *ngIf="loading">Carregando...</p>
      <p *ngIf="error" class="err">{{ error }}</p>
      <div class="grid" *ngIf="!loading && !error">
        <app-quote-card label="USD-BRL" [quote]="usd"></app-quote-card>
        <app-quote-card label="EUR-BRL" [quote]="eur"></app-quote-card>
        <app-quote-card label="BTC-BRL" [quote]="btc"></app-quote-card>
      </div>
      <app-converter [usdRate]="num(usd?.bid)" [eurRate]="num(eur?.bid)" [btcRate]="num(btc?.bid)"></app-converter>
      <nav>
        <a (click)="go('USD-BRL')">Detalhe USD</a> |
        <a (click)="go('EUR-BRL')">Detalhe EUR</a> |
        <a (click)="go('BTC-BRL')">Detalhe BTC</a>
      </nav>
    </main>
  `,
  styles: [`.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem}.err{color:#c00}`]
})
export class DashboardComponent implements OnInit {
  loading = true;
  error = '';
  data: QuoteMap = {};
  get usd(): AwesomeQuote | null { return this.data['USDBRL'] ?? null; }
  get eur(): AwesomeQuote | null { return this.data['EURBRL'] ?? null; }
  get btc(): AwesomeQuote | null { return this.data['BTCBRL'] ?? null; }
  constructor(private svc: ExchangeService, private router: Router) {}
  ngOnInit(): void {
    this.svc.getCurrent().subscribe({
      next: (d) => { this.data = d; this.loading = false; },
      error: () => { this.error = 'Falha de rede ao carregar cotações.'; this.loading = false; }
    });
  }
  num(v?: string): number { return Number(v ?? 0); }
  go(code: string): void { this.router.navigate(['/detail', code]); }
}
