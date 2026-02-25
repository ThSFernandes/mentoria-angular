-- Script para criar as roles no banco de dados PostgreSQL
-- Execute este script após criar o banco de dados
-- Conecte-se ao banco: \c monitoria_db;

-- Criar tabela de roles se não existir (geralmente criada pelo Hibernate)
CREATE TABLE IF NOT EXISTS roles (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(20) NOT NULL UNIQUE
);

-- Criar tabela de relacionamento user_roles se não existir
CREATE TABLE IF NOT EXISTS user_roles (
    user_id BIGINT NOT NULL,
    role_id BIGINT NOT NULL,
    PRIMARY KEY (user_id, role_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE
);

-- Inserir roles se não existirem
INSERT INTO roles (name) VALUES ('ROLE_USER')
ON CONFLICT (name) DO NOTHING;

INSERT INTO roles (name) VALUES ('ROLE_ADMIN')
ON CONFLICT (name) DO NOTHING;

-- Verificar roles criadas
SELECT * FROM roles;

