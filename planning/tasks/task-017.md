# Tarea task-017 — Controlador ProductsController (CRUD)

## Identificador

task-017

## Etapa

5 — CRUD de productos con validación de propiedad por usuario

## Descripción

Implementar `ProductsController` con los endpoints `POST /products`, `GET /products`, `GET /products/:id`, `PATCH /products/:id` y `DELETE /products/:id`, todos protegidos por JWT y validando entrada mediante DTOs.

## Archivos o módulos involucrados

- `src/products/products.controller.ts`

## Requisitos relacionados

RF-005 (CRUD de productos), RF-004 (protección de rutas)

## Criterio de aceptación verificable

- `POST /products` devuelve `201 Created` con el producto creado (asignando `userId` del JWT).
- `GET /products` devuelve `200 OK` con lista de productos del usuario autenticado.
- `GET /products/:id` devuelve `200 OK` si el producto pertenece al usuario, `403 Forbidden` si no, `404 Not Found` si no existe.
- `PATCH /products/:id` devuelve `200 OK` actualizado si pertenece al usuario, `403 Forbidden` si no.
- `DELETE /products/:id` devuelve `204 No Content` si pertenece al usuario, `403 Forbidden` si no.

## Estado

Completado. `ProductsController` con endpoints POST /products, GET /products, GET /products/:id, PATCH /products/:id y DELETE /products/:id, todos protegidos por JwtAuthGuard.

## Dependencias

task-015 (DTOs de productos), task-016 (ProductsService), task-012 (JwtAuthGuard).