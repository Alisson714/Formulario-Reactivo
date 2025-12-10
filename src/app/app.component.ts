import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeFormComponent } from './components/employee-form/employee-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, EmployeeFormComponent],
  template: `
    <app-employee-form></app-employee-form>
  `,
  styles: []
})
export class AppComponent {
  title = 'employee-registration-system';
}




