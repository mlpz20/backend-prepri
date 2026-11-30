# Tarea task-010 — Controlador AuthController (register, login)

## Identificador

task-010

## Etapa

3 — Registro, login, bcrypt y JWT

## Descripción

Implementar `AuthController` con los endpoints `POST /auth/register` y `POST /auth/login`, validando entrada mediante DTOs y devolviendo respuestas con códigos HTTP adecuados.

## Archivos o módulos involucrados

- `src/auth/auth.controller.ts`

## Requisitos relacionados

RF-001 (registro), RF-002 (login)

## Criterio de aceptación verificable

- `POST /auth/register` devuelve `201 Created` con `{ id, email, createdAt }` al registrar un usuario nuevo.
- `POST /auth/register` devuelve `409 Conflict` si el email ya existe.
- `POST /auth/login` devuelve `200 OK` con `{ access_token }` cuando las credenciales son correctas.
- `POST /auth/login` devuelve `401 Unauthorized` si las credenciales son incorrectas.

## Estado

Completado. `AuthController` con endpoints `POST /auth/register` y `POST /auth/login`, usando DTOs y devolviendo códigos HTTP adecuados.

## Dependencias

task-007 (DTOs de autenticación), task-008 (hash bcrypt), task-009 (JWT), task-011 (AuthService).