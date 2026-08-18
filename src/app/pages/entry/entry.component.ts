import { ChangeDetectionStrategy, Component, DestroyRef, EventEmitter, Output, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AbstractControl, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService, EntryPayload } from '../../core/services/api.service';
import { RATION_ACTION_OPTIONS, SERVICE_OPTIONS, SelectOption } from '../../core/constants/service-options';

@Component({
  selector: 'app-entry',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './entry.component.html',
  styleUrl: './entry.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EntryComponent {
  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly router = inject(Router);
  private readonly apiService = inject(ApiService);
  private readonly destroyRef = inject(DestroyRef);
  @Output() readonly exitRequested = new EventEmitter<void>();

  readonly serviceOptions = signal<readonly SelectOption[]>(SERVICE_OPTIONS);
  readonly rationActionOptions = RATION_ACTION_OPTIONS;
  readonly saved = signal(false);
  readonly saving = signal(false);
  readonly submitError = signal('');
  readonly form = this.formBuilder.group({
    name: this.formBuilder.control('', [Validators.required, Validators.minLength(2), Validators.maxLength(100), Validators.pattern(/^[A-Za-z][A-Za-z .'-]*$/)]),
    contactNumber: this.formBuilder.control('', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]),
    apartmentName: this.formBuilder.control('', [Validators.required, Validators.maxLength(150)]),
    service: this.formBuilder.control('', Validators.required), rationAction: this.formBuilder.control(''),
    epicNumber: this.formBuilder.control('', [Validators.pattern(/^[A-Za-z]{3}\d{7}$/), Validators.maxLength(10)]), aadharNumber: this.formBuilder.control('', Validators.pattern(/^\d{12}$/)),
    status: this.formBuilder.control('Pending', Validators.required)
  });

  constructor() {
    this.form.controls.service.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.updateRationActionValidation());
    this.apiService.getServiceOptions().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: options => { if (options?.length) this.serviceOptions.set(options); }
    });
  }

  exit(): void { this.exitRequested.emit(); this.router.navigateByUrl('/'); }
  isRationCardSelected(): boolean { return this.form.controls.service.value === 'ration-card'; }
  isInvalid(control: AbstractControl): boolean {
    return control.invalid && (control.dirty || control.touched);
  }

  validationMessage(control: AbstractControl, field: string): string {
    if (control.hasError('required')) return field + ' is required.';
    if (control.hasError('pattern') && field === 'Contact number') return 'Enter a valid 10-digit mobile number.';
    if (control.hasError('pattern') && field === 'Aadhaar number') return 'Only 12 digits are allowed.';
    if (control.hasError('pattern') && field === 'EPIC number') return 'Use the format ABC1234567.';
    if (control.hasError('pattern') && field === 'Name') return 'Name can contain letters, spaces, apostrophes, dots, or hyphens only.';
    if (control.hasError('minlength')) return field + ' must be at least 2 characters.';
    if (control.hasError('maxlength')) return field + ' is too long.';
    return 'Enter a valid ' + field.toLowerCase() + '.';
  }
  onNameInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const value = input.value.replace(/[^A-Za-z .'-]/g, '');
    this.form.controls.name.setValue(value, { emitEvent: false });
  }

  onDigitsInput(control: 'contactNumber' | 'aadharNumber', event: Event): void {
    const input = event.target as HTMLInputElement;
    const value = input.value.replace(/\D/g, '');
    this.form.controls[control].setValue(value, { emitEvent: false });
  }

  onEpicInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const value = input.value.replace(/[^A-Za-z0-9]/g, '').toUpperCase().slice(0, 10);
    this.form.controls.epicNumber.setValue(value, { emitEvent: false });
  }
  save(): void {
    this.updateRationActionValidation();
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.saving.set(true); this.submitError.set('');
    const payload: EntryPayload = this.form.getRawValue();
    this.apiService.createEntry(payload).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => { this.saving.set(false); this.saved.set(true); this.resetForm(); },
      error: () => { this.saving.set(false); this.submitError.set('Could not save the entry. Please try again.'); }
    });
  }

  resetSavedMessage(): void { this.saved.set(false); }

  private updateRationActionValidation(): void {
    const control = this.form.controls.rationAction;
    if (this.isRationCardSelected()) control.setValidators(Validators.required);
    else { control.clearValidators(); control.setValue(''); }
    control.updateValueAndValidity({ emitEvent: false });
  }

  private resetForm(): void {
    const name = this.form.controls.name.value;
    this.form.reset({ name, contactNumber: '', apartmentName: '', service: '', rationAction: '', epicNumber: '', aadharNumber: '', status: 'Pending' });
  }
}
