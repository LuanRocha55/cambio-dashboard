import { Component, Input, OnChanges } from '@angular/core';
import { AwesomeHistoryEntry } from '../../models/quote.model';

@Component({
  selector: 'app-history-chart',
  standalone: true,
  template: `<canvas #c width="600" height="240"></canvas>`,
  styles: [``]
})
export class HistoryChartComponent implements OnChanges {
  @Input() entries: AwesomeHistoryEntry[] = [];
  ngOnChanges(): void {
    const canvas = document.querySelector('canvas') as HTMLCanvasElement | null;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    const vals = this.entries.map(e => Number(e.bid)).reverse();
    if (vals.length === 0) return;
    const min = Math.min(...vals), max = Math.max(...vals);
    const pad = 20;
    ctx.strokeStyle = '#1976d2';
    ctx.beginPath();
    vals.forEach((v,i) => {
      const x = pad + (i/(vals.length-1))*(canvas.width-2*pad);
      const y = canvas.height - pad - ((v-min)/(max-min||1))*(canvas.height-2*pad);
      if (i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
    });
    ctx.stroke();
  }
}
