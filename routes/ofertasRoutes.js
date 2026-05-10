const express = require("express");
const router = express.Router();

const {
    obtenerOfertas,
    crearOferta,
    editarOferta,
    desactivarOferta
} = require("../controllers/ofertasController");

router.get("/", obtenerOfertas);

router.post("/", crearOferta);

router.put("/:id", editarOferta);

router.patch("/:id/desactivar", desactivarOferta);

module.exports = router;