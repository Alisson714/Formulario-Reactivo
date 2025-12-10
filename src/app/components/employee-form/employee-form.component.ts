import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Subject, debounceTime, distinctUntilChanged, takeUntil } from 'rxjs';

import { CustomValidators } from '../../validators/custom-validators';
import { CrossFieldValidators } from '../../validators/cross-field-validators';
import { AsyncValidatorService } from '../../services/async-validator.service';
import { EmployeeService } from '../../services/employee.service';
import { FieldErrorComponent } from '../field-error/field-error.component';
import { Employee } from '../../models/employee.model';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FieldErrorComponent],
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.css']
})
export class EmployeeFormComponent implements OnInit, OnDestroy {
  employeeForm!: FormGroup;
  submitted = false;
  loading = false;
  success = false;
  errorMessage = '';
  private destroy$ = new Subject<void>();

  // Opciones para selects
  generos = ['Masculino', 'Femenino', 'Otro', 'Prefiero no decir'];
  estadosCiviles = ['Soltero/a', 'Casado/a', 'Divorciado/a', 'Viudo/a'];
  tiposContrato = ['Tiempo Completo', 'Medio Tiempo', 'Temporal', 'Freelance'];
  departamentos = ['Recursos Humanos', 'IT', 'Ventas', 'Marketing', 'Finanzas', 'Operaciones'];
  nivelesHabilidad = ['Básico', 'Intermedio', 'Avanzado', 'Experto'];

  constructor(
    private fb: FormBuilder,
    private asyncValidator: AsyncValidatorService,
    private employeeService: EmployeeService
  ) {
    this.createForm();
  }

  ngOnInit() {
    this.setupFormListeners();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  createForm() {
    this.employeeForm = this.fb.group({
      // Datos Personales
      datosPersonales: this.fb.group({
        nombre: ['', [Validators.required, Validators.minLength(2)]],
        apellido: ['', [Validators.required, Validators.minLength(2)]],
        fechaNacimiento: ['', [Validators.required, CustomValidators.minAge(18)]],
        dni: ['', 
          [Validators.required, CustomValidators.dniValidator()],
          [this.asyncValidator.dniValidator()]
        ],
        genero: ['', Validators.required],
        estadoCivil: ['', Validators.required]
      }),

      // Contacto
      contacto: this.fb.group({
        email: ['',
          [Validators.required, Validators.email],
          [this.asyncValidator.emailValidator()]
        ],
        telefono: ['', [Validators.required, Validators.pattern(/^[0-9]{9,10}$/)]],
        celular: ['', Validators.pattern(/^[0-9]{9,10}$/)]
      }, { 
        validators: CrossFieldValidators.atLeastOne(['telefono', 'celular']) 
      }),

      // Dirección
      direccion: this.fb.group({
        calle: ['', Validators.required],
        numero: ['', Validators.required],
        ciudad: ['', Validators.required],
        provincia: ['', Validators.required],
        codigoPostal: ['', [Validators.required, CustomValidators.postalCode()]]
      }),

      // Datos Laborales
      datosLaborales: this.fb.group({
        tipoContrato: ['', Validators.required],
        cargo: ['', [Validators.required, Validators.minLength(3)]],
        departamento: ['', Validators.required],
        fechaIngreso: ['', Validators.required],
        salario: ['', [Validators.required, Validators.min(0), CustomValidators.minSalary(500)]],
        horasSemanales: [''],
        proyectoAsignado: ['']
      }, {
        validators: CrossFieldValidators.noFutureDate('fechaIngreso')
      }),

      // Experiencias (FormArray)
      experiencias: this.fb.array([]),

      // Habilidades (FormArray)
      habilidades: this.fb.array([this.createHabilidad()]),

      // Documentos
      documentos: this.fb.group({
        curriculum: [false, Validators.requiredTrue],
        certificadoEstudios: [false],
        certificadoSalud: [false, Validators.requiredTrue]
      }),

      // Términos
      aceptaTerminos: [false, Validators.requiredTrue]
    });
  }

  setupFormListeners() {
    // Listener para tipo de contrato
    this.employeeForm.get('datosLaborales.tipoContrato')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(tipo => {
        this.updateContratoValidations(tipo);
      });

    // Listener para calcular salario anual
    this.employeeForm.get('datosLaborales.salario')?.valueChanges
      .pipe(
        debounceTime(500),
        distinctUntilChanged(),
        takeUntil(this.destroy$)
      )
      .subscribe(salario => {
        if (salario) {
          console.log('Salario anual estimado:', salario * 12);
        }
      });

    // Listener global del formulario
    this.employeeForm.statusChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(status => {
        console.log('Estado del formulario:', status);
      });
  }

  updateContratoValidations(tipoContrato: string) {
    const horasControl = this.employeeForm.get('datosLaborales.horasSemanales');
    const proyectoControl = this.employeeForm.get('datosLaborales.proyectoAsignado');

    // Limpiar validaciones previas
    horasControl?.clearValidators();
    proyectoControl?.clearValidators();

    // Aplicar validaciones según tipo de contrato
    if (tipoContrato === 'Medio Tiempo') {
      horasControl?.setValidators([Validators.required, Validators.min(10), Validators.max(30)]);
    } else if (tipoContrato === 'Temporal') {
      proyectoControl?.setValidators([Validators.required, Validators.minLength(5)]);
    }

    horasControl?.updateValueAndValidity();
    proyectoControl?.updateValueAndValidity();
  }

  // FormArray Experiencias
  get experiencias(): FormArray {
    return this.employeeForm.get('experiencias') as FormArray;
  }

  createExperiencia(): FormGroup {
    const exp = this.fb.group({
      empresa: ['', Validators.required],
      cargo: ['', Validators.required],
      fechaInicio: ['', Validators.required],
      fechaFin: [''],
      descripcion: ['', Validators.maxLength(500)],
      actualmenteTrabajoAqui: [false]
    }, {
      validators: CrossFieldValidators.dateRange('fechaInicio', 'fechaFin')
    });

    // Listener para "actualmente trabajo aquí"
    exp.get('actualmenteTrabajoAqui')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(value => {
        const fechaFinControl = exp.get('fechaFin');
        if (value) {
          fechaFinControl?.clearValidators();
          fechaFinControl?.setValue('');
          fechaFinControl?.disable();
        } else {
          fechaFinControl?.enable();
        }
        fechaFinControl?.updateValueAndValidity();
      });

    return exp;
  }

  addExperiencia() {
    this.experiencias.push(this.createExperiencia());
  }

  removeExperiencia(index: number) {
    this.experiencias.removeAt(index);
  }

  // FormArray Habilidades
  get habilidades(): FormArray {
    return this.employeeForm.get('habilidades') as FormArray;
  }

  createHabilidad(): FormGroup {
    return this.fb.group({
      nombre: ['', Validators.required],
      nivel: ['', Validators.required]
    });
  }

  addHabilidad() {
    this.habilidades.push(this.createHabilidad());
  }

  removeHabilidad(index: number) {
    if (this.habilidades.length > 1) {
      this.habilidades.removeAt(index);
    }
  }

  // Helpers
  showContratoField(field: string): boolean {
    const tipo = this.employeeForm.get('datosLaborales.tipoContrato')?.value;
    if (field === 'horasSemanales') return tipo === 'Medio Tiempo';
    if (field === 'proyectoAsignado') return tipo === 'Temporal';
    return false;
  }

  // Submit
  onSubmit() {
    this.submitted = true;
    this.success = false;
    this.errorMessage = '';
    
    if (this.employeeForm.valid) {
      this.loading = true;
      
      // Preparar los datos del formulario para el servicio
      const formValue = this.employeeForm.value;
      
      // Limpiar campos opcionales vacíos
      const employeeData: Employee = {
        datosPersonales: formValue.datosPersonales,
        contacto: {
          email: formValue.contacto.email,
          telefono: formValue.contacto.telefono,
          celular: formValue.contacto.celular || undefined
        },
        direccion: formValue.direccion,
        datosLaborales: {
          tipoContrato: formValue.datosLaborales.tipoContrato,
          cargo: formValue.datosLaborales.cargo,
          departamento: formValue.datosLaborales.departamento,
          fechaIngreso: formValue.datosLaborales.fechaIngreso,
          salario: Number(formValue.datosLaborales.salario),
          horasSemanales: formValue.datosLaborales.horasSemanales 
            ? Number(formValue.datosLaborales.horasSemanales) 
            : undefined,
          proyectoAsignado: formValue.datosLaborales.proyectoAsignado || undefined
        },
        experiencias: formValue.experiencias || [],
        habilidades: formValue.habilidades || [],
        documentos: formValue.documentos,
        aceptaTerminos: formValue.aceptaTerminos
      };

      // Usar el servicio para crear el empleado
      this.employeeService.createEmployee(employeeData)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (employee) => {
            console.log('✅ Empleado registrado exitosamente!', employee);
            this.loading = false;
            this.success = true;
            this.errorMessage = '';
            
            // Mostrar mensaje de éxito
            setTimeout(() => {
              this.resetForm();
              // Scroll al inicio del formulario
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }, 2000);
          },
          error: (error) => {
            console.error('❌ Error al registrar empleado:', error);
            this.loading = false;
            this.success = false;
            this.errorMessage = 'Error al registrar el empleado. Por favor, intenta nuevamente.';
            
            // Scroll al mensaje de error
            setTimeout(() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }, 100);
          }
        });
    } else {
      console.log('❌ Formulario inválido');
      this.markFormGroupTouched(this.employeeForm);
      
      // Scroll al primer error
      this.scrollToFirstError();
    }
  }

  resetForm() {
    this.submitted = false;
    this.loading = false;
    this.success = false;
    this.errorMessage = '';
    this.employeeForm.reset();
    
    // Resetear FormArrays
    while (this.experiencias.length > 0) {
      this.experiencias.removeAt(0);
    }
    while (this.habilidades.length > 1) {
      this.habilidades.removeAt(1);
    }
    
    // Agregar una habilidad inicial
    if (this.habilidades.length === 0) {
      this.habilidades.push(this.createHabilidad());
    }
  }

  private markFormGroupTouched(formGroup: FormGroup | FormArray) {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();

      if (control instanceof FormGroup || control instanceof FormArray) {
        this.markFormGroupTouched(control);
      }
    });
  }

  private scrollToFirstError() {
    setTimeout(() => {
      const firstError = document.querySelector('.error-message');
      firstError?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  }

  // Progress calculation
  get formProgress(): number {
    const total = this.countControls(this.employeeForm);
    const valid = this.countValidControls(this.employeeForm);
    return total > 0 ? Math.round((valid / total) * 100) : 0;
  }

  private countControls(formGroup: FormGroup | FormArray): number {
    let count = 0;
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      if (control instanceof FormGroup || control instanceof FormArray) {
        count += this.countControls(control);
      } else {
        count++;
      }
    });
    return count;
  }

  private countValidControls(formGroup: FormGroup | FormArray): number {
    let count = 0;
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      if (control instanceof FormGroup || control instanceof FormArray) {
        count += this.countValidControls(control);
      } else if (control?.valid) {
        count++;
      }
    });
    return count;
  }
}

