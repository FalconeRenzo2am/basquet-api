// Punto de entrada para Vercel: exporta la app de Express como función serverless.
// Vercel invoca este archivo en cada request, por eso no se usa app.listen() acá.
const app = require("../src/app");

module.exports = app;
