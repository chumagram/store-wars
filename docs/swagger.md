# API Docs (Swagger)

## Acceso rápido
- UI interactiva: `http://localhost:8080/docs`
- Spec JSON: `http://localhost:8080/openapi.json`

En Docker Compose se exponen en el mismo puerto 8080 del host (mapeado en `docker-compose.yml`).

## Cómo usar "Try it out"
1. Abrí `http://localhost:8080/docs`.
2. Seleccioná un endpoint, hacé clic en **Try it out**.
3. Completá parámetros/body.
4. Ejecutá con **Execute** y revisá la respuesta debajo.

## Endpoints cubiertos
- Productos: GET/POST/PUT/DELETE en `/productos` y `/productos/{id}`.
- Carritos: GET/POST/PUT/DELETE en `/carritos`, `/carritos/{id}`, `/carritos/add/{id_cart}/{id_prod}`, `/carritos/del/{id_cart}/{code_prod}`.
- Usuarios: `POST /usuarios/login`, `POST /usuarios/signup` (formularios).
- Ordenes: GET/POST/DELETE en `/ordenes` y `/ordenes/{numOrden}`.
- Chat: `GET /chat`, `GET /chat/{email}` (devuelven HTML/EJS) y se documentan los eventos Socket.io en texto.

## Ejemplos mínimos
- Listar productos:
  - Método: `GET`
  - URL: `http://localhost:8080/productos`
- Crear carrito y agregar producto:
  1. `POST http://localhost:8080/carritos` (devuelve `ourId` del carrito).
  2. `PUT http://localhost:8080/carritos/add/{id_cart}/{id_prod}` reemplazando `id_cart` por el `ourId` del carrito y `id_prod` por el `ourId` de un producto.

## Notas
- `password` se envía en claro en signup/login, pero la app lo guarda hasheado (bcrypt).
- `Producto.ourId` es generado por la app (no lo envíes en el body de creación).
