# RitmoVivo Dashboard API

API REST desarrollada con NestJS, MongoDB, autenticación JWT y encriptación de contraseñas.

## Características

- 🔐 Autenticación con JWT
- 🔒 Encriptación de contraseñas con bcrypt
- 📦 Base de datos MongoDB
- 🏗️ Arquitectura modular con NestJS
- ✅ Validación de datos con class-validator
- 🛡️ Guards para protección de rutas

## Requisitos

- Node.js >= 18
- MongoDB Atlas Account (o instancia local de MongoDB)

## Instalación

```bash
# Instalar dependencias
npm install
```

## Configuración

1. Copiar el archivo `.env.example` a `.env`
```bash
cp .env.example .env
```

2. Configurar las variables de entorno en el archivo `.env`

## Ejecutar la aplicación

```bash
# Modo desarrollo
npm run start:dev

# Modo producción
npm run build
npm run start:prod
```

## Endpoints disponibles

### Autenticación

**POST** `/auth/register` - Registrar nuevo usuario
```json
{
  "email": "usuario@ejemplo.com",
  "password": "contraseña123",
  "name": "Nombre Usuario"
}
```

**POST** `/auth/login` - Iniciar sesión
```json
{
  "email": "usuario@ejemplo.com",
  "password": "contraseña123"
}
```

Respuesta:
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "...",
    "email": "usuario@ejemplo.com",
    "name": "Nombre Usuario"
  }
}
```

**POST** `/auth/logout` - Cerrar sesión (requiere autenticación)

Headers:
```
Authorization: Bearer <token>
```

Respuesta:
```json
{
  "message": "Sesión cerrada exitosamente"
}
```

### Usuarios (Protegidos con JWT)

**GET** `/users/profile` - Obtener perfil del usuario autenticado

Headers:
```
Authorization: Bearer <token>
```

**GET** `/users` - Listar todos los usuarios (requiere autenticación)

## Estructura del proyecto

```
src/
├── auth/                 # Módulo de autenticación
│   ├── dto/             # DTOs para login y registro
│   ├── guards/          # Guards de autenticación
│   ├── strategies/      # Estrategias de Passport (JWT, Local)
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   └── auth.module.ts
├── users/               # Módulo de usuarios
│   ├── schemas/        # Esquemas de Mongoose
│   ├── dto/            # DTOs de usuarios
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.module.ts
├── config/             # Configuración de la aplicación
│   └── configuration.ts
├── app.module.ts       # Módulo principal
└── main.ts            # Punto de entrada
```

## Seguridad

- Las contraseñas se encriptan con bcrypt antes de almacenarse
- Los tokens JWT expiran en 1 día (configurable)
- Las rutas protegidas requieren un token JWT válido
- Validación de datos en todos los endpoints

## Testing

```bash
# Unit tests
npm run test

# e2e tests
npm run test:e2e

# test coverage
npm run test:cov
```
