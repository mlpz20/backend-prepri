# Tarea task-019 — Configuración de CORS mediante CORS_ORIGIN

## Identificador

task-019

## Etapa

6 — Manejo de errores y configuración CORS

## Descripción

Configurar CORS en la aplicación NestJS usando la variable de entorno `CORS_ORIGIN`, permitiendo únicamente el origen del frontend autorizado (no `*` en producción).

## Archivos o módulos involucrados

- `src/main.ts` (configuración de CORS en `NestFactory.create`)
- `.env.example` (variable CORS_ORIGIN documentada)

## Requisitos relacionados

RNF-001 (seguridad, CORS restrictivo)

## Criterio de aceptación verificable

- `CORS_ORIGIN` se lee desde variable de entorno.
- Solo el origen configurado en `CORS_ORIGIN` puede realizar peticiones al backend.
- CORS no está configurado con `*` en producción.

## Estado

Completado. CORS configurado en `src/main.ts` usando variable de entorno `CORS_ORIGIN`. Permite métodos GET, POST, PATCH, DELETE y encabezados Content-Type y Authorization. No permite origen `*` indiscriminadamente.

## Dependencias

task-002 (variables de entorno definidas).