# 🚀 Backend API - Sistema de Reservas

## ✅ Estado del Sistema

El backend está **funcionando correctamente** con:
- ✅ **PostgreSQL**: Base de datos inicializada y saludable
- ✅ **API Backend**: Corriendo en `http://localhost:3000`
- ✅ **TypeORM**: Conexión a base de datos establecida
- ✅ **Autenticación JWT**: Sistema de seguridad activo

## 📊 Contenedores Docker

```bash
docker-compose ps
```

| Contenedor | Estado | Puerto |
|-----------|--------|--------|
| backend_backend_1 | Up | 3000 |
| backend_db_1 | Up (healthy) | 5432 |

## 🧪 Pruebas de Endpoints

### 1. Verificar que el backend está corriendo

```bash
curl http://localhost:3000/
```

**Respuesta esperada**: `Hello World!`

### 2. Registrar un nuevo usuario

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@restaurante.com",
    "password": "admin123",
    "rol": "admin"
  }'
```

### 3. Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@restaurante.com",
    "password": "admin123"
  }'
```

**Respuesta**: Recibirás un token JWT que debes usar en las siguientes peticiones.

### 4. Crear una mesa (requiere autenticación)

```bash
curl -X POST http://localhost:3000/api/mesas \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_TOKEN_AQUI" \
  -d '{
    "numero": 1,
    "capacidad": 4,
    "ubicacion": "interior",
    "estado": "disponible"
  }'
```

### 5. Listar todas las mesas

```bash
curl http://localhost:3000/api/mesas \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

### 6. Crear un cliente

```bash
curl -X POST http://localhost:3000/api/clientes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_TOKEN_AQUI" \
  -d '{
    "nombre": "Juan Pérez",
    "email": "juan@example.com",
    "telefono": "555-1234"
  }'
```

### 7. Crear una reserva

```bash
curl -X POST http://localhost:3000/api/reservas \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_TOKEN_AQUI" \
  -d '{
    "clienteId": "CLIENTE_ID",
    "mesaId": "MESA_ID",
    "fecha": "2025-11-10T19:00:00.000Z",
    "numeroPersonas": 4
  }'
```

### 8. Ver estadísticas del dashboard

```bash
curl http://localhost:3000/api/dashboard/estadisticas \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

## 🔧 Comandos Útiles de Docker

### Ver logs del backend
```bash
docker-compose logs -f backend
```

### Ver logs de la base de datos
```bash
docker-compose logs -f db
```

### Reiniciar los servicios
```bash
docker-compose restart
```

### Detener los servicios
```bash
docker-compose down
```

### Detener y limpiar (incluye volúmenes)
```bash
docker-compose down -v
```

### Reconstruir y levantar
```bash
docker-compose up --build -d
```

## 📋 Endpoints Disponibles

### Autenticación
- `POST /api/auth/register` - Registrar usuario
- `POST /api/auth/login` - Iniciar sesión

### Mesas
- `GET /api/mesas` - Listar todas las mesas
- `POST /api/mesas` - Crear una mesa
- `GET /api/mesas/:id` - Obtener una mesa
- `PUT /api/mesas/:id` - Actualizar una mesa
- `DELETE /api/mesas/:id` - Eliminar una mesa
- `GET /api/mesas/disponibles` - Mesas disponibles por fecha/hora

### Reservas
- `GET /api/reservas` - Listar reservas
- `POST /api/reservas` - Crear reserva
- `GET /api/reservas/hoy` - Reservas de hoy
- `GET /api/reservas/:id` - Obtener una reserva
- `PUT /api/reservas/:id` - Actualizar reserva
- `DELETE /api/reservas/:id/cancelar` - Cancelar reserva
- `POST /api/reservas/:id/confirmar` - Confirmar reserva

### Clientes
- `GET /api/clientes` - Listar clientes
- `POST /api/clientes` - Crear cliente
- `GET /api/clientes/:id` - Obtener cliente
- `PUT /api/clientes/:id` - Actualizar cliente
- `GET /api/clientes/:id/historial` - Historial de reservas
- `PUT /api/clientes/:id/puntos` - Actualizar puntos

### Reportes
- `GET /api/reportes/ocupacion` - Reporte de ocupación

### Dashboard
- `GET /api/dashboard/estadisticas` - Estadísticas generales

## 🔐 Autenticación

Todos los endpoints (excepto `/api/auth/register` y `/api/auth/login`) requieren autenticación JWT.

Incluye el token en el header:
```
Authorization: Bearer TU_TOKEN_JWT
```

## ⚙️ Variables de Entorno

El archivo `.env` contiene:

```env
PORT=3000
DB_HOST=db
DB_PORT=5432
DB_USERNAME=examen_final_user
DB_PASSWORD=examen_final_contra
DB_DATABASE=examen_final_restaurante_db
JWT_SECRET=supersecretjwtkey
```

## 🎯 Próximos Pasos

1. **Crear usuario admin**: Usa el endpoint `/api/auth/register`
2. **Hacer login**: Obtén tu token JWT
3. **Crear mesas**: Agrega las mesas del restaurante
4. **Crear clientes**: Registra clientes en el sistema
5. **Hacer reservas**: Comienza a gestionar reservas

## 📝 Notas

- El sistema valida automáticamente que no haya dobles reservas
- Los puntos de lealtad se agregan automáticamente (1 punto por reserva)
- El horario de reservas está validado entre 12:00 y 23:00
- La capacidad de la mesa se valida contra el número de personas

---

**Estado**: ✅ Funcionando correctamente
**Puerto**: 3000
**Base de datos**: PostgreSQL en puerto 5432
