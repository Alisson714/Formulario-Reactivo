# 🏢 Sistema de Registro de Empleados

Un sistema completo de registro de empleados que implementa **TODAS** las características de formularios reactivos de Angular.

## 🎯 Características Implementadas

✅ Formularios reactivos con FormBuilder  
✅ Validaciones síncronas y asíncronas  
✅ Validación cruzada entre campos  
✅ FormArray para experiencias laborales dinámicas  
✅ Validaciones condicionales según tipo de contrato  
✅ Grupos anidados (datos personales, dirección, etc.)  
✅ Manejo centralizado de errores  
✅ Estados del formulario (touched, dirty, valid, pending)  
✅ Suscripción a valueChanges con RxJS  

## 🚀 Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm start

# Abrir en el navegador
# http://localhost:4200
```

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── components/
│   │   ├── employee-form/
│   │   │   ├── employee-form.component.ts
│   │   │   ├── employee-form.component.html
│   │   │   └── employee-form.component.css
│   │   └── field-error/
│   │       └── field-error.component.ts
│   ├── services/
│   │   ├── async-validator.service.ts
│   │   └── error-message.service.ts
│   ├── validators/
│   │   ├── custom-validators.ts
│   │   └── cross-field-validators.ts
│   └── models/
│       └── employee.model.ts
```

## 📝 Validaciones Implementadas

### Validaciones Síncronas
- DNI/Cédula (8-10 dígitos)
- Edad mínima (18 años)
- Salario mínimo
- Código postal
- Formato de email
- Patrones de teléfono

### Validaciones Asíncronas
- Email único (simulado con delay)
- DNI único (simulado con delay)

### Validaciones Cruzadas
- Fecha de fin posterior a fecha de inicio
- Al menos un método de contacto
- Fecha de ingreso no futura

### Validaciones Condicionales
- Horas semanales (solo para Medio Tiempo)
- Proyecto asignado (solo para Temporal)

## 🎨 Componentes

### EmployeeFormComponent
Componente principal que maneja todo el formulario reactivo con FormBuilder.

### FieldErrorComponent
Componente reutilizable para mostrar mensajes de error de validación.

## 🔧 Servicios

### AsyncValidatorService
Servicio que proporciona validadores asíncronos para email y DNI.

### ErrorMessageService
Servicio centralizado para obtener mensajes de error amigables.

## 📚 Tecnologías Utilizadas

- Angular 17+
- TypeScript
- RxJS
- Formularios Reactivos
- Standalone Components




