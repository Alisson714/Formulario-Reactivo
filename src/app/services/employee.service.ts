import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Employee } from '../models/employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  
  // Simulación de almacenamiento en memoria (en producción sería una API REST)
  private employees: Employee[] = [];
  private nextId = 1;

  constructor() {
    // Datos de ejemplo para testing
    this.employees = [
      {
        id: '1',
        datosPersonales: {
          nombre: 'Juan',
          apellido: 'Pérez',
          fechaNacimiento: '1990-01-15',
          dni: '12345678',
          genero: 'Masculino',
          estadoCivil: 'Casado/a'
        },
        contacto: {
          email: 'juan.perez@example.com',
          telefono: '1234567890',
          celular: '0987654321'
        },
        direccion: {
          calle: 'Calle Principal',
          numero: '123',
          ciudad: 'Buenos Aires',
          provincia: 'Buenos Aires',
          codigoPostal: '1000'
        },
        datosLaborales: {
          tipoContrato: 'Tiempo Completo',
          cargo: 'Desarrollador',
          departamento: 'IT',
          fechaIngreso: '2020-01-01',
          salario: 5000
        },
        experiencias: [],
        habilidades: [
          {
            nombre: 'JavaScript',
            nivel: 'Avanzado'
          }
        ],
        documentos: {
          curriculum: true,
          certificadoEstudios: true,
          certificadoSalud: true
        },
        aceptaTerminos: true
      }
    ];
    this.nextId = 2;
  }

  /**
   * Obtener todos los empleados
   */
  getEmployees(): Observable<Employee[]> {
    // Simular latencia de red
    return of(this.employees).pipe(delay(500));
  }

  /**
   * Obtener un empleado por ID
   */
  getEmployeeById(id: string): Observable<Employee | undefined> {
    const employee = this.employees.find(emp => emp.id === id);
    return of(employee).pipe(delay(300));
  }

  /**
   * Crear un nuevo empleado
   */
  createEmployee(employee: Employee): Observable<Employee> {
    const newEmployee: Employee = {
      ...employee,
      id: this.nextId.toString()
    };
    
    this.nextId++;
    this.employees.push(newEmployee);
    
    // Simular latencia de red
    return of(newEmployee).pipe(delay(800));
  }

  /**
   * Actualizar un empleado existente
   */
  updateEmployee(id: string, employee: Employee): Observable<Employee> {
    const index = this.employees.findIndex(emp => emp.id === id);
    
    if (index === -1) {
      throw new Error(`Empleado con ID ${id} no encontrado`);
    }
    
    const updatedEmployee: Employee = {
      ...employee,
      id: id
    };
    
    this.employees[index] = updatedEmployee;
    
    // Simular latencia de red
    return of(updatedEmployee).pipe(delay(600));
  }

  /**
   * Eliminar un empleado
   */
  deleteEmployee(id: string): Observable<boolean> {
    const index = this.employees.findIndex(emp => emp.id === id);
    
    if (index === -1) {
      return of(false).pipe(delay(300));
    }
    
    this.employees.splice(index, 1);
    
    // Simular latencia de red
    return of(true).pipe(delay(500));
  }

  /**
   * Verificar si un email ya está registrado
   */
  emailExists(email: string): Observable<boolean> {
    const exists = this.employees.some(
      emp => emp.contacto.email.toLowerCase() === email.toLowerCase()
    );
    return of(exists).pipe(delay(500));
  }

  /**
   * Verificar si un DNI ya está registrado
   */
  dniExists(dni: string): Observable<boolean> {
    const exists = this.employees.some(
      emp => emp.datosPersonales.dni === dni
    );
    return of(exists).pipe(delay(500));
  }

  /**
   * Obtener estadísticas de empleados
   */
  getStatistics(): Observable<{
    total: number;
    porDepartamento: { [key: string]: number };
    porTipoContrato: { [key: string]: number };
  }> {
    const stats = {
      total: this.employees.length,
      porDepartamento: {} as { [key: string]: number },
      porTipoContrato: {} as { [key: string]: number }
    };

    this.employees.forEach(emp => {
      // Estadísticas por departamento
      const dept = emp.datosLaborales.departamento;
      stats.porDepartamento[dept] = (stats.porDepartamento[dept] || 0) + 1;

      // Estadísticas por tipo de contrato
      const tipo = emp.datosLaborales.tipoContrato;
      stats.porTipoContrato[tipo] = (stats.porTipoContrato[tipo] || 0) + 1;
    });

    return of(stats).pipe(delay(300));
  }
}


