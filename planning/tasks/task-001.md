# Tarea task-001 — Estructura de módulos NestJS y configuración base

## Identificador

task-001

## Etapa

1 — Preparación de NestJS, Prisma y conexión MySQL

## Descripción

Crear la estructura base de módulos de NestJS: `AppModule` como módulo raíz, `PrismaModule` como módulo compartido para acceso a datos, y registrar los módulos de dominio (`AuthModule`, `UsersModule`, `ProductsModule`) aunque inicialmente estén vacíos.

## Archivos o módulos involucrados

- `src/app.module.ts`
- `src/prisma/prisma.module.ts`
- `src/auth/auth.module.ts`
- `src/users/users.module.ts`
- `src/products/products.module.ts`

## Requisitos relacionados

RF-001 a RF-006

## Criterio de aceptación verificable

- `npm run build` compila sin errores.
- `AppModule` importa `PrismaModule`, `AuthModule`, `UsersModule`, `ProductsModule`.
- `PrismaModule` exporta el cliente de Prisma para uso compartido.

## Dependencias

Ninguna.