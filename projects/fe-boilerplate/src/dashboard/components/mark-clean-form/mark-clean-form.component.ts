import { ChangeDetectionStrategy, Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { CleanFormData } from '../../models/clean-form.model';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
  selector: 'smp-mark-clean-form',
  standalone: true,
  styleUrls: ['./mark-clean-form.component.scss'],
  templateUrl: './mark-clean-form.component.html',
})
export class MarkCleanFormComponent {
  @Output() cancelled = new EventEmitter<void>();
  @Output() submitted = new EventEmitter<CleanFormData>();

  form: FormGroup<{
    cleanedBy: FormControl<string>;
    cleanedDate: FormControl<string>;
    cleanedTime: FormControl<string>;
  }> = new FormGroup({
    cleanedBy: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2)],
    }),
    cleanedDate: new FormControl<string>(this.#todayDate(), {
      nonNullable: true,
      validators: [Validators.required],
    }),
    cleanedTime: new FormControl<string>(this.#currentTime(), {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  get cleanedByErrors(): boolean {
    const control = this.form.controls.cleanedBy;
    return control.invalid && control.touched;
  }

  onSubmit(): void {
    this.form.markAllAsTouched();

    if (this.form.invalid) {
      return;
    }

    const { cleanedBy, cleanedDate, cleanedTime } = this.form.getRawValue();
    const cleanedAt = `${cleanedDate}T${cleanedTime}:00`;

    this.submitted.emit({ cleanedAt, cleanedBy });
  }

  #currentTime(): string {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    return `${hh}:${mm}`;
  }

  #todayDate(): string {
    return new Date().toISOString().split('T')[0];
  }
}
