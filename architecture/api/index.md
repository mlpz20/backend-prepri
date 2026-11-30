# Especificaciones de API REST — Backend

## Autenticación

| Endpoint | Método | Autenticación | Requisito | Estado |
|----------|--------|---------------|-----------|--------|
| `/auth/register` | POST | No (público) | RF-001 | Documentado |
| `/auth/login` | POST | No (público) | RF-002 | Documentado |
| `/auth/profile` | GET | Sí (JWT) | RF-003 | Documentado |

## Productos

| Endpoint | Método | Autenticación | Requisito | Estado |
|----------|--------|---------------|-----------|--------|
| `/products` | POST | Sí (JWT) | RF-005 | Documentado |
| `/products` | GET | Sí (JWT) | RF-005 | Documentado |
| `/products/:id` | GET | Sí (JWT) | RF-005 | Documentado |
| `/products/:id` | PATCH | Sí (JWT) | RF-005 | Documentado |
| `/products/:id` | DELETE | Sí (JWT) | RF-005 | Documentado |

## Detalle de endpoints

### POST /auth/register

- **Descripción:** Registra un nuevo usuario.
- **Cuerpo:** `{ email: string, password: string }`
- **Respuesta exitosa:** `201 Created` → `{ id, email, createdAt }`
- **Errores:** `400` (datos inválidos), `409` (email ya registrado)

### POST /auth/login

- **Descripción:** Autentica un usuario y devuelve un token JWT.
- **Cuerpo:** `{ email: string, password: string }`
- **Respuesta exitosa:** `200 OK` → `{ access_token: string }`
- **Errores:** `400` (datos inválidos), `401` (credenciales incorrectas)

### GET /auth/profile

- **Descripción:** Obtiene el perfil del usuario autenticado.
- **Encabezado:** `Authorization: Bearer <jwt>`
- **Respuesta exitosa:** `200 OK` → `{ id, email, createdAt }`
- **Errores:** `401` (no autorizado), `404` (usuario no encontrado)

### POST /products

- **Descripción:** Crea un nuevo producto asociado al usuario autenticado. El `userId` se asigna automáticamente desde el JWT.
- **Encabezado:** `Authorization: Bearer <jwt>`
- **Cuerpo:** `{ name, sku, description?, price, stock }`
- **Respuesta exitosa:** `201 Created` → objeto Producto
- **Errores:** `400` (datos inválidos), `401` (no autorizado), `409` (sku duplicado)

### GET /products

- **Descripción:** Lista únicamente los productos del usuario autenticado (filtrado por `userId`).
- **Encabezado:** `Authorization: Bearer <jwt>`
- **Respuesta exitosa:** `200 OK` → `[]Producto`
- **Errores:** `401` (no autorizado)

### GET /products/:id

- **Descripción:** Obtiene un producto por ID si pertenece al usuario autenticado.
- **Encabezado:** `Authorization: Bearer <jwt>`
- **Parámetro:** `id` (UUID)
- **Respuesta exitosa:** `200 OK` → objeto Producto
- **Errores:** `401` (no autorizado), `403` (prohibido: producto no pertenece al usuario), `404` (no encontrado)

### PATCH /products/:id

- **Descripción:** Actualiza un producto existente si pertenece al usuario autenticado.
- **Encabezado:** `Authorization: Bearer <jwt>`
- **Parámetro:** `id` (UUID)
- **Cuerpo:** Campos opcionales de Producto a actualizar
- **Respuesta exitosa:** `200 OK` → objeto Producto actualizado
- **Errores:** `400` (datos inválidos), `401` (no autorizado), `403` (prohibido: producto no pertenece al usuario), `404` (no encontrado)

### DELETE /products/:id

- **Descripción:** Elimina un producto si pertenece al usuario autenticado.
- **Encabezado:** `Authorization: Bearer <jwt>`
- **Parámetro:** `id` (UUID)
- **Respuesta exitosa:** `204 No Content`
- **Errores:** `401` (no autorizado), `403` (prohibido: producto no pertenece al usuario), `404` (no encontrado)

> **Nota:** Estas especificaciones documentan la API diseñada. Ningún endpoint se implementará sin aprobación explícita del usuario.