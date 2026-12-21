# Basquet API

- **API (Vercel):** https://basquet-api.vercel.app/api
- **Frontend (Vercel):** https://basquet-web.vercel.app
- **Repositorio del frontend:** https://github.com/FalconeRenzo2am/basquet-web
- **Usuario de prueba:** `admin@basquet.com` / `Admin1234`

API REST de la tienda de camisetas de básquet. Trabajo final de Metodologías y Desarrollo Web.

**Stack:** Node.js, Express, MongoDB (Atlas), Mongoose, Joi, JWT (jsonwebtoken) y bcryptjs.

## Instalación local

```bash
npm install
cp .env.example .env     # completá MONGO_URI y JWT_SECRET
npm run seed             # crea el usuario admin y camisetas de ejemplo
npm run dev              # http://localhost:3000
```

## Variables de entorno

| Variable | Descripción |
|---|---|
| `MONGO_URI` | Cadena de conexión de MongoDB Atlas |
| `JWT_SECRET` | Clave para firmar los tokens |
| `JWT_EXPIRES_IN` | Duración del token (por defecto `2h`) |
| `CLIENT_URL` | URL del frontend permitida por CORS |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Credenciales del admin que crea el seed |

## Endpoints

Todas las respuestas tienen la forma `{ message, error, data }`.

### Públicos
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/camisetas` | Lista las camisetas activas (filtro opcional `?liga=NBA`) |
| GET | `/api/camisetas/:id` | Detalle de una camiseta activa |
| POST | `/api/auth/login` | Inicia sesión, devuelve el token JWT |

### Privados (header `Authorization: Bearer <token>`)
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/auth/me` | Usuario del token |
| GET | `/api/camisetas/admin/todas` | Lista todas, incluidas las inactivas |
| POST | `/api/camisetas` | Crea una camiseta |
| PUT | `/api/camisetas/:id` | Modifica una camiseta |
| DELETE | `/api/camisetas/:id` | **Baja lógica** (`activo: false`) |
| PATCH | `/api/camisetas/:id/restaurar` | Deshace la baja lógica |
| DELETE | `/api/camisetas/:id/definitivo` | **Baja física** (se borra de la base) |

## Deploy en Vercel

1. Subir este repo a GitHub.
2. En Vercel: *Add New → Project* e importar el repo (no hace falta configurar build).
3. Cargar las variables de entorno (`MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`, `JWT_EXPIRES_IN`).
4. En MongoDB Atlas: *Network Access → Add IP Address → Allow access from anywhere* (`0.0.0.0/0`), porque Vercel no tiene IP fija.
5. Ejecutar `npm run seed` una vez desde tu computadora, con el `.env` apuntando a Atlas.
6. Probar `https://basquet-api.vercel.app/api/camisetas`.

`api/index.js` exporta la app de Express como función serverless y `vercel.json` redirige todas las rutas hacia ella.
