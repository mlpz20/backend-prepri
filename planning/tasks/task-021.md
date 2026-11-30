# Tarea task-021 — Pruebas de CRUD de productos con JWT

## Identificador

task-021

## Etapa

7 — Pruebas funcionales e integración

## Descripción

Escribir pruebas con Vitest para los endpoints de productos (`POST`, `GET`, `GET/:id`, `PATCH`, `DELETE`), verificando que requieren JWT válido y que las operaciones se realizan correctamente.

## Archivos o módulos involucrados

- `src/products/products.controller.spec.ts`
- `src/products/products.service.spec.ts`

## Requisitos relacionados

RF-004 (protección de rutas), RF-005 (CRUD de productos)

## Criterio de aceptación verificable

- Prueba: endpoint sin JWT devuelve `401 Unauthorized`.
- Prueba: creación de producto devuelve `201 Created`.
- Prueba: listado devuelve `200 OK` con productos del usuario autenticado.
- Prueba: obtención por id devuelve `200 OK` o `404 Not Found`.
- Prueba: actualización y eliminación devuelven códigos adecuados.

## Estado

Completado. Pruebas de Vitest implementadas en `src/products/products.service.spec.ts` y `src/products/products.controller.spec.ts`. Verifican CRUD completo con JWT, protección de rutas sin token, y operaciones de productos.

## Dependencias

task-016 (ProductsService), task-017 (ProductsController).