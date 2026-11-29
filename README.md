# DigitalHub API

Node.js, Express, Sequelize y MySQL. Instala las dependencias declaradas antes de iniciar.

## Configuración

Copia `.env.example` a `.env` y configura `DATABASE_URL`, `JWT_SECRET` (secreto aleatorio de al menos 32 bytes), `JWT_EXPIRES_IN`, `PORT` y `CORS_ORIGINS` (lista de orígenes separados por comas, incluido el dominio real del frontend). En Render configura estas variables en el entorno, sin subir secretos al repositorio. Si Render termina TLS mediante un único proxy confiable, establece `TRUST_PROXY=1`; de lo contrario déjalo en 0. Usa un almacén compartido para el limitador si ejecutas varias instancias: el predeterminado reside en memoria por proceso.

Ejecuta `npm run migrate` antes de arrancar con `npm start`. La migración añade tablas y columnas sin borrar registros. Haz un respaldo antes de aplicarla en producción.

Para cargar roles, categorías y dos cuentas de demostración, configura `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`, `SEED_CUSTOMER_EMAIL` y `SEED_CUSTOMER_PASSWORD` en el entorno y ejecuta `npm run seed`. Deben ser correos distintos y contraseñas de al menos 8 caracteres y hasta 72 bytes. No modifica cuentas existentes; no se debe reutilizar el seed para elevar una cuenta existente.

## Rutas

`GET /api/health`; `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`; CRUD en `/api/products` y `/api/categories`. Las lecturas del catálogo son públicas. Las escrituras requieren `Authorization: Bearer <token>` y rol ADMIN. `GET /api/products?categoryId=ID` filtra por categoría. El registro público siempre crea CUSTOMER. La respuesta utiliza `success`, `message` y `data`.

El frontend actual debe implementar inicio de sesión y enviar el token en las operaciones administrativas. Guarda el token de acuerdo con la estrategia de seguridad de la aplicación; nunca incluyas secretos de servidor en el frontend. El seed debe ejecutarse antes del registro público para crear los roles.
