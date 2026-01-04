const {Router} = require('express')
const ordenesRoute = Router()

const ControladorOrdenes = require('../controller/ordenes.js')

class RouterOrdenes {

  constructor(){
    this.controladorOrdenes = new ControladorOrdenes()
  }

  start(){
    /**
     * @openapi
     * /ordenes:
     *   get:
     *     tags: [Ordenes]
     *     summary: Listar órdenes
     *     responses:
     *       200:
     *         description: Lista de órdenes
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/Orden'
     *   post:
     *     tags: [Ordenes]
     *     summary: Generar orden desde el carrito del usuario
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               user:
     *                 $ref: '#/components/schemas/Usuario'
     *     responses:
     *       200:
     *         description: Orden creada
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Orden'
     * /ordenes/{numOrden}:
     *   get:
     *     tags: [Ordenes]
     *     summary: Obtener orden por número
     *     parameters:
     *       - in: path
     *         name: numOrden
     *         required: true
     *         schema:
     *           type: integer
     *     responses:
     *       200:
     *         description: Orden encontrada
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Orden'
     *   delete:
     *     tags: [Ordenes]
     *     summary: Eliminar orden por número
     *     parameters:
     *       - in: path
     *         name: numOrden
     *         required: true
     *         schema:
     *           type: integer
     *     responses:
     *       200:
     *         description: Resultado de eliminación
     */
    ordenesRoute.get('/:numOrden?', this.controladorOrdenes.obtenerOrden)
    ordenesRoute.post('/', this.controladorOrdenes.generarOrden)
    ordenesRoute.delete('/:numOrden', this.controladorOrdenes.borrarOrdenes)

    return ordenesRoute
  }
}

module.exports = RouterOrdenes
