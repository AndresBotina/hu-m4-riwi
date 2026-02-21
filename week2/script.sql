Modelo relacional de - Diseño y consulta de un sistema académico en SQL

CREATE DATABASE gestion_academica_universidad;
USE gestion_academica_universidad;


CREATE TABLE estudiantes (
    id_estudiante INT AUTO_INCREMENT PRIMARY KEY,
    nombre_completo VARCHAR(100) NOT NULL,
    correo_electronico VARCHAR(100) UNIQUE NOT NULL,
    genero CHAR(1),
    identificacion VARCHAR(20) UNIQUE NOT NULL,
    carrera VARCHAR(100) NOT NULL,
    fecha_nacimiento DATE,
    fecha_ingreso DATE NOT NULL);

CREATE TABLE docentes (
    id_docente INT AUTO_INCREMENT PRIMARY KEY,
    nombre_completo VARCHAR(100) NOT NULL,
    correo_institucional VARCHAR(100) UNIQUE NOT NULL,
    departamento_academico VARCHAR(100),
    anios_experiencia INT CHECK (anios_experiencia >= 0));


CREATE TABLE cursos (
    id_curso INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    codigo VARCHAR(20) UNIQUE NOT NULL,
    creditos INT CHECK (creditos > 0),
    semestre INT CHECK (semestre >= 1),
    id_docente INT,
    FOREIGN KEY (id_docente) REFERENCES docentes(id_docente)
        ON DELETE SET NULL);


CREATE TABLE inscripciones (
    id_inscripcion INT AUTO_INCREMENT PRIMARY KEY,
    id_estudiante INT NOT NULL,
    id_curso INT NOT NULL,
    fecha_inscripcion DATE,
    calificacion_final DECIMAL(4,2) CHECK (calificacion_final BETWEEN 0 AND 5),
    FOREIGN KEY (id_estudiante) REFERENCES estudiantes(id_estudiante)
     ON DELETE CASCADE,
    FOREIGN KEY (id_curso) REFERENCES cursos(id_curso)
    ON DELETE CASCADE);



INSERT INTO estudiantes (nombre_completo, correo_electronico, genero, identificacion, carrera, fecha_ingreso)
VALUES
('Ana Torres','ana@uni.edu','F','1001','Ingeniería','2023-01-15'),
('Luis Perez','luis@uni.edu','M','1002','Derecho','2022-02-10'),
('Carlos Ruiz','carlos@uni.edu','M','1003','Medicina','2023-03-05'),
('Sofia Gomez','sofia@uni.edu','F','1004','Ingeniería','2021-08-20'),
('Elena Mora','elena@uni.edu','F','1005','Arquitectura','2022-07-12');


INSERT INTO docentes (nombre_completo, correo_institucional, departamento_academico, anios_experiencia)
VALUES
('Dr. Ramírez','ramirez@uni.edu','Ingeniería',10),
('Dra. López','lopez@uni.edu','Salud',8),
('Ing. Castro','castro@uni.edu','Arquitectura',4);


INSERT INTO cursos (nombre, codigo, creditos, semestre, id_docente)
VALUES
('Programación','INF101',3,1,1),
('Estructuras de Datos','INF201',4,2,1),
('Anatomía','MED101',3,1,2),
('Diseño Arquitectónico','ARQ101',3,2,3);


INSERT INTO inscripciones (id_estudiante,id_curso,fecha_inscripcion,calificacion_final)
VALUES
(1,1,'2024-02-01',4.5),
(1,2,'2024-02-01',4.0),
(2,1,'2024-02-02',3.5),
(3,3,'2024-02-03',4.7),
(4,1,'2024-02-01',4.2),
(4,2,'2024-02-01',4.3),
(5,4,'2024-02-04',3.8),
(2,4,'2024-02-04',3.9);


CONSULTAS


SELECT e.nombre_completo, c.nombre
FROM estudiantes e
JOIN inscripciones i ON e.id_estudiante = i.id_estudiante
JOIN cursos c ON i.id_curso = c.id_curso;





SELECT c.nombre, d.nombre_completo
FROM cursos c
JOIN docentes d ON c.id_docente = d.id_docente
WHERE d.anios_experiencia > 5;


SELECT c.nombre, AVG(i.calificacion_final) AS promedio
FROM cursos c
JOIN inscripciones i ON c.id_curso = i.id_curso
GROUP BY c.nombre;


SELECT id_estudiante, COUNT(*) total
FROM inscripciones
GROUP BY id_estudiante
HAVING COUNT(*) > 1;


ALTER TABLE estudiantes
ADD estado_academico VARCHAR(20);


DELETE FROM docentes WHERE id_docente = 1;


SELECT id_curso, COUNT(*) total
FROM inscripciones
GROUP BY id_curso
HAVING COUNT(*) > 2;



SELECT id_estudiante
FROM inscripciones
GROUP BY id_estudiante
HAVING AVG(calificacion_final) >
      (SELECT AVG(calificacion_final) FROM inscripciones);


SELECT DISTINCT carrera
FROM estudiantes
WHERE id_estudiante IN (
    SELECT i.id_estudiante
    FROM inscripciones i
    JOIN cursos c ON i.id_curso = c.id_curso
    WHERE c.semestre >= 2);
SELECT
    ROUND(AVG(calificacion_final),2) promedio_general,
    MAX(calificacion_final) maxima,
    MIN(calificacion_final) minima,
    COUNT(*) total_registros
FROM inscripciones;



CREATE VIEW vista_historial_academico AS
SELECT
    e.nombre_completo AS estudiante,
    c.nombre AS curso,
    d.nombre_completo AS docente,
    c.semestre,
    i.calificacion_final
FROM inscripciones i
JOIN estudiantes e ON i.id_estudiante = e.id_estudiante
JOIN cursos c ON i.id_curso = c.id_curso
JOIN docentes d ON c.id_docente = d.id_docente;



CREATE ROLE revisor_academico;

GRANT SELECT ON vista_historial_academico TO revisor_academico;

REVOKE INSERT, UPDATE, DELETE ON inscripciones FROM revisor_academico;


START TRANSACTION;

UPDATE inscripciones
SET calificacion_final = 5
WHERE id_inscripcion = 1;

SAVEPOINT cambio1;

UPDATE inscripciones
SET calificacion_final = 2
WHERE id_inscripcion = 2;

ROLLBACK TO cambio1;

COMMIT;


