import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'dateRange',
  standalone: true
})
export class DateRangePipe implements PipeTransform {

  transform(desde: string, hasta: string): string {
    if (!desde || !hasta) return '';

    const d1 = new Date(desde);
    const d2 = new Date(hasta);

    return `Del ${d1.toLocaleDateString()} al ${d2.toLocaleDateString()}`;
  }
}