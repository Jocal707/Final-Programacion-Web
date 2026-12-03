# Matternaly - Consultorio Obstétrico (Proyecto Integrador Web)

Aplicación web full-stack responsiva para la presentación de servicios obstétricos y la gestión administrativa interna de fichas ficticias, desarrollada con HTML5, CSS3, Bootstrap 5.3, JavaScript (ES6+), Node.js y Express.js.

## Estructura del proyecto

```text
MATTERNALY/
├── frontend/          # Interfaz web responsiva (HTML5, CSS3, Bootstrap 5.3, JS e imágenes)
├── backend/           # Servidor Node.js, API RESTful y persistencia en JSON local
└── README.md          # Documentación de instalación, ejecución y endpoints
```

## Requisitos previos

* Tener instalado **Node.js** (v18 o superior) y **NPM**.

## Instalación y ejecución local

1. Abrir una terminal o CMD dentro de la carpeta `backend`:
   ```bash
   cd backend
   npm install
   node server.js
   ```

2. Abrir el navegador e ingresar a:
   ```text
   http://localhost:3000
   ```

## Credenciales de demostración (Panel administrativo)

* **Administrador:** `admin` / `maternal123`
* **Personal administrativo:** `personal` / `maternal123`

## Documentación de la API RESTful (Ejemplos JSON)

### 1. Listar todas las fichas (`GET /api/fichas`)
* **Respuesta exitosa (`200 OK`):**
```json
[
  {
    "id": "1733000000001",
    "code": "MAT-001",
    "date": "2026-11-28",
    "names": "Paciente Prueba Uno",
    "lastnames": "Demo Matternaly",
    "contact": "demo1@ejemplo.test"
  }
]
```

### 2. Consultar una ficha por ID o código (`GET /api/fichas/:id`)
* **Ejemplo válido:** `GET /api/fichas/MAT-001` -> **`200 OK`**
* **Recurso no encontrado (`404 Not Found`):** `GET /api/fichas/MAT-005`
```json
{
  "error": "No se encontró ninguna ficha con el identificador 'MAT-005'."
}
```

### 3. Registrar una nueva ficha (`POST /api/fichas`)
* **Cabeceras requeridas (Headers):**
  * `Content-Type: application/json`
  * `x-api-key: MATERNALY-DEMO-2026`
* **Cuerpo de la petición (Request Body JSON):**
```json
{
  "code": "MAT-003",
  "date": "2026-12-01",
  "names": "Paciente Prueba",
  "lastnames": "Tres Demo Matternaly",
  "contact": "demo3@ejemplo.test"
}
```
* **Respuesta exitosa (`201 Created`):**
```json
{
  "id": "1796144087232",
  "code": "MAT-003",
  "date": "2026-12-01",
  "names": "Paciente Prueba",
  "lastnames": "Tres Demo Matternaly",
  "contact": "demo3@ejemplo.test"
}
```
* **Error de validación o código duplicado (`400 Bad Request`):**
```json
{
  "error": "Datos incompletos. Los campos code, date, names y lastnames son obligatorios."
}
```

## Privacidad y protección de datos (Ley N.° 29733)

Este prototipo académico emplea exclusivamente **datos ficticios** y aplica el principio de **minimización de datos** (no solicita DNI, historias clínicas ni diagnósticos reales).

## Uso de Inteligencia Artificial

ChatGPT (OpenAI): Apoyo en la revisión de reglas de normalización, generación de datos ficticios coherentes para el script SQL y validación de códigos de estado HTTP en Express.js.
Google Gemini: Estructuración de matrices de trazabilidad, redacción técnica de las secciones de aspectos éticos/legales (Ley N.° 29733) y refinamiento de casos límite para las pruebas unitarias en Node.js.
GitHub Copilot / Asistente en VS Code: Sugerencias de autocompletado sintáctico para reglas CSS Grid/Flexbox, etiquetas semánticas HTML5 y manejo de eventos del DOM en main.js y validacion.js.

## Proceso de verificacion de Inteligencia Artificial

Ejecucion y pruebas funcionales locales: El código fue ejecutado en Visual Studio Code mediante Node.js y validado mediante peticiones reales en Postman y auditorías en Google Chrome.
Contrastación con el modelo: Los scripts SQL y nombres de atributos sugeridos se contrastaron manualmente contra el diagrama EER y el comprobante físico de MATTERNALY.
Auditoría de coherencia, alcance y originalidad: Se revisó cada sección redactada para garantizar que no existieran afirmaciones inventadas, funcionalidades fuera del alcance ni discrepancias entre lo documentado y lo implementado.