const swaggerJSDoc = require('swagger-jsdoc');

const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Store Wars API',
    version: '1.0.0',
    description:
      'API de Store Wars (productos, carritos, usuarios, ordenes, chat). Documentación para explorar/testear sin Postman.',
  },
  servers: [
    {
      url: 'http://localhost:8080',
      description: 'Desarrollo local',
    },
    {
      url: 'http://localhost:8080',
      description: 'Docker Compose (app Node)',
    },
    {
      url: 'http://localhost:3000',
      description: 'Proxy desde frontend (nginx)',
    },
  ],
  components: {
    schemas: {
      Producto: {
        type: 'object',
        properties: {
          ourId: { type: 'integer', example: 1 },
          name: { type: 'string', example: 'Sable laser' },
          price: { type: 'number', example: 120 },
          description: {
            type: 'string',
            example: 'Sable laser de darth vader con el que exterminó jedis.',
          },
          thumbnail: {
            type: 'string',
            format: 'uri',
            example:
              'https://as.com/meristation/imagenes/2021/05/05/betech/1620209195_059699_1620209343_sumario_grande.jpg',
          },
          stock: { type: 'integer', example: 109 },
          code: { type: 'integer', example: 111122223333 },
        },
        required: ['name', 'price', 'description', 'thumbnail', 'stock', 'code'],
      },
      Usuario: {
        type: 'object',
        properties: {
          email: { type: 'string', format: 'email', example: 'ahsokatano@gmail.com' },
          password: {
            type: 'string',
            example: 'qwe123',
            description: 'En DB se guarda hasheada (bcrypt). En signup se envía en claro.',
          },
          name: { type: 'string', example: 'Ahsoka' },
          lastname: { type: 'string', example: 'Tano' },
          age: { type: 'integer', example: 30 },
          address: {
            type: 'string',
            example: 'Calle 33 - num 45 - dpto 10 - Corusant',
          },
          alias: { type: 'string', example: 'Ahsokita123' },
          cartId: { type: 'integer', example: 1 },
        },
        required: ['email', 'password', 'name', 'lastname', 'age', 'address', 'alias'],
      },
      Carrito: {
        type: 'object',
        properties: {
          ourId: { type: 'integer', example: 1 },
          listP: {
            type: 'array',
            items: {
              allOf: [
                { $ref: '#/components/schemas/Producto' },
                { type: 'object', properties: { quantity: { type: 'integer', example: 2 } } },
              ],
            },
          },
        },
      },
      Orden: {
        type: 'object',
        properties: {
          email: { type: 'string', format: 'email', example: 'user@mail.com' },
          name: { type: 'string', example: 'Luke' },
          lastname: { type: 'string', example: 'Skywalker' },
          dirEnvio: { type: 'string', example: 'Naboo 123' },
          numOrden: { type: 'integer', example: 1 },
          listP: { type: 'array', items: { $ref: '#/components/schemas/Producto' } },
        },
      },
      Mensaje: {
        type: 'object',
        properties: {
          author: { type: 'string', format: 'email', example: 'user@mail.com' },
          text: { type: 'string', example: 'Hola!' },
          createdAt: {
            type: 'string',
            format: 'date-time',
            example: '2026-01-02T00:00:00.000Z',
          },
        },
      },
      ErrorResponse: {
        type: 'object',
        properties: {
          error: { type: 'string', example: 'notFound' },
          message: { type: 'string', example: 'No se encontró el recurso' },
        },
      },
    },
  },
};

const swaggerOptions = {
  definition: swaggerDefinition,
  apis: ['./src/route/*.js'],
};

const swaggerSpec = swaggerJSDoc(swaggerOptions);

module.exports = swaggerSpec;
