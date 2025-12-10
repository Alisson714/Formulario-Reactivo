import { Injectable } from '@angular/core';
import { AbstractControl, AsyncValidatorFn, ValidationErrors } from '@angular/forms';
import { Observable, of, delay, map, switchMap } from 'rxjs';
import { EmployeeService } from './employee.service';

@Injectable({
  providedIn: 'root'
})
export class AsyncValidatorService {
  
  constructor(private employeeService: EmployeeService) {}

  // Validar email único usando el EmployeeService
  emailValidator(): AsyncValidatorFn {
    return (control: AbstractControl): Observable<ValidationErrors | null> => {
      if (!control.value) {
        return of(null);
      }

      // Usar el servicio para verificar si el email existe
      return this.employeeService.emailExists(control.value).pipe(
        map(exists => exists ? { emailTaken: true } : null)
      );
    };
  }

  // Validar DNI único usando el EmployeeService
  dniValidator(): AsyncValidatorFn {
    return (control: AbstractControl): Observable<ValidationErrors | null> => {
      if (!control.value) {
        return of(null);
      }

      // Usar el servicio para verificar si el DNI existe
      return this.employeeService.dniExists(control.value).pipe(
        map(exists => exists ? { dniTaken: true } : null)
      );
    };
  }
}

