import { computed, DestroyRef, inject, Injectable, Signal, signal, WritableSignal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { Unit } from '../../app/app/models/unit.model';
import { UnitService } from '../../app/app/services/unit.service';
import { Priority } from '../enums/priority.enum';
import { CleanFormData } from '../models/clean-form.model';

const PRIORITY_ORDER: Record<Priority, number> = {
  [Priority.High]: 0,
  [Priority.Medium]: 1,
  [Priority.Low]: 2,
};

@Injectable({ providedIn: 'root' })
export class UnitsStateService {
  #destroyRef = inject(DestroyRef);
  #unitService = inject(UnitService);
  #units: WritableSignal<Unit[]> = signal<Unit[]>([]);

  cleanUnits: Signal<Unit[]> = computed<Unit[]>(() => {
    const query = this.searchQuery().toLowerCase().trim();
    const units = this.#units().filter((u) => u.isClean);

    if (!query) {
      return units;
    }

    return units.filter((u) => u.name.toLowerCase().includes(query));
  });

  dirtyUnits: Signal<Unit[]> = computed<Unit[]>(() => {
    const query = this.searchQuery().toLowerCase().trim();
    let units = this.#units().filter((u) => !u.isClean);

    if (query) {
      units = units.filter((u) => u.name.toLowerCase().includes(query));
    }

    if (this.sortByUrgency()) {
      units = [...units].sort(
        (a, b) => PRIORITY_ORDER[a.priority as Priority] - PRIORITY_ORDER[b.priority as Priority],
      );
    }

    return units;
  });

  hasError: WritableSignal<boolean> = signal<boolean>(false);
  isLoading: WritableSignal<boolean> = signal<boolean>(false);
  searchQuery: WritableSignal<string> = signal<string>('');
  sortByUrgency: WritableSignal<boolean> = signal<boolean>(false);

  constructor() {
    this.#loadUnits();
  }

  markClean(id: number, data: CleanFormData): void {
    const unit = this.#units().find((u) => u.id === id);

    if (!unit) {
      return;
    }

    const updated: Unit = { ...unit, cleanedAt: data.cleanedAt, cleanedBy: data.cleanedBy, isClean: true };

    this.#unitService
      .updateUnit(id, updated)
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (updatedUnit) => {
          this.#units.update((units) => units.map((u) => (u.id === id ? updatedUnit : u)));
        },
      });
  }

  markDirty(id: number): void {
    const unit = this.#units().find((u) => u.id === id);

    if (!unit) {
      return;
    }

    const updated: Unit = { ...unit, cleanedAt: null, cleanedBy: null, isClean: false };

    this.#unitService
      .updateUnit(id, updated)
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (updatedUnit) => {
          this.#units.update((units) => units.map((u) => (u.id === id ? updatedUnit : u)));
        },
      });
  }

  #loadUnits(): void {
    this.isLoading.set(true);
    this.hasError.set(false);

    this.#unitService
      .getUnits()
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        error: () => {
          this.hasError.set(true);
          this.isLoading.set(false);
        },
        next: (units) => {
          this.#units.set(units);
          this.isLoading.set(false);
        },
      });
  }
}
