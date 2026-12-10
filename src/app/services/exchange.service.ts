import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AwesomeHistoryEntry, AwesomeQuote, QuoteMap } from '../models/quote.model';

@Injectable({ providedIn: 'root' })
export class ExchangeService {
  private readonly base = 'https://economia.awesomeapi.com.br';

  constructor(private readonly http: HttpClient) {}

  getCurrent(): Observable<QuoteMap> {
    return this.http.get<QuoteMap>(`${this.base}/last/USD-BRL,EUR-BRL,BTC-BRL`);
  }

  getHistory(code: string, days = 15): Observable<AwesomeHistoryEntry[]> {
    return this.http.get<AwesomeHistoryEntry[]>(`${this.base}/json/daily/${code}/${days}`);
  }
}
