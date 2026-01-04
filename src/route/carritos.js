const {Router} = require('express')
const carritosRoute = Router()

const ControladorCarritos = require('../controller/carritos.js')

class RouterNoticias {

  constructor(){
    this.controladorCarritos = new ControladorCarritos()
  }

  start(){
    /**
     * @openapi
     * /carritos:
     *   get:
     *     tags: [Carritos]
     *     summary: Listar carritos
     *     responses:
     *       200:
     *         description: Lista de carritos
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/Carrito'
     *   post:
     *     tags: [Carritos]
     *     summary: Crear carrito vacío
     *     responses:
     *       200:
     *         description: Carrito creado
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Carrito'
     * /carritos/{id}:
     *   get:
     *     tags: [Carritos]
     *     summary: Obtener carrito por id
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *     responses:
     *       200:
     *         description: Carrito encontrado
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Carrito'
     *   delete:
     *     tags: [Carritos]
     *     summary: Borrar carrito por id
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *     responses:
     *       200:
     *         description: Resultado
     * /carritos/add/{id_cart}/{id_prod}:
     *   put:
     *     tags: [Carritos]
     *     summary: Agregar producto al carrito
     *     parameters:
     *       - in: path
     *         name: id_cart
     *         required: true
     *         schema:
     *           type: integer
     *       - in: path
     *         name: id_prod
     *         required: true
     *         schema:
     *           type: integer
     *     responses:
     *       200:
     *         description: Resultado
     * /carritos/del/{id_cart}/{code_prod}:
     *   put:
     *     tags: [Carritos]
     *     summary: Eliminar producto del carrito
     *     parameters:
     *       - in: path
     *         name: id_cart
     *         required: true
     *         schema:
     *           type: integer
     *       - in: path
     *         name: code_prod
     *         required: true
     *         schema:
     *           type: integer
     *     responses:
     *       200:
     *         description: Resultado
     */
    carritosRoute.get('/:id?', this.controladorCarritos.obtenerCarrito)
    carritosRoute.post('/', this.controladorCarritos.generarCarrito)
    carritosRoute.put('/add/:id_cart/:id_prod', this.controladorCarritos.guardarEnCarrito)
    carritosRoute.put('/del/:id_cart/:code_prod', this.controladorCarritos.borrarDeCarrito)
    carritosRoute.delete('/:id?', this.controladorCarritos.borrarCarrito)
    
    return carritosRoute
  }
}

module.exports = RouterNoticias
