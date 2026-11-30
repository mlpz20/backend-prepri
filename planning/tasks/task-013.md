# Tarea task-013 — Estrategia JWT de NestJS (JwtStrategy)

## Identificador

task-013

## Etapa

4 — Guards, perfil autenticado y protección de rutas

## Descripción

Configurar `JwtStrategy` de `@nestjs/passport` para validar el JWT y extraer el payload (incluyendo `sub` con el UUID del usuario) en cada petición autenticada.

## Archivos o módulos involucrados

- `src/auth/strategies/jwt.strategy.ts`

## Requisitos relacionados

RF-003 (autenticación JWT)

## Criterio de aceptación verificable

- `JwtStrategy` valida el token usando `JWT_SECRET` desde variable de entorno.
- El payload validado incluye `sub` (UUID del usuario).
- Tokens expirados son rechazados por la estrategia.

## Estado

Completado. `JwtStrategy` implementada extendiendo `PassportStrategy(Strategy)` de `@nestjs/passport`, valida tokens con `JWT_SECRET` desde variable de entorno, extrae `sub` (UUID de usuario), rechaza tokens expirados.

## Dependencias

task-009 (servicio JWT), task-002 (variables de entorno).