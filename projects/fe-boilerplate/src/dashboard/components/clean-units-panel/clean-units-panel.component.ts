import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

import { Unit } from '../../../app/app/models/unit.model';
import { UnitCardComponent } from '../unit-card/unit-card.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [UnitCardComponent],
  selector: 'smp-clean-units-panel',
  standalone: true,
  styleUrls: ['./clean-units-panel.component.scss'],
  templateUrl: './clean-units-panel.component.html',
})
export class CleanUnitsPanelComponent {
  @Input({ required: true }) units!: Unit[];

  @Output() markDirty = new EventEmitter<number>();
}
