# Plan de Trabajo — Backend (Sistema de Gestión de Productos)

## Fase / Sprint

Fase 1 — Implementación inicial del backend con autenticación JWT y CRUD de productos.

## Objetivo

Implementar el backend completo según los requisitos RF-001 a RF-006 y RNF-001 a RNF-004, siguiendo la arquitectura documentada en `backend/architecture/`.

## Etapas

| Etapa | Descripción |
|-------|-------------|
| 1 | Preparación de NestJS, Prisma y conexión MySQL |
| 2 | Modelos User y Product, migraciones y persistencia |
| 3 | Registro, login, bcrypt y JWT |
| 4 | Guards, perfil autenticado y protección de rutas |
| 5 | CRUD de productos con validación de propiedad por usuario |
| 6 | Manejo de errores y configuración CORS |
| 7 | Pruebas funcionales e integración |

## Tareas incluidas

| ID | Título | Etapa | Requisito relacionado | Estado | Aprobación |
|----|--------|-------|----------------------|--------|------------|
| task-001 | Estructura de módulos NestJS y configuración base | 1 | RF-001 a RF-006 | Pendiente | No aprobada |
| task-002 | Variables de entorno y configuración de conexión | 1 | RNF-001, RNF-003 | Pendiente | No aprobada |
| task-003 | Configuración de Prisma schema y cliente | 1 | RNF-003 | Pendiente | No aprobada |
| task-004 | Modelo User en Prisma | 2 | RF-001, RF-002, RF-006, RNF-003 | Completado | Aprobada |
| task-005 | Modelo Product en Prisma | 2 | RF-005, RNF-003 | Completado | Aprobada |
| task-006 | Migración inicial de MySQL | 2 | RNF-003 | Completado | Aprobada |
| task-007 | DTOs de autenticación con class-validator | 3 | RF-001, RF-002, RNF-002 | Completado | Aprobada |
| task-008 | Servicio de hash de contraseñas con bcrypt | 3 | RF-001, RNF-001 | Completado | Aprobada |
| task-009 | Servicio de generación y validación de JWT | 3 | RF-002, RF-003, RNF-001 | Completado | Aprobada |
| task-010 | Controlador AuthController (register, login) | 3 | RF-001, RF-002 | Completado | Aprobada |
| task-011 | Servicio AuthService (registro y login) | 3 | RF-001, RF-002 | Completado | Aprobada |
| task-012 | JWT Auth Guard (JwtAuthGuard) | 4 | RF-003, RF-004 | Completado | Aprobada |
| task-013 | Estrategia JWT de NestJS (JwtStrategy) | 4 | RF-003 | Completado | Aprobada |
| task-014 | Endpoint GET /auth/profile | 4 | RF-006 | Completado | Aprobada |
| task-015 | DTOs de productos con class-validator | 5 | RF-005, RNF-002 | Completado | Aprobada |
| task-016 | Servicio ProductsService con verificación de propiedad | 5 | RF-005, RF-004 | Completado | Aprobada |
| task-017 | Controlador ProductsController (CRUD) | 5 | RF-005 | Completado | Aprobada |
| task-018 | Filtro de excepciones global (HttpExceptionFilter) | 6 | RNF-004 | Completado | Aprobada |
| task-019 | Configuración de CORS mediante CORS_ORIGIN | 6 | RNF-001 | Completado | Aprobada |
| task-020 | Pruebas de registro y login | 7 | RF-001, RF-002 | Completado | Aprobada |
| task-021 | Pruebas de CRUD de productos con JWT | 7 | RF-004, RF-005 | Completado | Aprobada |
| task-022 | Pruebas de validación de propiedad de productos | 7 | RF-004, RF-005 | Completado | Aprobada |
| task-023 | Pruebas de manejo de errores y códigos HTTP | 7 | RNF-004 | Completado | Aprobada |

> **Nota:** Las tareas solo pueden implementarse tras aprobación explícita del usuario. Ninguna tarea se implementará únicamente por estar documentada.