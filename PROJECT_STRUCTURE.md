# Estructura del Proyecto

```
ritmovivo-dashboard-api/
│
├── src/
│   ├── auth/                          # Módulo de autenticación
│   │   ├── decorators/               # Decoradores personalizados
│   │   │   └── current-user.decorator.ts
│   │   ├── dto/                      # Data Transfer Objects
│   │   │   ├── login.dto.ts
│   │   │   └── register.dto.ts
│   │   ├── guards/                   # Guards de protección
│   │   │   ├── jwt-auth.guard.ts
│   │   │   └── local-auth.guard.ts
│   │   ├── interfaces/               # Interfaces TypeScript
│   │   │   └── auth.interface.ts
│   │   ├── strategies/               # Estrategias de Passport
│   │   │   ├── jwt.strategy.ts
│   │   │   └── local.strategy.ts
│   │   ├── auth.controller.ts        # Controlador de autenticación
│   │   ├── auth.service.ts           # Lógica de negocio de autenticación
│   │   └── auth.module.ts            # Módulo de autenticación
│   │
│   ├── users/                         # Módulo de usuarios
│   │   ├── dto/                      # Data Transfer Objects
│   │   │   ├── create-user.dto.ts
│   │   │   └── update-user.dto.ts
│   │   ├── schemas/                  # Esquemas de Mongoose
│   │   │   └── user.schema.ts
│   │   ├── users.controller.ts       # Controlador de usuarios
│   │   ├── users.service.ts          # Lógica de negocio de usuarios
│   │   └── users.module.ts           # Módulo de usuarios
│   │
│   ├── config/                        # Configuración de la aplicación
│   │   └── configuration.ts          # Variables de entorno centralizadas
│   │
│   ├── app.module.ts                 # Módulo principal de la aplicación
│   ├── main.ts                       # Punto de entrada de la aplicación
│   └── test-connection.ts            # Script para probar conexión a MongoDB
│
├── test/                             # Tests e2e (end-to-end)
│
├── .env                              # Variables de entorno (NO SUBIR A GIT)
├── .env.example                      # Ejemplo de variables de entorno
├── .eslintrc.js                      # Configuración de ESLint
├── .gitignore                        # Archivos ignorados por Git
├── .prettierrc                       # Configuración de Prettier
├── API_USAGE.md                      # Guía de uso de la API
├── docker-compose.yml                # Configuración de Docker
├── nest-cli.json                     # Configuración de Nest CLI
├── package.json                      # Dependencias y scripts
├── postman_collection.json           # Colección de Postman
├── README.md                         # Documentación principal
├── tsconfig.json                     # Configuración de TypeScript
└── tsconfig.build.json               # Configuración de TypeScript para build
```

## Descripción de Módulos

### Auth Module
Maneja toda la autenticación y autorización de usuarios:
- **Registro de usuarios** con encriptación de contraseñas
- **Login** con generación de tokens JWT
- **Estrategias de Passport** para validación local y JWT
- **Guards** para proteger rutas

### Users Module
Gestiona los usuarios del sistema:
- **CRUD completo** de usuarios
- **Encriptación de contraseñas** con bcrypt
- **Validación de datos** con class-validator
- **Integración con MongoDB** a través de Mongoose

### Config Module
Centraliza la configuración de la aplicación:
- **Variables de entorno** cargadas desde .env
- **Configuración global** disponible en toda la aplicación

## Tecnologías Utilizadas

- **NestJS**: Framework de Node.js para backend
- **MongoDB**: Base de datos NoSQL
- **Mongoose**: ODM para MongoDB
- **Passport**: Middleware de autenticación
- **JWT**: JSON Web Tokens para autenticación
- **bcrypt**: Encriptación de contraseñas
- **class-validator**: Validación de DTOs
- **class-transformer**: Transformación de objetos

## Patrones y Buenas Prácticas

1. **Arquitectura Modular**: Cada funcionalidad en su propio módulo
2. **DTOs**: Validación y tipado de datos de entrada
3. **Guards**: Protección de rutas con guards reutilizables
4. **Decoradores Personalizados**: Simplificación de código común
5. **Servicios**: Lógica de negocio separada de controladores
6. **Inyección de Dependencias**: Facilita testing y mantenimiento
7. **Configuración Centralizada**: Variables de entorno en un solo lugar

## Flujo de Autenticación

```
1. Usuario envía credenciales → POST /api/auth/login
2. LocalStrategy valida credenciales
3. AuthService genera token JWT
4. Token enviado al cliente
5. Cliente incluye token en headers: Authorization: Bearer <token>
6. JwtStrategy valida token
7. JwtAuthGuard permite/deniega acceso
8. Controlador procesa la petición
```

## Seguridad Implementada

- ✅ Contraseñas hasheadas con bcrypt (10 salt rounds)
- ✅ Tokens JWT con expiración configurable
- ✅ Guards para proteger endpoints
- ✅ Validación de entrada con class-validator
- ✅ Sanitización de salida (contraseñas nunca se exponen)
- ✅ CORS habilitado
- ✅ Variables sensibles en .env (no versionadas)

## Scripts Disponibles

```bash
npm run start          # Inicia la aplicación
npm run start:dev      # Inicia en modo desarrollo con hot-reload
npm run start:prod     # Inicia en modo producción
npm run build          # Compila el proyecto
npm run format         # Formatea el código con Prettier
npm run lint           # Ejecuta ESLint
npm run test           # Ejecuta tests unitarios
npm run test:e2e       # Ejecuta tests e2e
npm run test:cov       # Genera reporte de cobertura
```
