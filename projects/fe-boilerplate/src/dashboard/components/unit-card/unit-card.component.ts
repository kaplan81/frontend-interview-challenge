import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

import { Unit } from '../../../app/app/models/unit.model';
import { Priority } from '../../enums/priority.enum';
import { PriorityLabelPipe } from '../../pipes/priority-label.pipe';

const PRIORITY_BADGE_CLASSES: Record<Priority, string> = {
  [Priority.High]: 'bg-red-100 text-red-700 ring-red-600/20',
  [Priority.Medium]: 'bg-amber-100 text-amber-700 ring-amber-600/20',
  [Priority.Low]: 'bg-green-100 text-green-700 ring-green-600/20',
};

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DatePipe, PriorityLabelPipe],
  selector: 'smp-unit-card',
  standalone: true,
  styleUrls: ['./unit-card.component.scss'],
  templateUrl: './unit-card.component.html',
})
export class UnitCardComponent {
  @Input({ required: true }) unit!: Unit;

  @Output() markClean = new EventEmitter<void>();
  @Output() markDirty = new EventEmitter<void>();

  get priorityBadgeClass(): string {
    return PRIORITY_BADGE_CLASSES[this.unit.priority as Priority] ?? '';
  }
}
