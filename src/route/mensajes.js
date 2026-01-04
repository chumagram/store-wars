const {Router} = require('express')
const mensajesRoute = Router()

const ControladorMensajes = require('../controller/mensajes.js')

class RouterMensajes {

  constructor(){
    this.controladorMensajes = new ControladorMensajes()
  }

  start(){
    /**
     * @openapi
     * /chat:
     *   get:
     *     tags: [Chat]
     *     summary: Listado de mensajes de chat
     *     responses:
     *       200:
     *         description: Array de mensajes guardados
     * /chat/{email}:
     *   get:
     *     tags: [Chat]
     *     summary: Mensajes filtrados por email
     *     parameters:
     *       - in: path
     *         name: email
     *         required: true
     *         schema:
     *           type: string
     *           format: email
     *     responses:
     *       200:
     *         description: Array de mensajes filtrados
     *
     * # Eventos WebSocket (referencia)
     * # - Cliente emite: "new-message" { email, text }
     * # - Servidor emite: "mensajeria" [ { author, text, createdAt } ]
     */
    mensajesRoute.get('/', this.controladorMensajes.mostrarChat)
    mensajesRoute.get('/:email?', this.controladorMensajes.obtenerMjsAuthor)
    return mensajesRoute
  }

  socketChat = (socket, io) => {
    this.controladorMensajes.initChat(socket);
    socket.on('new-message', data => {
      this.controladorMensajes.newMessage(io, data)
    })
  }
}

module.exports = RouterMensajes
