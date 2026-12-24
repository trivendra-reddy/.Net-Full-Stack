import {
  AbstractControl,
  ValidationErrors,
  ValidatorFn
} from '@angular/forms';

export class CustomValidators {

  // Check whether the candidate is at least 18 years old
  static minimumAge(minAge: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {

      const age = Number(control.value);

      if (!control.value) {
        return null;
      }

      return age >= minAge
        ? null
        : { minimumAge: true };
    };
  }

  // Check whether password and confirm password match
  static passwordMatch(
    control: AbstractControl
  ): ValidationErrors | null {

    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;

    if (!password || !confirmPassword) {
      return null;
    }

    return password === confirmPassword
      ? null
      : { passwordMismatch: true };
  }

  // Prevent a field containing only spaces
  static noWhitespace(
    control: AbstractControl
  ): ValidationErrors | null {

    const value = String(control.value ?? '');

    return value.trim().length > 0
      ? null
      : { whitespace: true };
  }
}