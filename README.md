# Cambio Dashboard

Dashboard financeiro de cotacoes (USD-BRL, EUR-BRL, BTC-BRL) em Angular.

GitHub Pages: https://luan-rocha.github.io/cambio-dashboard/

## Stack
- Angular 20 (standalone components)
- TypeScript, RxJS, HttpClient

## Rodar
npm.cmd install
npm.cmd start

## Build producao
npm.cmd run build

## Arquitetura
- ExchangeService consome AwesomeAPI (sem chave).
- Componentes: QuoteCard, Converter, HistoryChart.
- Paginas: Dashboard, Detail (rota por moeda).
- Grafico em canvas puro.
