# Tarea task-009 — Servicio de generación y validación de JWT

## Identificador

task-009

## Etapa

3 — Registro, login, bcrypt y JWT

## Descripción

Implementar un servicio que genere tokens JWT firmados con `JWT_SECRET` desde variable de entorno, con expiración de 1 hora (`JWT_EXPIRATION=1h`), y que valide tokens entrantes extrayendo el `sub` (id de usuario, UUID).

## Archivos o módulos involucrados

- `src/auth/services/jwt.service.ts` o `src/auth/jwt.service.ts`

## Requisitos relacionados

RF-002 (login devuelve JWT), RF-003 (autenticación JWT), RNF-001 (secreto en variable de entorno)

## Criterio de aceptación verificable

- El token se firma con `JWT_SECRET` desde variable de entorno, no hardcodeado.
- `JWT_EXPIRATION` está configurado como `1h`.
- El token incluye el `sub` con el UUID del usuario.
- Un token inválido o expirado se rechaza al validar.

## Estado

Completado. Servicio `JwtAuthService` implementado con `@nestjs/jwt`, firma con `JWT_SECRET` desde variable de entorno, expiración 1h (`JWT_EXPIRATION`).

## Dependencias

task-004 (modelo User con id UUID), task-002 (variables de entorno definidas).