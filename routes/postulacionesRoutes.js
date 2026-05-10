const express = require("express");
const router = express.Router();

const {
    crearPostulacion,
    obtenerPostulacion,
    actualizarEstado
} = require("../controllers/postulacionesController");

router.post("/", crearPostulacion);

router.get("/:id", obtenerPostulacion);

router.put("/:id/estado", actualizarEstado);

module.exports = router;