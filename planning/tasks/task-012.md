# Tarea task-012 — JWT Auth Guard (JwtAuthGuard)

## Identificador

task-012

## Etapa

4 — Guards, perfil autenticado y protección de rutas

## Descripción

Implementar un Guard de NestJS que valide el JWT en el encabezado `Authorization: Bearer <token>` y permita el acceso solo si el token es válido y no expirado.

## Archivos o módulos involucrados

- `src/auth/guards/jwt-auth.guard.ts`

## Requisitos relacionados

RF-003 (autenticación JWT), RF-004 (protección de rutas privadas)

## Criterio de aceptación verificable

- Rutas protegidas con `@UseGuards(JwtAuthGuard)` rechazan peticiones sin token con `401 Unauthorized`.
- Rutas protegidas rechazan tokens inválidos o expirados con `401 Unauthorized`.
- El Guard extrae el `sub` (UUID de usuario) del token para uso posterior.

## Estado

Completado. `JwtAuthGuard` implementado extendiendo `AuthGuard('jwt')` de `@nestjs/passport`, rechaza peticiones sin token o con token inválido con `401 Unauthorized`, y extrae el `sub` del usuario.

## Dependencias

task-009 (servicio JWT).