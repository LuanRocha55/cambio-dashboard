import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ExchangeService } from '../../services/exchange.service';
import { AwesomeHistoryEntry } from '../../models/quote.model';
import { HistoryChartComponent } from '../../components/history-chart/history-chart.component';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, HistoryChartComponent],
  template: `
    <main>
      <h1>Histórico {{ code }}</h1>
      <p *ngIf="loading">Carregando...</p>
      <p *ngIf="error" class="err">{{ error }}</p>
      <app-history-chart [entries]="entries" *ngIf="!loading && !error"></app-history-chart>
      <a routerLink="/">Voltar</a>
    </main>
  `,
  styles: [`.err{color:#c00}`]
})
export class DetailComponent implements OnInit {
  code = '';
  loading = true;
  error = '';
  entries: AwesomeHistoryEntry[] = [];
  constructor(private route: ActivatedRoute, private svc: ExchangeService) {}
  ngOnInit(): void {
    this.code = this.route.snapshot.paramMap.get('code') ?? 'USD-BRL';
    this.svc.getHistory(this.code, 15).subscribe({
      next: (d) => { this.entries = d; this.loading = false; },
      error: () => { this.error = 'Falha de rede ao carregar histórico.'; this.loading = false; }
    });
  }
}
