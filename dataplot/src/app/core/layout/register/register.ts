import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'register',
  templateUrl: `./register.html`,
})
export class Register {

    private fb = inject(FormBuilder);

    registerForm = this.fb.nonNullable.group({
        fullName: ['', [Validators.required, Validators.minLength(2)]],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(8)]],
        acceptTerms: [false, [Validators.requiredTrue]],
    });

  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }
    console.log('Form Submitted:', this.registerForm.getRawValue());
    // Call your authentication service here
  }

}