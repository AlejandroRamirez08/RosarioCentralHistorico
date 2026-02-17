const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
app.use(cors());
app.use(express.json());

/* Obtener todos los partidos */
app.get('/partidos', (req, res) => {
  db.all("SELECT * FROM partidos ORDER BY fecha DESC", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

/* Agregar partido manualmente */
app.post('/partidos', (req, res) => {
  const { fecha, rival, torneo, estadio, goles_favor, goles_contra } = req.body;

  db.run(
    `INSERT INTO partidos (fecha, rival, torneo, estadio, goles_favor, goles_contra)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [fecha, rival, torneo, estadio, goles_favor, goles_contra],
    function(err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ ok: true, id: this.lastID });
    }
  );
});

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});