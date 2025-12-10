import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class CustomValidators {
  
  // Validar DNI/Cédula (8-10 dígitos)
  static dniValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      
      const dni = control.value.toString();
      const isValid = /^[0-9]{8,10}$/.test(dni);
      
      return isValid ? null : { invalidDni: true };
    };
  }

  // Validar edad mínima basada en fecha de nacimiento
  static minAge(minAge: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;

      const birthDate = new Date(control.value);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();

      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }

      return age >= minAge ? null : { minAge: { required: minAge, actual: age } };
    };
  }

  // Validar salario mínimo según país
  static minSalary(minAmount: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      
      return control.value >= minAmount 
        ? null 
        : { minSalary: { required: minAmount, actual: control.value } };
    };
  }

  // Validar código postal
  static postalCode(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      
      const isValid = /^[0-9]{4,6}$/.test(control.value);
      return isValid ? null : { invalidPostalCode: true };
    };
  }
}


