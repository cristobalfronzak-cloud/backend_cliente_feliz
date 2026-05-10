const express = require("express");
const cors = require("cors");

const ofertasRoutes = require("./routes/ofertasRoutes");
const postulacionesRoutes = require("./routes/postulacionesRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/ofertas", ofertasRoutes);
app.use("/postulaciones", postulacionesRoutes);

app.get("/", (req, res) => {
    res.json({
        mensaje: "API Cliente Feliz funcionando"
    });
});

app.listen(3000, () => {
    console.log("Servidor corriendo en puerto 3000");
});