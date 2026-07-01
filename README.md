# < TALENTO TECH /> Back-End Node Js

### Proyecto Final 2026 - API Node.js & Firebase

> Este proyecto implementa una API REST para la gestión de productos con Node.js, Express y base de datos en Firebase (Firestore). Además, cuenta con un sistema de autenticación utilizando JSON Web Tokens (JWT).

## Tecnologías Utilizadas

- **Node.js** y **Express.js** (Servidor Web)
- **Firebase Firestore** (Base de Datos en la Nube)
- **jsonwebtoken (JWT)** (Autenticación y protección de rutas)
- **express-async-errors** (Manejo limpio de errores asíncronos)
- **dotenv** (Gestión de variables de entorno)

## Estructura del Proyecto

El proyecto sigue una arquitectura por capas para garantizar escalabilidad y orden:

- `src/routes/`: Definición de los endpoints de la API.
- `src/controllers/`: Lógica de resolución de peticiones y respuestas HTTP.
- `src/services/`: Lógica de negocio y validación de datos.
- `src/models/`: Integración y acceso a los datos (Firebase Firestore).
- `src/middlewares/`: Funciones intermedias como la protección de rutas (JWT) y el manejador global de errores.
- `src/config/`: Archivos de configuración a servicios de terceros.

## Configuración e Instalación

Sigue estos pasos para levantar el proyecto de forma local:

1. **Instalar dependencias:**

   ```bash
   npm install
   ```

2. **Variables de Entorno (`.env`):**
   El proyecto requiere conexión a Firebase y una llave para firmar JWT.
   _(Nota: renombra un `.env.example` con las credenciales de Firebase)._

   ```env
   PORT=3000
   JWT_SECRET=tu_clave_secreta
   FIREBASE_API_KEY=tu_api_key
   FIREBASE_AUTH_DOMAIN=tu_auth_domain
   FIREBASE_PROJECT_ID=tu_project_id
   FIREBASE_STORAGE_BUCKET=tu_storage_bucket
   FIREBASE_MESSAGING_SENDER_ID=tu_messaging_sender_id
   FIREBASE_APP_ID=tu_app_id
   ```

3. **Ejecutar el servidor:**
   ```bash
   npm run start
   ```

El servidor estará corriendo en `http://localhost:3000`.

## Endpoints Disponibles

### Autenticación

- **`POST /auth/login`**
  - Recibe: `{ "username": "admin", "password": "admin123" }`
  - Devuelve: Bearer Token válido por 1 hora.

### Productos

- **`GET /api/products`** - Devuelve todos los productos.
- **`GET /api/products/:id`** - Devuelve un producto en específico.
- **`POST /api/products/create`** - Crea un nuevo producto.
  - Body requerido: `{ "title": "Producto de Prueba", "price": 100 }`
- **`DELETE /api/products/:id`** - Elimina el producto indicado.
