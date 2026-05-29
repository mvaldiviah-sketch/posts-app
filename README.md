# Posts App

Aplicación de gestión de posts con React + Redux en el frontend y Node.js + PostgreSQL en el backend.

## Estructura del proyecto

```
posts-app/
├── backend/
│   ├── src/
│   │   ├── index.js          # Entry point, Express app
│   │   ├── db.js             # Conexión PostgreSQL + init tabla
│   │   └── routes/
│   │       └── posts.js      # Rutas CRUD de posts
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── index.js          # Entry point React
│   │   ├── App.js            # Componente raíz
│   │   ├── App.css           # Estilos globales
│   │   ├── store/
│   │   │   ├── index.js      # Configuración Redux store
│   │   │   └── postsSlice.js # Slice: state, thunks, selectors
│   │   └── components/
│   │       ├── PostFilter.js # Filtro por nombre (local)
│   │       ├── PostList.js   # Tabla de posts con botón Eliminar
│   │       └── PostForm.js   # Formulario de creación
│   ├── Dockerfile
│   └── package.json
└── docker-compose.yml
```

## Levantar con Docker Compose (recomendado)

```bash
docker-compose up --build
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:3001/api/posts

## Levantar manualmente

### 1. Base de datos PostgreSQL

Crear la base de datos:
```sql
CREATE DATABASE posts_db;
```

### 2. Backend

```bash
cd backend
cp .env.example .env   # Editar credenciales si es necesario
npm install
npm start              # Puerto 3001
```

### 3. Frontend

```bash
cd frontend
npm install
npm start              # Puerto 3000
```

## API Endpoints

| Método | Ruta            | Descripción                        |
|--------|-----------------|------------------------------------|
| GET    | /api/posts      | Obtener todos los posts            |
| POST   | /api/posts      | Crear un post → retorna post creado|
| DELETE | /api/posts/:id  | Eliminar un post → retorna eliminado|

### Ejemplo POST body
```json
{
  "name": "POST 1",
  "description": "Hola como están"
}
```

## Decisiones técnicas

- **Redux Toolkit**: simplifica la configuración del store, reducers e thunks asíncronos.
- **fetchPosts solo una vez**: se llama en el `useEffect` del `App.js` solo cuando `status === 'idle'`, garantizando una única llamada por carga de vista.
- **Filtrado local**: `selectFilteredPosts` filtra en el selector de Redux sin llamadas adicionales al backend.
- **camelCase en JS/JSON**: campos retornados como `createdAt`, variables y funciones en camelCase.
- **snake_case en DB**: columna `created_at` en PostgreSQL, mapeada a `createdAt` en el query con alias.
