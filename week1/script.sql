
1

CREATE DATABASE VidaSana; 
USE VidaSana; 
 
CREATE TABLE Especialidades ( 
    id_especialidad INT AUTO_INCREMENT PRIMARY KEY, 
    nombre VARCHAR(50) NOT NULL 
); 
 
CREATE TABLE Pacientes ( 
    id_paciente INT AUTO_INCREMENT PRIMARY KEY, 
    nombre VARCHAR(50) NOT NULL, 
    apellido VARCHAR(50) NOT NULL, 
    fecha_nacimiento DATE, 
    telefono VARCHAR(15), 
    email VARCHAR(100) UNIQUE 
); 
 
CREATE TABLE Medicos ( 
    id_medico INT AUTO_INCREMENT PRIMARY KEY, 
    nombre VARCHAR(50) NOT NULL, 
    apellido VARCHAR(50) NOT NULL, 
    id_especialidad INT NOT NULL, 
    telefono VARCHAR(15), 
    email VARCHAR(100) UNIQUE, 
    FOREIGN KEY (id_especialidad) REFERENCES Especialidades(id_especialidad) 
); 
 
CREATE TABLE Citas ( 
    id_cita INT AUTO_INCREMENT PRIMARY KEY, 
    id_paciente INT NOT NULL,  
    id_medico INT NOT NULL,   
    fecha DATETIME NOT NULL, 
    motivo VARCHAR(200),  
    FOREIGN KEY (id_paciente) REFERENCES Pacientes(id_paciente), 
    FOREIGN KEY (id_medico) REFERENCES Medicos(id_medico) 
); 
 
CREATE TABLE Diagnosticos ( 
    id_diagnostico INT AUTO_INCREMENT PRIMARY KEY, 
    id_cita INT NOT NULL UNIQUE, 
    descripcion TEXT NOT NULL, 
    tratamiento TEXT, 
    FOREIGN KEY (id_cita) REFERENCES Citas(id_cita) 
); 
 
 