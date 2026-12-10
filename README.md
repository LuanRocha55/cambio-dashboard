# Cambio Dashboard

Dashboard financeiro de cotações (USD-BRL, EUR-BRL, BTC-BRL) usando Angular.

## Stack
- Angular 20 (standalone components, signals)
- TypeScript
- RxJS
- HttpClient

## Rodar
npm.cmd install
npm.cmd start

## Build produção
npm.cmd run build

## Arquitetura
- `ExchangeService` consome AwesomeAPI (sem chave).
- Componentes: QuoteCard, Converter, HistoryChart.
- Páginas: Dashboard, Detail (rota por moeda).
- Gráfico em canvas puro (sem lib).
