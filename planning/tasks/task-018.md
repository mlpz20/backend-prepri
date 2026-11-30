# Tarea task-018 — Filtro de excepciones global (HttpExceptionFilter)

## Identificador

task-018

## Etapa

6 — Manejo de errores y configuración CORS

## Descripción

Implementar un filtro de excepciones global que capture errores no controlados y devuelva respuestas HTTP consistentes con código de estado adecuado y campo `message` descriptivo (400, 401, 403, 404, 409, 500).

## Archivos o módulos involucrados

- `src/common/filters/http-exception.filter.ts`
- `src/app.module.ts` (registrar filtro global)

## Requisitos relacionados

RNF-004 (manejo de errores)

## Criterio de aceptación verificable

- Errores de validación devuelven `400 Bad Request` con `message`.
- Recursos no encontrados devuelven `404 Not Found` con `message`.
- Errores de autenticación devuelven `401 Unauthorized` con `message`.
- Errores de autorización devuelven `403 Forbidden` con `message`.
- Errores internos del servidor devuelven `500 Internal Server Error` con `message`.

## Estado

Completado. Filtro de excepciones global implementado en `src/common/filters/http-exception.filter.ts` y registrado en `AppModule` mediante `APP_FILTER`. Maneja 400, 401, 403, 404, 409 y 500 con formato uniforme `{ statusCode, message }`.

## Dependencias

task-001 (estructura base de NestJS).