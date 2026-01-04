## Docker: levantar Mongo + App + Web

> Recomendado: `docker compose` (1 comando). Abajo dejo también la versión “manual” a modo educativo.

### Opción A (recomendada): Docker Compose

1) Crear `.env` (NO se copia dentro de la imagen; solo se inyecta al correr el contenedor).

2) Build + up:

```bash
docker compose up --build
```

3) Si `/productos` devuelve `[]` y querés cargar data inicial:

```bash
docker compose exec mongo mongosh /docker-entrypoint-initdb.d/01-seed-productos.js
```

4) Bajar contenedores:

```bash
docker compose down
```

Notas:
- Mongo persiste en el volumen `storewars-mongo-data` definido en `docker-compose.yml`.
- El backend escribe logs en `./logs` dentro del contenedor (se crea en el `Dockerfile`).
- Dentro de Docker, `MONGODB_URI` NO debe ser `localhost`; en compose se usa el hostname del servicio: `mongodb://mongo:27017/storewars`.
- Frontend React (nginx): `http://localhost:3000/`
- Swagger proxied por nginx: `http://localhost:3000/docs`
- Spec proxied: `http://localhost:3000/openapi.json`

---

### Opción B (educativa): comandos “manuales” con `docker run`

1) Crear red (para que el hostname del contenedor funcione):

```bash
docker network create storewars-net
```

2) Crear volumen para persistencia de Mongo:

```bash
docker volume create storewars-mongo-data
```

3) Levantar Mongo en esa red:

```bash
docker run -d --name storewars-mongo --network storewars-net -v storewars-mongo-data:/data/db mongo:6
```

4) Build de la app:

```bash
docker build -t storewars-app .
```

5) Levantar la app en la misma red (usando `.env` pero sobrescribiendo `MONGODB_URI` con el hostname del contenedor):

```bash
docker run -d --name storewars-app --network storewars-net --env-file .env -e MONGODB_URI=mongodb://storewars-mongo:27017/storewars -p 8080:8080 storewars-app
```

6) Ver logs:

```bash
docker logs -f storewars-app
```
