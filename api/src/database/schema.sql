CREATE DATABASE roomManager;

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE status (
    id_status UUID NOT NULL UNIQUE DEFAULT uuid_generate_v4(),
    codigo VARCHAR(50) NOT NULL UNIQUE,
    descricao VARCHAR(255) NOT NULL
);

CREATE TABLE usuario (
    id_usuario UUID NOT NULL UNIQUE DEFAULT uuid_generate_v4(),
    nome VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    telefone VARCHAR(20),
    tipo_usuario VARCHAR(50) NOT NULL
);

CREATE TABLE sala (
    id_sala UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nome VARCHAR(100) NOT NULL,
    capacidade INTEGER NOT NULL,
    id_status UUID NOT NULL,

    CONSTRAINT fk_sala_status FOREIGN KEY(id_status) REFERENCES status(id_status)
);

CREATE TABLE reserva (
    id_reserva UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    data_inicio TIMESTAMP NOT NULL,
    data_fim TIMESTAMP NOT NULL,
    id_sala UUID NOT NULL,
    id_usuario UUID NOT NULL,
    id_status UUID NOT NULL,

    CONSTRAINT fk_reserva_sala FOREIGN KEY(id_sala) REFERENCES sala(id_sala),

    CONSTRAINT fk_reserva_usuario FOREIGN KEY(id_usuario) REFERENCES usuario(id_usuario),

    CONSTRAINT fk_reserva_status FOREIGN KEY(id_status) REFERENCES status(id_status)
);
