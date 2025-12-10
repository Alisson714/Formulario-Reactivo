import { Component, Input } from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ErrorMessageService } from '../../services/error-message.service';

@Component({
  selector: 'app-field-error',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="shouldShow()" class="error-message">
      <span class="error-icon">⚠️</span>
      {{ errorMessage }}
    </div>
    <div *ngIf="isPending()" class="pending-message">
      <span class="spinner">🔄</span>
      Verificando...
    </div>
  `,
  styles: [`
    .error-message {
      color: #f44336;
      font-size: 0.875rem;
      margin-top: 0.25rem;
      display: flex;
      align-items: center;
      gap: 0.25rem;
      animation: slideIn 0.3s ease;
    }
    
    .pending-message {
      color: #2196F3;
      font-size: 0.875rem;
      margin-top: 0.25rem;
      display: flex;
      align-items: center;
      gap: 0.25rem;
    }
    
    .error-icon {
      font-size: 1rem;
    }
    
    .spinner {
      animation: spin 1s linear infinite;
      display: inline-block;
    }
    
    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateY(-10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
  `]
})
export class FieldErrorComponent {
  @Input() control: AbstractControl | null = null;
  @Input() submitted = false;

  constructor(private errorService: ErrorMessageService) {}

  get errorMessage(): string {
    return this.control ? this.errorService.getErrorMessage(this.control.errors) : '';
  }

  shouldShow(): boolean {
    if (!this.control) return false;
    return this.control.invalid && (this.control.touched || this.submitted) && !this.control.pending;
  }

  isPending(): boolean {
    return this.control?.pending || false;
  }
}


