import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ExchangeService } from '../../services/exchange.service';
import { AwesomeQuote, QuoteMap } from '../../models/quote.model';
import { QuoteCardComponent } from '../../components/quote-card/quote-card.component';
import { ConverterComponent } from '../../components/converter/converter.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, QuoteCardComponent, ConverterComponent],
  template: `
    <div class="app-shell">
      <div class="topbar"><div><h1>Câmbio Dashboard</h1><p>Cotações em tempo real via AwesomeAPI</p></div></div>
      <div class="skel" *ngIf="loading"></div>
      <div class="errbox" *ngIf="error">{{ error }}</div>
      <div class="grid" *ngIf="!loading && !error">
        <app-quote-card label="USD-BRL" [quote]="usd"></app-quote-card>
        <app-quote-card label="EUR-BRL" [quote]="eur"></app-quote-card>
        <app-quote-card label="BTC-BRL" [quote]="btc"></app-quote-card>
      </div>
      <app-converter *ngIf="!loading && !error" [usdRate]="num(usd?.bid)" [eurRate]="num(eur?.bid)" [btcRate]="num(btc?.bid)"></app-converter>
      <nav style="margin-top:20px;display:flex;gap:8px;flex-wrap:wrap">
        <a class="btn" (click)="go('USD-BRL')">Detalhe USD</a>
        <a class="btn" (click)="go('EUR-BRL')">Detalhe EUR</a>
        <a class="btn" (click)="go('BTC-BRL')">Detalhe BTC</a>
      </nav>
    </div>
  `,
  styles: [``]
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
      error: () => { this.error = 'Falha de rede ao carregar cotacoes.'; this.loading = false; }
    });
  }
  num(v?: string): number { return Number(v ?? 0); }
  go(code: string): void { this.router.navigate(['/detail', code]); }
}
