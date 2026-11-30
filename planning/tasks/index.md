# Tareas — Backend

Lista de tareas descompuestas para el backend, organizadas por etapa.

| ID | Título | Etapa | Requisito | Estado | Aprobación | Dependencias |
|----|--------|-------|-----------|--------|------------|--------------|
| task-001 | Estructura de módulos NestJS y configuración base | 1 | RF-001 a RF-006 | Pendiente | No aprobada | — |
| task-002 | Variables de entorno y configuración de conexión | 1 | RNF-001, RNF-003 | Pendiente | No aprobada | — |
| task-003 | Configuración de Prisma schema y cliente | 1 | RNF-003 | Pendiente | No aprobada | task-002 |
| task-004 | Modelo User en Prisma | 2 | RF-001, RF-002, RF-006, RNF-003 | Completado | Aprobada | task-003 |
| task-005 | Modelo Product en Prisma | 2 | RF-005, RNF-003 | Completado | Aprobada | task-003 |
| task-006 | Migración inicial de MySQL | 2 | RNF-003 | Completado | Aprobada | task-004, task-005 |
| task-007 | DTOs de autenticación con class-validator | 3 | RF-001, RF-002, RNF-002 | Completado | Aprobada | task-004 |
| task-008 | Servicio de hash de contraseñas con bcrypt | 3 | RF-001, RNF-001 | Completado | Aprobada | task-004 |
| task-009 | Servicio de generación y validación de JWT | 3 | RF-002, RF-003, RNF-001 | Completado | Aprobada | task-004 |
| task-010 | Controlador AuthController (register, login) | 3 | RF-001, RF-002 | Completado | Aprobada | task-007, task-008, task-009, task-011 |
| task-011 | Servicio AuthService (registro y login) | 3 | RF-001, RF-002 | Completado | Aprobada | task-004, task-007, task-008, task-009 |
| task-012 | JWT Auth Guard (JwtAuthGuard) | 4 | RF-003, RF-004 | Completado | Aprobada | task-009 |
| task-013 | Estrategia JWT de NestJS (JwtStrategy) | 4 | RF-003 | Completado | Aprobada | task-009 |
| task-014 | Endpoint GET /auth/profile | 4 | RF-006 | Completado | Aprobada | task-004, task-012, task-013 |
| task-015 | DTOs de productos con class-validator | 5 | RF-005, RNF-002 | Completado | Aprobada | task-005 |
| task-016 | Servicio ProductsService con verificación de propiedad | 5 | RF-005, RF-004 | Completado | Aprobada | task-005, task-012, task-013 |
| task-017 | Controlador ProductsController (CRUD) | 5 | RF-005 | Completado | Aprobada | task-015, task-016 |
| task-018 | Filtro de excepciones global (HttpExceptionFilter) | 6 | RNF-004 | Completado | Aprobada | task-001 |
| task-019 | Configuración de CORS mediante CORS_ORIGIN | 6 | RNF-001 | Completado | Aprobada | task-002 |
| task-020 | Pruebas de registro y login | 7 | RF-001, RF-002 | Completado | Aprobada | task-010, task-011 |
| task-021 | Pruebas de CRUD de productos con JWT | 7 | RF-004, RF-005 | Completado | Aprobada | task-016, task-017 |
| task-022 | Pruebas de validación de propiedad de productos | 7 | RF-004, RF-005 | Completado | Aprobada | task-016, task-017 |
| task-023 | Pruebas de manejo de errores y códigos HTTP | 7 | RNF-004 | Completado | Aprobada | task-018 |

> **Nota:** Las tareas solo pueden implementarse tras aprobación explícita del usuario. Ninguna tarea se implementará únicamente por estar documentada.