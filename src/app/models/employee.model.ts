export interface Employee {
  id?: string;
  datosPersonales: {
    nombre: string;
    apellido: string;
    fechaNacimiento: string;
    dni: string;
    genero: string;
    estadoCivil: string;
  };
  contacto: {
    email: string;
    telefono: string;
    celular?: string;
  };
  direccion: {
    calle: string;
    numero: string;
    ciudad: string;
    provincia: string;
    codigoPostal: string;
  };
  datosLaborales: {
    tipoContrato: string;
    cargo: string;
    departamento: string;
    fechaIngreso: string;
    salario: number;
    horasSemanales?: number; // Solo para part-time
    proyectoAsignado?: string; // Solo para temporal
  };
  experiencias: {
    empresa: string;
    cargo: string;
    fechaInicio: string;
    fechaFin?: string;
    descripcion: string;
    actualmenteTrabajoAqui: boolean;
  }[];
  habilidades: {
    nombre: string;
    nivel: string;
  }[];
  documentos: {
    curriculum: boolean;
    certificadoEstudios: boolean;
    certificadoSalud: boolean;
  };
  aceptaTerminos: boolean;
}




