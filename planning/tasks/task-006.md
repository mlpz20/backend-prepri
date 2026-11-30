# Tarea task-006 — Migración inicial de MySQL

## Identificador

task-006

## Etapa

2 — Modelos User y Product, migraciones y persistencia

## Descripción

Crear y aplicar la migración inicial de Prisma para generar las tablas `users` y `products` en MySQL, incluyendo claves foráneas, restricciones de unicidad y timestamps.

## Archivos o módulos involucrados

- `prisma/migrations/` (migración generada)
- `prisma/schema.prisma`

## Requisitos relacionados

RNF-003 (persistencia en MySQL)

## Criterio de aceptación verificable

- Se genera al menos un archivo de migración en `prisma/migrations/`.
- Al ejecutar la migración, las tablas `users` y `products` existen en MySQL.
- La tabla `products` tiene clave foránea `userId` que referencia a `users.id`.

## Dependencias

task-004 (modelo User), task-005 (modelo Product).