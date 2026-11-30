# Tarea task-016 — Servicio ProductsService con verificación de propiedad

## Identificador

task-016

## Etapa

5 — CRUD de productos con validación de propiedad por usuario

## Descripción

Implementar `ProductsService` con métodos para crear, listar, obtener, actualizar y eliminar productos. Cada operación debe verificar que el `userId` del producto coincida con el `sub` del usuario autenticado (extraído del JWT).

## Archivos o módulos involucrados

- `src/products/products.service.ts`

## Requisitos relacionados

RF-005 (CRUD de productos), RF-004 (protección de rutas), RNF-003 (persistencia)

## Criterio de aceptación verificable

- `create(dto, userId)` asigna automáticamente el `userId` del usuario autenticado.
- `findAll(userId)` devuelve únicamente productos del usuario autenticado.
- `findOne(id, userId)` devuelve `403 Forbidden` si el producto no pertenece al usuario.
- `update(id, dto, userId)` devuelve `403 Forbidden` si el producto no pertenece al usuario.
- `delete(id, userId)` devuelve `403 Forbidden` si el producto no pertenece al usuario.

## Estado

Completado. `ProductsService` implementado con create, findAll, findOne, update y delete. Cada operación verifica que el userId del producto coincida con el userId del usuario autenticado. Retorna 403 Forbidden si no pertenece al usuario.

## Dependencias

task-005 (modelo Product), task-012 (JwtAuthGuard), task-013 (JwtStrategy).