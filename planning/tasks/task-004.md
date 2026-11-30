# Tarea task-004 — Modelo User en Prisma

## Identificador

task-004

## Etapa

2 — Modelos User y Product, migraciones y persistencia

## Descripción

Definir el modelo `User` en `schema.prisma` con: `id` (UUID, primary key), `email` (string, único), `passwordHash` (string), `createdAt` (timestamp), `updatedAt` (timestamp).

## Archivos o módulos involucrados

- `prisma/schema.prisma`

## Requisitos relacionados

RF-001 (registro), RF-002 (login), RF-006 (perfil), RNF-003 (persistencia)

## Criterio de aceptación verificable

- El modelo `User` tiene `id` de tipo UUID como primary key.
- El campo `email` tiene restricción de unicidad (`@unique`).
- El campo `passwordHash` almacena el hash, nunca el texto plano.

## Dependencias

task-003 (Prisma schema configurado).