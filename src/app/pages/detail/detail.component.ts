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
    <div class="detail-wrap">
      <a class="btn" routerLink="/" style="margin-bottom:16px;display:inline-block">Voltar</a>
      <div class="topbar"><div><h1>Histórico {{ code }}</h1><p>Últimos 15 dias</p></div></div>
      <div class="skel" *ngIf="loading"></div>
      <div class="errbox" *ngIf="error">{{ error }}</div>
      <div class="chart" *ngIf="!loading && !error">
        <app-history-chart [entries]="entries"></app-history-chart>
        <div class="period">Variação do período: {{ periodVar() }}%</div>
      </div>
    </div>
  `,
  styles: [``]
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
      error: () => { this.error = 'Falha de rede ao carregar Histórico.'; this.loading = false; }
    });
  }
  periodVar(): string {
    if (this.entries.length < 2) return '0';
    const first = Number(this.entries[this.entries.length - 1].bid);
    const last = Number(this.entries[0].bid);
    return (( (last - first) / first) * 100).toFixed(2);
  }
}
