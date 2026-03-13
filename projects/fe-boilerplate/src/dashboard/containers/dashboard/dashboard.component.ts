import { ChangeDetectionStrategy, Component, inject, Signal, signal, WritableSignal } from '@angular/core';

import { Unit } from '../../../app/app/models/unit.model';
import { CleanUnitsPanelComponent } from '../../components/clean-units-panel/clean-units-panel.component';
import { ConfirmCleanEvent, DirtyUnitsPanelComponent } from '../../components/dirty-units-panel/dirty-units-panel.component';
import { UnitsStateService } from '../../services/units-state.service';

type ActiveTab = 'clean' | 'dirty';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CleanUnitsPanelComponent, DirtyUnitsPanelComponent],
  selector: 'smp-dashboard',
  standalone: true,
  styleUrls: ['./dashboard.component.scss'],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  #unitsStateService = inject(UnitsStateService);

  activeTab: WritableSignal<ActiveTab> = signal<ActiveTab>('dirty');
  cleanUnits: Signal<Unit[]> = this.#unitsStateService.cleanUnits;
  dirtyUnits: Signal<Unit[]> = this.#unitsStateService.dirtyUnits;
  hasError: Signal<boolean> = this.#unitsStateService.hasError;
  isLoading: Signal<boolean> = this.#unitsStateService.isLoading;
  sortByUrgency: Signal<boolean> = this.#unitsStateService.sortByUrgency;

  onConfirmClean(event: ConfirmCleanEvent): void {
    this.#unitsStateService.markClean(event.id, event.data);
  }

  onMarkDirty(id: number): void {
    this.#unitsStateService.markDirty(id);
  }

  onSearch(event: Event): void {
    this.#unitsStateService.searchQuery.set((event.target as HTMLInputElement).value);
  }

  onToggleSort(): void {
    this.#unitsStateService.sortByUrgency.update((v) => !v);
  }

  setTab(tab: ActiveTab): void {
    this.activeTab.set(tab);
  }
}
