-- Script de configuração do banco de dados PostgreSQL
-- Execute este script como superusuário (postgres)

-- Criar banco de dados
CREATE DATABASE monitoria_db;

-- Conectar ao banco de dados
\c monitoria_db;

-- Criar usuário (opcional, se não quiser usar o usuário padrão postgres)
-- CREATE USER monitoria_user WITH PASSWORD 'sua_senha_aqui';
-- GRANT ALL PRIVILEGES ON DATABASE monitoria_db TO monitoria_user;

-- A tabela 'users' será criada automaticamente pelo Hibernate
-- quando a aplicação Spring Boot iniciar pela primeira vez

