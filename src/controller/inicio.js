let config = require('../config/envPath')
const logs = require('../utils/logsGenerator')

class ControladorInicio {

  getRoot = (req, res) => {
    try {
      res.json({
        message: 'Store Wars API lista',
        frontend: 'UI React en http://localhost:3000/',
        docs: '/docs',
      });
    } catch (error) {
      logs.showError('error en getRoot', error)
    }
  }

  getRegister (req, res){
    try {
      res.json({
        message: 'El registro ahora se realiza desde la UI React',
        frontend: 'http://localhost:3000/registrarse',
      });
    } catch (error) {
      logs.showError('error en getRegister', error)
    }
  }

  getConfig (req, res) {
    try {
      res.json(this.buildConfigPayload())
    } catch (error) {
      logs.showError('error en getConfig', error)
    }
  }

  getConfigData = (req, res) => {
    try {
      res.json(this.buildConfigPayload())
    } catch (error) {
      logs.showError('error en getConfig', error)
    }
  }

  buildConfigPayload () {
    return {
      modo: config.NODE_ENV,
      os: process.platform,
      idProcess: process.pid,
      port: config.PORT,
      nodeVersion: process.version,
      sessionTime: config.SESSION_TIME,
      persistence: config.TIPO_PERSISTENCIA,
      gmailAdmin: config.GMAIL_MAIL
    }
  }
}

module.exports = ControladorInicio
