# Tarea task-002 — Variables de entorno y configuración de conexión

## Identificador

task-002

## Etapa

1 — Preparación de NestJS, Prisma y conexión MySQL

## Descripción

Definir las variables de entorno requeridas: `DATABASE_URL` (conexión MySQL), `JWT_SECRET` (secreto para firmar tokens), `JWT_EXPIRATION` (1 hora), `CORS_ORIGIN` (origen del frontend autorizado), `PORT`. Crear `.env.example` con estos valores sin secretos reales.

## Archivos o módulos involucrados

- `.env.example`
- `src/config/configuration.ts` (o uso de `@nestjs/config`)

## Requisitos relacionados

RNF-001 (seguridad, secretos en variables de entorno), RNF-003 (persistencia)

## Criterio de aceptación verificable

- Existe archivo `.env.example` con todas las variables documentadas y sin valores secretos reales.
- `JWT_EXPIRATION` está definido como `1h`.
- `CORS_ORIGIN` está definido y permite únicamente el frontend autorizado.

## Dependencias

Ninguna.