import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class CrossFieldValidators {
  
  // Validar que fecha de fin sea posterior a fecha de inicio
  static dateRange(startField: string, endField: string): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const start = control.get(startField)?.value;
      const end = control.get(endField)?.value;
      const endFieldControl = control.get(endField);

      if (!start || !end) {
        // Limpiar error si falta alguno de los campos
        if (endFieldControl?.hasError('dateRange')) {
          const errors = { ...endFieldControl.errors };
          delete errors['dateRange'];
          endFieldControl.setErrors(Object.keys(errors).length > 0 ? errors : null);
        }
        return null;
      }

      const startDate = new Date(start);
      const endDate = new Date(end);

      if (endDate <= startDate) {
        const currentErrors = endFieldControl?.errors || {};
        endFieldControl?.setErrors({ ...currentErrors, dateRange: true });
        return { dateRange: true };
      }

      // Limpiar error si la validación pasa
      if (endFieldControl?.hasError('dateRange')) {
        const errors = { ...endFieldControl.errors };
        delete errors['dateRange'];
        endFieldControl.setErrors(Object.keys(errors).length > 0 ? errors : null);
      }

      return null;
    };
  }

  // Validar que al menos un campo tenga valor
  static atLeastOne(fields: string[]): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const hasValue = fields.some(field => {
        const value = control.get(field)?.value;
        return value && value.toString().trim() !== '';
      });

      return hasValue ? null : { atLeastOne: true };
    };
  }

  // Validar fecha de ingreso no sea futura
  static noFutureDate(field: string): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const date = control.get(field)?.value;
      const fieldControl = control.get(field);
      
      if (!date) {
        // Limpiar error si no hay fecha
        if (fieldControl?.hasError('futureDate')) {
          const errors = { ...fieldControl.errors };
          delete errors['futureDate'];
          fieldControl.setErrors(Object.keys(errors).length > 0 ? errors : null);
        }
        return null;
      }

      const selectedDate = new Date(date);
      const today = new Date();
      today.setHours(23, 59, 59, 999);

      if (selectedDate > today) {
        const currentErrors = fieldControl?.errors || {};
        fieldControl?.setErrors({ ...currentErrors, futureDate: true });
        return { futureDate: true };
      }

      // Limpiar error si la validación pasa
      if (fieldControl?.hasError('futureDate')) {
        const errors = { ...fieldControl.errors };
        delete errors['futureDate'];
        fieldControl.setErrors(Object.keys(errors).length > 0 ? errors : null);
      }

      return null;
    };
  }
}

