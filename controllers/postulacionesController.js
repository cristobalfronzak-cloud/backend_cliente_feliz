const db = require("../db");

exports.crearPostulacion = (req, res) => {

    const { candidato, oferta_id } = req.body;

    if (!candidato || !oferta_id) {
        return res.status(400).json({
            success: false,
            mensaje: "Todos los campos son obligatorios"
        });
    }

    db.query(
        "INSERT INTO postulaciones (candidato, oferta_id) VALUES (?, ?)",
        [candidato, oferta_id],
        (err) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    mensaje: "Error al crear postulación"
                });
            }

            res.status(201).json({
                success: true,
                mensaje: "Postulación creada"
            });
        }
    );
};

exports.obtenerPostulacion = (req, res) => {

    const { id } = req.params;

    db.query(
        "SELECT * FROM postulaciones WHERE id=?",
        [id],
        (err, results) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    mensaje: "Error al obtener postulación"
                });
            }

            res.json(results);
        }
    );
};

exports.actualizarEstado = (req, res) => {

    const { id } = req.params;
    const { estado, comentario } = req.body;

    db.query(
        "UPDATE postulaciones SET estado=?, comentario=? WHERE id=?",
        [estado, comentario, id],
        (err) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    mensaje: "Error al actualizar estado"
                });
            }

            res.json({
                success: true,
                mensaje: "Estado actualizado"
            });
        }
    );
};