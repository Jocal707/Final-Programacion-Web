const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const DATA_PATH = path.join(__dirname, '..', 'data', 'fichas.json');

function leerFichas() {
  if (!fs.existsSync(DATA_PATH)) {
    fs.writeFileSync(DATA_PATH, '[]', 'utf8');
  }
  const contenido = fs.readFileSync(DATA_PATH, 'utf8');
  return JSON.parse(contenido || '[]');
}

function guardarFichas(lista) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(lista, null, 2), 'utf8');
}

function verificarApiKey(req, res, next) {
  const apiKey = req.get('x-api-key');
  const claveEsperada = process.env.API_KEY || 'MATERNALY-DEMO-2026';

  if (apiKey !== claveEsperada) {
    return res.status(401).json({
      error: 'No autorizado. Se requiere una x-api-key válida para modificar registros.'
    });
  }
  next();
}

router.get('/', (req, res) => {
  const fichas = leerFichas();
  res.status(200).json(fichas);
});

router.get('/:id', (req, res) => {
  const fichas = leerFichas();
  const parametro = req.params.id.toLowerCase();
  const ficha = fichas.find(
    f => f.id === req.params.id || f.code.toLowerCase() === parametro
  );

  if (!ficha) {
    return res.status(404).json({
      error: `No se encontró ninguna ficha con el identificador '${req.params.id}'.`
    });
  }

  res.status(200).json(ficha);
});

router.post('/', verificarApiKey, (req, res) => {
  const { code, date, names, lastnames, contact } = req.body;

  if (!code || !date || !names || !lastnames) {
    return res.status(400).json({
      error: 'Datos incompletos. Los campos code, date, names y lastnames son obligatorios.'
    });
  }

  const codigoLimpio = String(code).trim().toUpperCase();
  if (codigoLimpio.length > 12) {
    return res.status(400).json({
      error: 'El código interno no puede exceder los 12 caracteres.'
    });
  }

  const fichas = leerFichas();
  if (fichas.some(f => f.code.toUpperCase() === codigoLimpio)) {
    return res.status(400).json({
      error: `El código '${codigoLimpio}' ya se encuentra registrado.`
    });
  }

  const nuevaFicha = {
    id: String(Date.now()),
    code: codigoLimpio,
    date: String(date).trim(),
    names: String(names).trim().slice(0, 40),
    lastnames: String(lastnames).trim().slice(0, 50),
    contact: contact ? String(contact).trim().slice(0, 80) : ''
  };

  fichas.push(nuevaFicha);
  guardarFichas(fichas);

  res.status(201).json(nuevaFicha);
});

router.put('/:id', verificarApiKey, (req, res) => {
  const { code, date, names, lastnames, contact } = req.body;

  if (!code || !date || !names || !lastnames) {
    return res.status(400).json({
      error: 'Datos incompletos para actualizar la ficha.'
    });
  }

  const fichas = leerFichas();
  const indice = fichas.findIndex(f => f.id === req.params.id);

  if (indice === -1) {
    return res.status(404).json({
      error: 'La ficha que intentas actualizar no existe.'
    });
  }

  const codigoLimpio = String(code).trim().toUpperCase();
  if (fichas.some(f => f.code.toUpperCase() === codigoLimpio && f.id !== req.params.id)) {
    return res.status(400).json({
      error: `El código '${codigoLimpio}' ya pertenece a otra ficha.`
    });
  }

  fichas[indice] = {
    id: req.params.id,
    code: codigoLimpio,
    date: String(date).trim(),
    names: String(names).trim().slice(0, 40),
    lastnames: String(lastnames).trim().slice(0, 50),
    contact: contact ? String(contact).trim().slice(0, 80) : ''
  };

  guardarFichas(fichas);
  res.status(200).json(fichas[indice]);
});

router.delete('/:id', verificarApiKey, (req, res) => {
  const fichas = leerFichas();
  const filtradas = fichas.filter(f => f.id !== req.params.id);

  if (filtradas.length === fichas.length) {
    return res.status(404).json({
      error: 'La ficha que intentas eliminar no existe.'
    });
  }

  guardarFichas(filtradas);
  res.status(200).json({ mensaje: 'Ficha eliminada correctamente.' });
});

module.exports = router;