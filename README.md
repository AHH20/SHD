# Sistema de Gestión

Este proyecto es una aplicación Angular que implementa el patrón MVC para gestionar tanto Órdenes de Producción como Salas de Reunión y sus reservas.

## Características

### Módulo de Control de Producción
- Gestión de órdenes de producción con validaciones de capacidad y mantenimiento.
- Estados: pendiente, en proceso, finalizada.
- Eficiencia y porcentaje de uso.

### Módulo de Salas de Reunión
- Gestión de salas con atributos como nombre, capacidad, ubicación y disponibilidad.
- Sistema de reservas con validaciones de horario y conflictos.
- Creación de nuevas salas y reservas.

## Reglas de Negocio

### Producción
- No iniciar si excede capacidad o máquina en mantenimiento.
- Eficiencia baja si cantidad > 400.

### Salas de Reunión
- Capacidad > 0, disponible=false si en mantenimiento.
- Reservas: hora inicio < fin, 08:00-18:00, sala disponible, sin conflictos.

## Navegación
- Menú superior para alternar entre módulos.
- Rutas: `/produccion` y `/salas`.

## Development server

To start a local development server, run:

```bash
ng serve
```

Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
