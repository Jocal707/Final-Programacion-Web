-- ============================================================
-- MATTERNALY - BASE DE DATOS EF_PROGRAMACION_WEB
-- Datos ficticios para pruebas académicas
-- Modelo: cliente, usuario, servicio,
--         comprobante y detalle_comprobante
-- ============================================================

USE EF_PROGRAMACION_WEB;

START TRANSACTION;

-- ============================================================
-- 1. TABLA: CLIENTE
-- ============================================================

INSERT INTO cliente
(idcliente, nombre, dni, direccion)
VALUES
(1, 'Mariana Torres Rojas', '70000001', 'San Martin de Porres, Lima'),
(2, 'Lucia Fernandez Vega', '70000002', 'Los Olivos, Lima'),
(3, 'Camila Ramirez Soto', '70000003', 'Independencia, Lima'),
(4, 'Valeria Mendoza Ruiz', '70000004', 'Comas, Lima'),
(5, 'Daniela Castro Flores', '70000005', 'San Martin de Porres, Lima'),
(6, 'Andrea Salazar Paredes', '70000006', 'Rimac, Lima'),
(7, 'Gabriela Lopez Diaz', '70000007', 'Los Olivos, Lima'),
(8, 'Patricia Herrera Luna', '70000008', 'Comas, Lima');


-- ============================================================
-- 2. TABLA: USUARIO
-- ============================================================

INSERT INTO usuario
(idusuario, nombre_usuario, hash_contrasena, rol, activo)
VALUES
(1, 'admin', '$2y$demo_hash_administrador', 'Administrador', 1),
(2, 'recepcion', '$2y$demo_hash_recepcion', 'Personal', 1);


-- ============================================================
-- 3. TABLA: SERVICIO
-- Los nombres y precios publicados se toman del HTML.
-- El precio se registra en detalle_comprobante porque
-- la tabla servicio de tu diagrama no tiene columna precio.
-- ============================================================
USE ef_programacion_web;

ALTER TABLE servicio
MODIFY COLUMN descripcion VARCHAR(500);

INSERT INTO servicio
(idservicio, nombre_servicio, descripcion, activo)
VALUES
(1, 'Chequeo Preventivo 1',
 'Consulta especializada, Papanicolaou, especuloscopia, evaluacion de mamas y reevaluacion. Precio publicado: S/ 50.',
 1),

(2, 'Chequeo Preventivo 2',
 'Consulta especializada, Papanicolaou, IVAA, cultivo de secrecion vaginal, evaluacion de mamas y reevaluacion. Precio publicado: S/ 80.',
 1),

(3, 'Chequeo Preventivo 3',
 'Consulta especializada, tipificacion de VPH, especuloscopia, evaluacion de mamas y reevaluacion. Precio publicado: S/ 250.',
 1),

(4, 'Chequeo Preventivo 4',
 'Consulta especializada y ecografia transvaginal. Precio publicado: S/ 60.',
 1),

(5, 'Chequeo Preventivo 5',
 'Consulta especializada, ecografia de mamas y evaluacion de mamas. Precio publicado: S/ 80.',
 1),

(6, 'Chequeo Preventivo 6',
 'Consulta especializada, ecografia transvaginal, ecografia de mamas y evaluacion de mamas. Precio publicado: S/ 100.',
 1),

(7, 'Chequeo Preventivo 7',
 'Consulta especializada, ecografia transvaginal, ecografia de mamas, evaluacion de mamas y Papanicolaou. Precio publicado: S/ 140.',
 1),

(8, 'Chequeo Preventivo 8',
 'Consulta especializada, descarte de VIH, sifilis, hepatitis B y reevaluacion. Precio publicado: S/ 85.',
 1),

(9, 'Colocacion de implante anticonceptivo',
 'Consulta especializada, implante Nexplanon, kit de colocacion y control. Precio publicado: S/ 300.',
 1),

(10, 'Colocacion de T de cobre',
 'Consulta especializada, T de cobre 380A, kit de colocacion y control. Precio publicado: S/ 300.',
 1),

(11, 'Descarte de embarazo',
 'Prueba rapida con resultado aproximado en 20 minutos. Precio: consultar.',
 1),

(12, 'Ecografia obstetrica',
 'Evaluacion del bienestar fetal, placenta, cordon umbilical, liquido amniotico y crecimiento. Precio: consultar.',
 1),

(13, 'Ecografia pelvica',
 'Evaluacion de utero, ovarios y posibles alteraciones pelvicas. Precio: consultar.',
 1),

(14, 'Ecografia transvaginal',
 'Evaluacion ginecologica y embrionaria. Precio: consultar.',
 1),

(15, 'Ecografia Doppler obstetrica',
 'Evaluacion del flujo sanguineo fetal, placenta y crecimiento. Precio publicado: S/ 130.',
 1),

(16, 'Ecografia genetica',
 'Evaluacion de translucencia nucal, hueso nasal y marcadores. Precio publicado: S/ 130.',
 1),

(17, 'Ecografia morfologica',
 'Evaluacion anatomica fetal entre las semanas indicadas en la pagina. Precio publicado: S/ 130.',
 1),

(18, 'Eliminacion de verrugas genitales por VPH',
 'Procedimiento previa evaluacion profesional. Precio desde S/ 120.',
 1),

(19, 'Retiro de implante anticonceptivo',
 'Consulta especializada, retiro del implante, kit y control. Precio publicado: S/ 80.',
 1),

(20, 'Retiro de T de cobre',
 'Consulta especializada, retiro del dispositivo, kit y control. Precio publicado: S/ 80.',
 1),

(21, 'Revision preventiva prenatal 1',
 'Control prenatal y monitoreo fetal. Precio publicado: S/ 70.',
 1),

(22, 'Revision preventiva prenatal 2',
 'Control prenatal y ecografia obstetrica. Precio publicado: S/ 70.',
 1),

(23, 'Revision preventiva prenatal 3',
 'Consulta obstetrica, ecografia obstetrica y PBF. Precio publicado: S/ 80.',
 1),

(24, 'Revision preventiva prenatal 4',
 'Consulta obstetrica, ecografia obstetrica y monitoreo electronico fetal. Precio publicado: S/ 120.',
 1),

(25, 'Revision preventiva prenatal 5',
 'Control prenatal, perfil gestante, descartes y examen completo de orina. Precio publicado: S/ 90.',
 1);


-- ============================================================
-- 4. TABLA: COMPROBANTE
-- Los comprobantes son ejemplos ficticios.
-- ============================================================
USE ef_programacion_web;

SELECT * FROM comprobante;

INSERT INTO comprobante
(idcomprobante, numero_comprobante, estado, total, fecha,
 cliente_idcliente, usuario_idusuario)
VALUES
(1, 'MAT-000301', 'Cancelado', 50.00, '2026-11-01', 1, 1),
(2, 'MAT-000302', 'Cancelado', 80.00, '2026-11-02', 2, 2),
(3, 'MAT-000303', 'Pendiente', 250.00, '2026-11-03', 3, 2),
(4, 'MAT-000304', 'Cancelado', 130.00, '2026-11-04', 4, 1),
(5, 'MAT-000305', 'Pendiente', 300.00, '2026-11-05', 5, 2),
(6, 'MAT-000306', 'Cancelado', 150.00, '2026-11-06', 6, 1),
(7, 'MAT-000307', 'Cancelado', 120.00, '2026-11-07', 7, 2),
(8, 'MAT-000308', 'Pendiente', 90.00, '2026-11-08', 8, 2);


-- ============================================================
-- 5. TABLA: DETALLE_COMPROBANTE
-- Cada detalle relaciona un comprobante con un servicio.
-- importe = cantidad * precio_unitario
-- ============================================================

INSERT INTO detalle_comprobante
(iddetalle_comprobante, cantidad, precio_unitario, importe,
 comprobante_idcomprobante, servicio_idservicio)
VALUES

-- Comprobante MAT-000301
(1, 1, 50.00, 50.00, 1, 1),

-- Comprobante MAT-000302
(2, 1, 80.00, 80.00, 2, 2),

-- Comprobante MAT-000303
(3, 1, 250.00, 250.00, 3, 3),

-- Comprobante MAT-000304
(4, 1, 130.00, 130.00, 4, 15),

-- Comprobante MAT-000305
(5, 1, 300.00, 300.00, 5, 9),

-- Comprobante MAT-000306
(6, 1, 80.00, 80.00, 6, 19),
(7, 1, 70.00, 70.00, 6, 21),

-- Comprobante MAT-000307
(8, 1, 120.00, 120.00, 7, 24),

-- Comprobante MAT-000308
(9, 1, 90.00, 90.00, 8, 25);

COMMIT;


-- ============================================================
-- 6. CONSULTAS PARA COMPROBAR LOS DATOS
-- ============================================================

-- Ver clientes
SELECT * FROM cliente;

-- Ver usuarios
SELECT * FROM usuario;

-- Ver catalogo de servicios
SELECT * FROM servicio;

-- Ver comprobantes
SELECT * FROM comprobante;

-- Ver detalles de comprobantes
SELECT * FROM detalle_comprobante;


-- ============================================================
-- 7. CONSULTA GENERAL: COMPROBANTES CON SUS DETALLES
-- ============================================================

SELECT
    c.numero_comprobante,
    c.fecha,
    cl.nombre AS cliente,
    cl.dni,
    s.nombre_servicio,
    d.cantidad,
    d.precio_unitario,
    d.importe,
    c.total,
    c.estado,
    u.nombre_usuario AS registrado_por
FROM comprobante c
INNER JOIN cliente cl
    ON c.cliente_idcliente = cl.idcliente
INNER JOIN usuario u
    ON c.usuario_idusuario = u.idusuario
INNER JOIN detalle_comprobante d
    ON c.idcomprobante = d.comprobante_idcomprobante
INNER JOIN servicio s
    ON d.servicio_idservicio = s.idservicio
ORDER BY c.idcomprobante, d.iddetalle_comprobante;


-- ============================================================
-- 8. TOTAL DE INGRESOS POR ESTADO
-- ============================================================

SELECT
    estado,
    COUNT(*) AS cantidad_comprobantes,
    SUM(total) AS total_soles
FROM comprobante
GROUP BY estado;


-- ============================================================
-- 9. SERVICIOS MAS REGISTRADOS
-- ============================================================

SELECT
    s.nombre_servicio,
    SUM(d.cantidad) AS unidades_registradas,
    SUM(d.importe) AS total_recaudado
FROM servicio s
INNER JOIN detalle_comprobante d
    ON s.idservicio = d.servicio_idservicio
GROUP BY s.idservicio, s.nombre_servicio
ORDER BY unidades_registradas DESC;

















