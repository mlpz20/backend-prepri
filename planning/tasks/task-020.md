# Tarea task-020 — Pruebas de registro y login

## Identificador

task-020

## Etapa

7 — Pruebas funcionales e integración

## Descripción

Escribir pruebas con Vitest para los endpoints `POST /auth/register` y `POST /auth/login`, verificando registros exitosos, emails duplicados, credenciales correctas e incorrectas.

## Archivos o módulos involucrados

- `src/auth/auth.controller.spec.ts`
- `src/auth/auth.service.spec.ts`

## Requisitos relacionados

RF-001 (registro), RF-002 (login)

## Criterio de aceptación verificable

- Prueba: registro exitoso devuelve `201 Created`.
- Prueba: email duplicado devuelve `409 Conflict`.
- Prueba: login con credenciales correctas devuelve `200 OK` con token.
- Prueba: login con credenciales incorrectas devuelve `401 Unauthorized`.
- Las contraseñas en la base de datos de prueba están hasheadas.

## Estado

Completado. Pruebas de Vitest implementadas en `src/auth/auth.service.spec.ts` y `src/auth/auth.controller.spec.ts`. Verifican registro exitoso, email duplicado, login con credenciales correctas/incorrectas, y contraseñas hasheadas.

## Dependencias

task-010 (AuthController), task-011 (AuthService).