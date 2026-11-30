# Diseño Técnico — Backend

## Visión general

El backend del Sistema de Gestión de Productos está construido con NestJS 12 y TypeScript 6, siguiendo una arquitectura modular por dominio. Cada módulo encapsula su propia lógica de negocio, controladores, DTOs y acceso a datos. La persistencia se gestiona mediante Prisma ORM sobre MySQL.

## Módulos definidos

- **AuthModule:** Registro de usuarios, inicio de sesión, emisión de JWT y obtención del perfil del usuario autenticado.
- **UsersModule:** Consulta y gestión de usuarios registrados.
- **ProductsModule:** Operaciones CRUD de productos, cada producto vinculado al usuario que lo registra.
- **PrismaModule:** Conexión a MySQL y cliente de Prisma compartido por los demás módulos.

## Modelos de datos

**User**
- `id`: UUID (identificador único, primary key)
- `email`: string, único
- `passwordHash`: string (hasheado con bcrypt)
- `createdAt`: timestamp
- `updatedAt`: timestamp

**Product**
- `id`: UUID (identificador único, primary key)
- `name`: string
- `sku`: string, único globalmente
- `description`: string, opcional
- `price`: decimal mayor a 0
- `stock`: entero mayor o igual a 0
- `createdAt`: timestamp
- `updatedAt`: timestamp
- `userId`: UUID, clave foránea que referencia a User (propietario)

## Capas de separación de responsabilidades

- **Controladores:** Recepción de peticiones HTTP, validación de entrada mediante DTOs y devolución de respuestas. No contienen lógica de negocio.
- **Servicios:** Lógica de negocio pura. Orquestan el acceso a datos y aplican reglas de dominio. **Verifican la propiedad del producto** (`userId` del producto coincide con el `sub` del JWT) antes de consultar, modificar o eliminar cualquier producto.
- **DTOs:** Objetos de transferencia de datos con decoradores de validación (class-validator). Definen contratos de entrada y salida.
- **Prisma (acceso a datos):** Modelo de datos y consultas a MySQL. No expuesto directamente fuera de los servicios.
- **Guards:** Protección de rutas mediante validación de JWT.
- **Exceptions filters:** Manejo centralizado de errores. Capturan excepciones no controladas y devuelven respuestas HTTP consistentes con código de estado y campo `message` descriptivo (400, 401, 403, 404, 409, 500).

## Flujo de petición

1. El cliente envía una petición HTTP a un endpoint.
2. El controlador recibe la petición y valida el DTO de entrada.
3. Si la ruta está protegida, el Guard valida el JWT antes de llegar al controlador.
4. El controlador delega al servicio correspondiente.
5. El servicio ejecuta la lógica de negocio, verifica propiedad cuando corresponde, y accede a datos mediante Prisma.
6. El servicio devuelve el resultado al controlador.
7. El controlador responde con el código de estado HTTP y cuerpo adecuados.

## Seguridad aplicada

- Contraseñas hasheadas con bcrypt antes de persistir.
- JWT firmado con secreto desde variable de entorno (`JWT_SECRET`).
- `JWT_EXPIRATION` definido con duración de 1 hora.
- Guard de autenticación en rutas privadas.
- CORS configurado mediante variable de entorno `CORS_ORIGIN`, permitiendo únicamente el origen del frontend autorizado.
- Validación de entrada con class-validator en todos los DTOs.
- Secretos y credenciales en variables de entorno, nunca en el código fuente.
- Los servicios verifican que el `userId` del producto coincida con el usuario autenticado antes de cualquier operación de lectura, actualización o eliminación.

> **Nota:** Este diseño es una especificación técnica. Ninguna parte se implementará sin aprobación explícita del usuario.