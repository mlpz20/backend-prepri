# Tarea task-015 — DTOs de productos con class-validator

## Identificador

task-015

## Etapa

5 — CRUD de productos con validación de propiedad por usuario

## Descripción

Crear los DTOs de productos: `CreateProductDto` (name, sku, description?, price, stock), `UpdateProductDto` (campos opcionales) y `ProductResponseDto` (id, name, sku, description, price, stock, createdAt, updatedAt), con decoradores de validación de class-validator.

## Archivos o módulos involucrados

- `src/products/dto/create-product.dto.ts`
- `src/products/dto/update-product.dto.ts`
- `src/products/dto/product-response.dto.ts`

## Requisitos relacionados

RF-005 (CRUD de productos), RNF-002 (validaciones)

## Criterio de aceptación verificable

- `CreateProductDto` valida que `name` sea obligatorio, `sku` sea obligatorio y único, `price` sea mayor a 0, `stock` sea entero >= 0.
- `UpdateProductDto` permite actualizar campos de forma opcional.
- Datos inválidos devuelven `400 Bad Request`.

## Estado

Completado. DTOs `CreateProductDto`, `UpdateProductDto` y `ProductResponseDto` creados con validaciones class-validator (name obligatorio, sku obligatorio y único, price > 0, stock >= 0).

## Dependencias

task-005 (modelo Product definido).