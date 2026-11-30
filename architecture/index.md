# Arquitectura — Backend

Documentación de diseño técnico y decisiones de arquitectura del backend (NestJS 12, TypeScript 6, Express, RxJS, Vitest).

## Estructura

- `design.md` — Diseño técnico general (modularidad, capas, dependencias, módulos).
- `adrs/` — Architectural Decision Records (ADR-001 a ADR-004).
- `api/` — Especificaciones de endpoints REST.

## Principios aplicados

- Arquitectura modular por dominio.
- Separación de responsabilidades (controladores, servicios, DTOs, entidades).
- Principios SOLID.
- Tipado estricto de TypeScript.
- No introducir dependencias innecesarias.

## Módulos definidos

- `AuthModule` — Registro, login y autenticación JWT.
- `UsersModule` — Gestión y consulta de usuarios.
- `ProductsModule` — CRUD de productos.
- `PrismaModule` — Conexión y acceso a MySQL mediante Prisma ORM.

## Decisiones arquitectónicas (ADR)

| ID | Título | Estado |
|----|--------|--------|
| ADR-001 | Uso de Prisma ORM con MySQL para persistencia de datos | Propuesta |
| ADR-002 | Arquitectura modular de NestJS por dominio | Propuesta |
| ADR-003 | Autenticación basada en JWT con Guards de NestJS | Propuesta |
| ADR-004 | Relación entre usuarios y productos (uno a muchos) | Propuesta |

Documentos listos para revisión. Ninguna parte se implementará sin aprobación explícita del usuario.