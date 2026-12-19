// Fábrica de middlewares: valida req[source] ("body" o "params") contra un esquema de Joi.
// Si hay error responde 400 con el primer mensaje; si está bien, deja pasar el valor ya limpio.
const validate = (schema, source = "body") => (req, res, next) => {
  const { error, value } = schema.validate(req[source], {
    abortEarly: true,
    stripUnknown: true, // descarta campos que no están en el esquema (evita que manden "creadoPor", etc.)
  });

  if (error) {
    return res.status(400).json({ message: error.details[0].message, error: true });
  }

  req[source] = value;
  next();
};

module.exports = validate;
