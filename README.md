

## Levantar con Docker Compose 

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
cp .env.example .env  
npm install
npm start              
```

### 3. Frontend

```bash
cd frontend
npm install
npm start              
```
