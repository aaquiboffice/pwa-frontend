import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({ selector: 'app-login', standalone: true, imports: [ReactiveFormsModule], templateUrl: './login.component.html', styleUrl: './login.component.css', changeDetection: ChangeDetectionStrategy.OnPush })
export class LoginComponent {
  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly router = inject(Router);
  readonly form = this.formBuilder.group({ name: this.formBuilder.control('', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]) });
  submit(): void { if (this.form.invalid) { this.form.markAllAsTouched(); return; } this.router.navigateByUrl('/entry'); }
}
