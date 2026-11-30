# Tarea task-014 — Endpoint GET /auth/profile

## Identificador

task-014

## Etapa

4 — Guards, perfil autenticado y protección de rutas

## Descripción

Implementar el endpoint `GET /auth/profile` protegido por JWT que devuelva los datos del usuario autenticado (`id`, `email`, `createdAt`) sin exponer el hash de contraseña.

## Archivos o módulos involucrados

- `src/auth/auth.controller.ts` (agregar endpoint)
- `src/auth/auth.service.ts` (método para obtener perfil)

## Requisitos relacionados

RF-006 (perfil de usuario autenticado), RF-003 (JWT)

## Criterio de aceptación verificable

- `GET /auth/profile` con JWT válido devuelve `200 OK` con `{ id, email, createdAt }`.
- `GET /auth/profile` sin JWT devuelve `401 Unauthorized`.
- La respuesta no incluye el hash de contraseña.

## Estado

Completado. Endpoint `GET /auth/profile` protegido con `JwtAuthGuard`, devuelve `{ id, email, createdAt }` del usuario autenticado sin exponer el hash de contraseña.

## Dependencias

task-004 (modelo User), task-012 (JwtAuthGuard), task-013 (JwtStrategy).