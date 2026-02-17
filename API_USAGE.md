# Guía de Uso de la API

## Instalación y Configuración

### 1. Instalar dependencias
```bash
npm install
```

### 2. Configurar variables de entorno
Copia el archivo `.env.example` a `.env` y configura tus credenciales:
```bash
cp .env.example .env
```

### 3. Iniciar la aplicación
```bash
# Modo desarrollo
npm run start:dev

# Modo producción
npm run build
npm run start:prod
```

## Ejemplos de Uso

### Registro de Usuario

**Request:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "usuario@ejemplo.com",
    "password": "password123",
    "name": "Juan Pérez"
  }'
```

**Response:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "65f8a9b7c1234567890abcde",
    "email": "usuario@ejemplo.com",
    "name": "Juan Pérez",
    "roles": ["user"]
  }
}
```

### Iniciar Sesión

**Request:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "usuario@ejemplo.com",
    "password": "password123"
  }'
```

**Response:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "65f8a9b7c1234567890abcde",
    "email": "usuario@ejemplo.com",
    "name": "Juan Pérez",
    "roles": ["user"]
  }
}
```

### Obtener Perfil del Usuario (Autenticado)

**Request:**
```bash
curl -X GET http://localhost:3000/api/users/profile \
  -H "Authorization: Bearer TU_TOKEN_JWT"
```

**Response:**
```json
{
  "_id": "65f8a9b7c1234567890abcde",
  "email": "usuario@ejemplo.com",
  "name": "Juan Pérez",
  "isActive": true,
  "roles": ["user"],
  "createdAt": "2026-02-10T10:30:00.000Z",
  "updatedAt": "2026-02-10T10:30:00.000Z"
}
```

### Listar Todos los Usuarios (Autenticado)

**Request:**
```bash
curl -X GET http://localhost:3000/api/users \
  -H "Authorization: Bearer TU_TOKEN_JWT"
```

**Response:**
```json
[
  {
    "_id": "65f8a9b7c1234567890abcde",
    "email": "usuario1@ejemplo.com",
    "name": "Usuario Uno",
    "isActive": true,
    "roles": ["user"]
  },
  {
    "_id": "65f8a9b7c1234567890abcdf",
    "email": "usuario2@ejemplo.com",
    "name": "Usuario Dos",
    "isActive": true,
    "roles": ["user"]
  }
]
```

### Actualizar Usuario (Autenticado)

**Request:**
```bash
curl -X PATCH http://localhost:3000/api/users/65f8a9b7c1234567890abcde \
  -H "Authorization: Bearer TU_TOKEN_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Juan Carlos Pérez"
  }'
```

**Response:**
```json
{
  "_id": "65f8a9b7c1234567890abcde",
  "email": "usuario@ejemplo.com",
  "name": "Juan Carlos Pérez",
  "isActive": true,
  "roles": ["user"],
  "updatedAt": "2026-02-10T11:00:00.000Z"
}
```

### Eliminar Usuario (Autenticado)

**Request:**
```bash
curl -X DELETE http://localhost:3000/api/users/65f8a9b7c1234567890abcde \
  -H "Authorization: Bearer TU_TOKEN_JWT"
```

**Response:**
```
204 No Content
```

## Manejo de Errores

### Email ya registrado
```json
{
  "statusCode": 409,
  "message": "El email ya está registrado",
  "error": "Conflict"
}
```

### Credenciales inválidas
```json
{
  "statusCode": 401,
  "message": "Credenciales inválidas",
  "error": "Unauthorized"
}
```

### Token JWT inválido o expirado
```json
{
  "statusCode": 401,
  "message": "Unauthorized"
}
```

### Validación de datos fallida
```json
{
  "statusCode": 400,
  "message": [
    "email must be an email",
    "password must be longer than or equal to 6 characters"
  ],
  "error": "Bad Request"
}
```

## Testing con Postman

1. Importa el archivo `postman_collection.json` en Postman
2. La colección incluye todos los endpoints configurados
3. Después de hacer login, el token se guarda automáticamente en la variable de entorno `access_token`
4. Los endpoints protegidos usan automáticamente el token guardado

## Estructura de la Base de Datos

### Colección: users

```javascript
{
  _id: ObjectId,
  email: String (unique),
  password: String (encrypted with bcrypt),
  name: String,
  isActive: Boolean (default: true),
  roles: [String] (default: ['user']),
  createdAt: Date,
  updatedAt: Date
}
```

## Seguridad

- ✅ Contraseñas encriptadas con bcrypt (salt rounds: 10)
- ✅ Tokens JWT con expiración configurable
- ✅ Guards para protección de rutas
- ✅ Validación de datos con class-validator
- ✅ CORS habilitado
- ✅ Sanitización de respuestas (contraseñas nunca se devuelven)

## Notas Importantes

1. **No expongas el archivo `.env` en producción**
2. **Cambia el JWT_SECRET en producción** por una clave segura
3. **Configura CORS apropiadamente** para tu dominio en producción
4. **Considera agregar rate limiting** para prevenir ataques de fuerza bruta
5. **Implementa refresh tokens** para mejorar la seguridad
