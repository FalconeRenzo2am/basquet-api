const Joi = require("joi");
const { LIGAS, TALLES } = require("../models/Camiseta");

const camposBase = {
  equipo: Joi.string().trim().min(2).max(80).messages({
    "string.empty": "El equipo es obligatorio",
    "string.min": "El equipo debe tener al menos 2 caracteres",
    "string.max": "El equipo no puede superar los 80 caracteres",
  }),
  jugador: Joi.string().trim().max(80).allow(""),
  numero: Joi.number().integer().min(0).max(99).messages({
    "number.base": "El número debe ser un número",
    "number.min": "El número debe estar entre 0 y 99",
    "number.max": "El número debe estar entre 0 y 99",
  }),
  liga: Joi.string()
    .valid(...LIGAS)
    .messages({ "any.only": `La liga debe ser una de: ${LIGAS.join(", ")}` }),
  temporada: Joi.string()
    .trim()
    .pattern(/^\d{4}(-\d{2,4})?$/)
    .messages({
      "string.pattern.base": "La temporada debe tener formato 2024 o 2024-25",
      "string.empty": "La temporada es obligatoria",
    }),
  talle: Joi.string()
    .valid(...TALLES)
    .messages({ "any.only": `El talle debe ser uno de: ${TALLES.join(", ")}` }),
  precio: Joi.number().min(0).messages({
    "number.base": "El precio debe ser un número",
    "number.min": "El precio no puede ser negativo",
  }),
  stock: Joi.number().integer().min(0).messages({
    "number.base": "El stock debe ser un número",
    "number.integer": "El stock debe ser un número entero",
    "number.min": "El stock no puede ser negativo",
  }),
  imagen: Joi.string().trim().uri().allow("").messages({
    "string.uri": "La imagen debe ser una URL válida",
  }),
  descripcion: Joi.string().trim().max(500).allow("").messages({
    "string.max": "La descripción no puede superar los 500 caracteres",
  }),
};

// Al crear, los campos principales son obligatorios
const crearCamisetaSchema = Joi.object({
  ...camposBase,
  equipo: camposBase.equipo.required().messages({
    "any.required": "El equipo es obligatorio",
    "string.empty": "El equipo es obligatorio",
  }),
  liga: camposBase.liga.required().messages({ "any.required": "La liga es obligatoria" }),
  temporada: camposBase.temporada
    .required()
    .messages({ "any.required": "La temporada es obligatoria" }),
  talle: camposBase.talle.required().messages({ "any.required": "El talle es obligatorio" }),
  precio: camposBase.precio.required().messages({ "any.required": "El precio es obligatorio" }),
  stock: camposBase.stock.required().messages({ "any.required": "El stock es obligatorio" }),
  activo: Joi.boolean(),
});

// Al editar, todos los campos son opcionales pero tiene que venir al menos uno
const editarCamisetaSchema = Joi.object({
  ...camposBase,
  activo: Joi.boolean(),
})
  .min(1)
  .messages({ "object.min": "Enviá al menos un campo para modificar" });

const idParamSchema = Joi.object({
  id: Joi.string()
    .hex()
    .length(24)
    .required()
    .messages({ "string.length": "El id no es válido", "string.hex": "El id no es válido" }),
});

module.exports = { crearCamisetaSchema, editarCamisetaSchema, idParamSchema };
