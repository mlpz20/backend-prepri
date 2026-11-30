# Tarea task-008 — Servicio de hash de contraseñas con bcrypt

## Identificador

task-008

## Etapa

3 — Registro, login, bcrypt y JWT

## Descripción

Implementar un servicio de utilidad que hashee contraseñas con bcrypt (con sal) antes de persistir, y que compare una contraseña en texto plano contra un hash almacenado.

## Archivos o módulos involucrados

- `src/auth/utils/bcrypt.util.ts` o `src/common/utils/bcrypt.util.ts`

## Requisitos relacionados

RF-001 (registro, contraseña hasheada), RNF-001 (seguridad, no texto plano)

## Criterio de aceptación verificable

- La función `hash(password)` devuelve un hash de bcrypt (no texto plano).
- La función `compare(plain, hash)` devuelve `true` si coinciden y `false` si no.
- Las contraseñas nunca se almacenan ni se comparan en texto plano.

## Estado

Completado. Utilitarios `hash()` y `compare()` implementados con bcrypt (10 salt rounds).

## Dependencias

task-004 (modelo User con campo passwordHash).