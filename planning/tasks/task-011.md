# Tarea task-011 — Servicio AuthService (registro y login)

## Identificador

task-011

## Etapa

3 — Registro, login, bcrypt y JWT

## Descripción

Implementar `AuthService` con la lógica de registro (validar email único, hashear contraseña, guardar usuario) y login (verificar credenciales, generar JWT).

## Archivos o módulos involucrados

- `src/auth/auth.service.ts`

## Requisitos relacionados

RF-001 (registro), RF-002 (login)

## Criterio de aceptación verificable

- `register(email, password)` rechaza si el email ya existe.
- `register(email, password)` hashea la contraseña antes de guardar.
- `login(email, password)` verifica el hash y devuelve un JWT válido.
- `login(email, password)` rechaza credenciales incorrectas.

## Estado

Completado. `AuthService` con lógica de registro (email único, hash bcrypt) y login (verificación de credenciales, generación JWT).

## Dependencias

task-004 (modelo User), task-007 (DTOs), task-008 (hash bcrypt), task-009 (JWT).