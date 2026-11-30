# Tarea task-005 — Modelo Product en Prisma

## Identificador

task-005

## Etapa

2 — Modelos User y Product, migraciones y persistencia

## Descripción

Definir el modelo `Product` en `schema.prisma` con: `id` (UUID, primary key), `name` (string), `sku` (string, único globalmente), `description` (string opcional), `price` (decimal mayor a 0), `stock` (entero mayor o igual a 0), `createdAt` (timestamp), `updatedAt` (timestamp), `userId` (UUID, clave foránea a User).

## Archivos o módulos involucrados

- `prisma/schema.prisma`

## Requisitos relacionados

RF-005 (CRUD de productos), RNF-003 (persistencia)

## Criterio de aceptación verificable

- El modelo `Product` tiene `id` de tipo UUID como primary key.
- El campo `sku` tiene restricción de unicidad global (`@unique`).
- El campo `userId` es clave foránea que referencia a `User.id`.
- Existe relación uno a muchos entre `User` y `Product`.

## Dependencias

task-003 (Prisma schema configurado), task-004 (modelo User definido).