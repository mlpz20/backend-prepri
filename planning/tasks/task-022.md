# Tarea task-022 — Pruebas de validación de propiedad de productos

## Identificador

task-022

## Etapa

7 — Pruebas funcionales e integración

## Descripción

Escribir pruebas con Vitest para verificar que un usuario autenticado no puede consultar, actualizar ni eliminar productos de otro usuario, recibiendo `403 Forbidden`.

## Archivos o módulos involucrados

- `src/products/products.controller.spec.ts`
- `src/products/products.service.spec.ts`

## Requisitos relacionados

RF-004 (protección de rutas), RF-005 (CRUD de productos)

## Criterio de aceptación verificable

- Prueba: usuario A intenta obtener producto de usuario B → `403 Forbidden`.
- Prueba: usuario A intenta actualizar producto de usuario B → `403 Forbidden`.
- Prueba: usuario A intenta eliminar producto de usuario B → `403 Forbidden`.
- Prueba: usuario A puede gestionar únicamente sus propios productos.

## Estado

Completado. Pruebas incluidas en `src/products/products.service.spec.ts` y `src/products/products.controller.spec.ts`. Verifican que un usuario no puede acceder, actualizar ni eliminar productos de otro usuario (403 Forbidden).

## Dependencias

task-016 (ProductsService con verificación de propiedad), task-017 (ProductsController).