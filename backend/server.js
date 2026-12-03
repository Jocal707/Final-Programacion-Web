const express = require('express');
const path = require('path');
const fichasRouter = require('./routes/fichas');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'frontend')));

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

app.use('/api/fichas', fichasRouter);

// Manejo de rutas API no encontradas (compatible con Express 5)
app.use('/api', (req, res) => {
  res.status(404).json({ error: 'Endpoint de la API no encontrado.' });
});

app.listen(PORT, () => {
  console.log(`Servidor Maternaly corriendo en http://localhost:${PORT}`);
});