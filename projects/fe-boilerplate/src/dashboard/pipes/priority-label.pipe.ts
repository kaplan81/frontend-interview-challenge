import { Pipe, PipeTransform } from '@angular/core';

import { Priority } from '../enums/priority.enum';

const PRIORITY_LABELS: Record<Priority, string> = {
  [Priority.High]: 'Urgent',
  [Priority.Medium]: 'Standard',
  [Priority.Low]: 'Routine',
};

@Pipe({ name: 'priorityLabel', standalone: true })
export class PriorityLabelPipe implements PipeTransform {
  transform(value: Priority | string): string {
    return PRIORITY_LABELS[value as Priority] ?? value;
  }
}
