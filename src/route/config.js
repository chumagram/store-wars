const {Router} = require('express')
const configRoute = Router()
const ControladorInicio = require('../controller/inicio')

class RouterConfig {
  constructor(){
    this.controladorInicio = new ControladorInicio()
  }

  start(){
    /**
     * @openapi
     * /api/config:
     *   get:
     *     tags: [Config]
     *     summary: Configuracion del servidor
     *     responses:
     *       200:
     *         description: Datos de entorno, proceso y sesion
     */
    configRoute.get('/', this.controladorInicio.getConfigData)
    return configRoute
  }
}

module.exports = RouterConfig
