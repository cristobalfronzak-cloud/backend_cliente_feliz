const db = require("../db");

exports.obtenerOfertas = (req, res) => {

    db.query(
        "SELECT * FROM ofertas WHERE estado='activa'",
        (err, results) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    mensaje: "Error al obtener ofertas"
                });
            }

            res.json(results);
        }
    );
};

exports.crearOferta = (req, res) => {

    const { titulo, descripcion } = req.body;

    if (!titulo || !descripcion) {
        return res.status(400).json({
            success: false,
            mensaje: "Todos los campos son obligatorios"
        });
    }

    db.query(
        "INSERT INTO ofertas (titulo, descripcion) VALUES (?, ?)",
        [titulo, descripcion],
        (err) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    mensaje: "Error al crear oferta"
                });
            }

            res.status(201).json({
                success: true,
                mensaje: "Oferta creada correctamente"
            });
        }
    );
};

exports.editarOferta = (req, res) => {

    const { id } = req.params;
    const { titulo, descripcion } = req.body;

    db.query(
        "UPDATE ofertas SET titulo=?, descripcion=? WHERE id=?",
        [titulo, descripcion, id],
        (err) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    mensaje: "Error al editar oferta"
                });
            }

            res.json({
                success: true,
                mensaje: "Oferta actualizada"
            });
        }
    );
};

exports.desactivarOferta = (req, res) => {

    const { id } = req.params;

    db.query(
        "UPDATE ofertas SET estado='inactiva' WHERE id=?",
        [id],
        (err) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    mensaje: "Error al desactivar oferta"
                });
            }

            res.json({
                success: true,
                mensaje: "Oferta desactivada"
            });
        }
    );
};