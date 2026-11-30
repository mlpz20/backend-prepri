# Tarea task-023 — Pruebas de manejo de errores y códigos HTTP

## Identificador

task-023

## Etapa

7 — Pruebas funcionales e integración

## Descripción

Escribir pruebas con Vitest para verificar que el backend devuelve los códigos de estado HTTP adecuados en escenarios de error (400, 401, 403, 404, 409, 500) con campo `message` descriptivo.

## Archivos o módulos involucrados

- `src/common/filters/http-exception.filter.spec.ts`
- Pruebas integradas en `src/auth/*.spec.ts` y `src/products/*.spec.ts`

## Requisitos relacionados

RNF-004 (manejo de errores)

## Criterio de aceptación verificable

- Prueba: datos inválidos devuelven `400 Bad Request` con `message`.
- Prueba: recurso no encontrado devuelve `404 Not Found` con `message`.
- Prueba: autenticación fallida devuelve `401 Unauthorized` con `message`.
- Prueba: autorización fallida devuelve `403 Forbidden` con `message`.
- Prueba: email duplicado devuelve `409 Conflict` con `message`.

## Estado

Completado. Pruebas implementadas en `src/common/filters/http-exception.filter.spec.ts` y integradas en los archivos de prueba de auth y productos. Verifican códigos HTTP 400, 401, 403, 404, 409 y 500 con campo `message` descriptivo.

## Dependencias

task-018 (HttpExceptionFilter), task-010, task-011, task-016, task-017.