# Tarea task-003 — Configuración de Prisma schema y cliente

## Identificador

task-003

## Etapa

1 — Preparación de NestJS, Prisma y conexión MySQL

## Descripción

Configurar el archivo `schema.prisma` con el datasource de MySQL, el generador de cliente de Prisma y la conexión a `DATABASE_URL`. Configurar `PrismaService` que extienda `PrismaClient` e implemente `OnModuleInit` para conectar automáticamente.

## Archivos o módulos involucrados

- `prisma/schema.prisma`
- `src/prisma/prisma.service.ts`
- `src/prisma/prisma.module.ts`

## Requisitos relacionados

RNF-003 (persistencia en MySQL)

## Criterio de aceptación verificable

- `schema.prisma` define `datasource db` con proveedor `mysql` y URL desde variable de entorno.
- `PrismaService` se conecta al iniciar el módulo (`onModuleInit`).
- `PrismaModule` exporta `PrismaService`.

## Dependencias

task-002 (variables de entorno definidas).