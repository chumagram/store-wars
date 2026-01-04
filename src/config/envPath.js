const dotenv = require('../../conf-dotenv')

module.exports = {
    NODE_ENV: dotenv.NODE_ENV,
    HOST: dotenv.HOST,
    PORT: dotenv.PORT,
    MONGODB_URI: dotenv.MONGODB_URI,
    SESSION_TIME: dotenv.SESSION_TIME,
    TIPO_PERSISTENCIA: dotenv.TIPO_PERSISTENCIA,
    GMAIL_MAIL: dotenv.GMAIL_MAIL,
    GMAIL_PASS: dotenv.GMAIL_PASS
}