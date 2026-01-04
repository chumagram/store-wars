const {Router} = require('express')
const usuariosRoute = Router()

const ControladorUsuarios = require('../controller/usuarios.js')
const passport = require('passport')

class RouterProductos {
  constructor(){
    this.controladorUsuarios = new ControladorUsuarios()
  }

  start(){
    /**
     * @openapi
     * /usuarios/login:
     *   post:
     *     tags: [Usuarios]
     *     summary: Login con email y password
     *     requestBody:
     *       required: true
     *       content:
     *         application/x-www-form-urlencoded:
     *           schema:
     *             type: object
     *             properties:
     *               username:
     *                 type: string
     *                 example: ahsokatano@gmail.com
     *               password:
     *                 type: string
     *                 example: qwe123
     *     responses:
     *       302:
     *         description: Redirección a /productos en éxito (usa cookies de sesión)
     *       401:
     *         description: Credenciales inválidas
     * /usuarios/signup:
     *   post:
     *     tags: [Usuarios]
     *     summary: Registro de usuario
     *     requestBody:
     *       required: true
     *       content:
     *         application/x-www-form-urlencoded:
     *           schema:
     *             $ref: '#/components/schemas/Usuario'
     *     responses:
     *       302:
     *         description: Redirección al home si el registro fue correcto
     *       400:
     *         description: Datos inválidos
     */
    usuariosRoute.post('/login', passport.authenticate('login', { failureRedirect: '/usuarios/fail_login' }), this.controladorUsuarios.login)
    usuariosRoute.get('/fail_login', this.controladorUsuarios.failLogin)
    usuariosRoute.post('/signup', passport.authenticate('signup', { failureRedirect: '/failsignup' }), this.controladorUsuarios.signup);
    usuariosRoute.get('/fail_signup', this.controladorUsuarios.failSignup)

    return usuariosRoute
  }
}

module.exports = RouterProductos
