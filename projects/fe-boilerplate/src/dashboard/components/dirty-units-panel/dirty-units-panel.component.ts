import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, signal, WritableSignal } from '@angular/core';

import { Unit } from '../../../app/app/models/unit.model';
import { CleanFormData } from '../../models/clean-form.model';
import { MarkCleanFormComponent } from '../mark-clean-form/mark-clean-form.component';
import { UnitCardComponent } from '../unit-card/unit-card.component';

export interface ConfirmCleanEvent {
  data: CleanFormData;
  id: number;
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MarkCleanFormComponent, UnitCardComponent],
  selector: 'smp-dirty-units-panel',
  standalone: true,
  styleUrls: ['./dirty-units-panel.component.scss'],
  templateUrl: './dirty-units-panel.component.html',
})
export class DirtyUnitsPanelComponent {
  @Input({ required: true }) sortByUrgency!: boolean;
  @Input({ required: true }) units!: Unit[];

  @Output() confirmClean = new EventEmitter<ConfirmCleanEvent>();
  @Output() toggleSort = new EventEmitter<void>();

  #selectedUnitId: WritableSignal<number | null> = signal<number | null>(null);

  get selectedUnitId(): number | null {
    return this.#selectedUnitId();
  }

  onConfirmClean(data: CleanFormData): void {
    const id = this.#selectedUnitId();

    if (id === null) {
      return;
    }

    this.confirmClean.emit({ data, id });
    this.#selectedUnitId.set(null);
  }

  onSelectUnit(id: number): void {
    this.#selectedUnitId.set(id);
  }

  onUnselectUnit(): void {
    this.#selectedUnitId.set(null);
  }
}
