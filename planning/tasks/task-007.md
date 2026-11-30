# Tarea task-007 — DTOs de autenticación con class-validator

## Identificador

task-007

## Etapa

3 — Registro, login, bcrypt y JWT

## Descripción

Crear los DTOs de entrada para autenticación: `RegisterDto` (email, password) y `LoginDto` (email, password), con decoradores de validación de class-validator (email, minLength, etc.).

## Archivos o módulos involucrados

- `src/auth/dto/register.dto.ts`
- `src/auth/dto/login.dto.ts`

## Requisitos relacionados

RF-001 (registro), RF-002 (login), RNF-002 (validaciones)

## Criterio de aceptación verificable

- `RegisterDto` valida que `email` tenga formato de correo y `password` tenga mínimo 8 caracteres.
- `LoginDto` valida que `email` y `password` sean obligatorios.
- Datos inválidos devuelven `400 Bad Request` cuando se usan en los controladores.

## Estado

Completado. DTOs `RegisterDto` y `LoginDto` creados con validaciones class-validator.

## Dependencias

task-004 (modelo User con email único).