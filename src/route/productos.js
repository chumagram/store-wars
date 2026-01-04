const {Router} = require('express')
const productosRoute = Router()

const ControladorProductos = require('../controller/productos.js')

class RouterProductos {

  constructor(){
    this.controladorProductos = new ControladorProductos()
  }

  start(){
    /**
     * @openapi
     * /productos:
     *   get:
     *     tags: [Productos]
     *     summary: Listar todos los productos
     *     responses:
     *       200:
     *         description: Lista de productos
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/Producto'
     *   post:
     *     tags: [Productos]
     *     summary: Crear producto
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/Producto'
     *     responses:
     *       200:
     *         description: Producto creado
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Producto'
     *   delete:
     *     tags: [Productos]
     *     summary: Eliminar todos los productos
     *     responses:
     *       200:
     *         description: Cantidad eliminada
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 hecho:
     *                   type: string
     * /productos/{id}:
     *   get:
     *     tags: [Productos]
     *     summary: Obtener producto por id interno (ourId)
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *     responses:
     *       200:
     *         description: Producto encontrado
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Producto'
     *   put:
     *     tags: [Productos]
     *     summary: Actualizar producto por id interno (ourId)
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/Producto'
     *     responses:
     *       200:
     *         description: Resultado de la actualización
     *   delete:
     *     tags: [Productos]
     *     summary: Eliminar producto por id interno (ourId)
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *     responses:
     *       200:
     *         description: Resultado de la eliminación
     */
    productosRoute.get('/:id?', this.controladorProductos.obtenerProducto)
    productosRoute.post('/', this.controladorProductos.guardarProducto)
    productosRoute.put('/:id', this.controladorProductos.actualizarProducto)
    productosRoute.delete('/:id?', this.controladorProductos.borrarProductos)

    return productosRoute
  }
}

module.exports = RouterProductos
