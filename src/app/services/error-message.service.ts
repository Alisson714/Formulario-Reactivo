import { Injectable } from '@angular/core';
import { ValidationErrors } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class ErrorMessageService {
  
  private messages: { [key: string]: (error: any) => string } = {
    required: () => 'Este campo es requerido',
    email: () => 'Email inválido',
    minlength: (e) => `Mínimo ${e.requiredLength} caracteres`,
    maxlength: (e) => `Máximo ${e.requiredLength} caracteres`,
    min: (e) => `Valor mínimo: ${e.min}`,
    max: (e) => `Valor máximo: ${e.max}`,
    pattern: () => 'Formato inválido',
    minAge: (e) => `Edad mínima: ${e.required} años (tienes ${e.actual})`,
    minSalary: (e) => `Salario mínimo: $${e.required}`,
    invalidDni: () => 'DNI debe tener entre 8 y 10 dígitos',
    invalidPostalCode: () => 'Código postal inválido',
    emailTaken: () => 'Este email ya está registrado',
    dniTaken: () => 'Este DNI ya está registrado',
    dateRange: () => 'La fecha final debe ser posterior a la inicial',
    futureDate: () => 'No se permiten fechas futuras',
    atLeastOne: () => 'Debes proporcionar al menos un método de contacto'
  };

  getErrorMessage(errors: ValidationErrors | null): string {
    if (!errors) return '';

    const firstKey = Object.keys(errors)[0];
    const error = errors[firstKey];
    const msgFunc = this.messages[firstKey];

    return msgFunc ? msgFunc(error) : 'Error de validación';
  }
}




