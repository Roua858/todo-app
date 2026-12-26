import { Pipe, PipeTransform } from '@angular/core';

const TWO_DAYS = 2 * 24 * 60 * 60 * 1000;   // 2 jours en millisecondes

// 4e partie : contour rouge si la date d'échéance est à moins de 2 jours (ou déjà dépassée)
// Utilisation : [style.outline]="todo.end_date | todo"
@Pipe({ name: 'todo' })
export class TodoPipe implements PipeTransform {
  transform(endDate: Date | string): string {
    const remaining = new Date(endDate).getTime() - new Date().getTime();
    return remaining < TWO_DAYS ? '2px solid #d3122a' : 'none';
  }
}
