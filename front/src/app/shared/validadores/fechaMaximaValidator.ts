import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function fechaMaximaValidator(fechaMaxima: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;

    const fechaIngresada = new Date(control.value);
    const fechaLimite = new Date(fechaMaxima);

    return fechaIngresada > fechaLimite
      ? { fechaMaxima: true }
      : null;
  };
}