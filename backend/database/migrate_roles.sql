-- Script de migração para adicionar roles aos usuários existentes
-- Execute este script se você já tem usuários no banco e precisa adicionar roles

-- Conectar ao banco de dados
-- \c monitoria_db;

-- Garantir que as roles existem
INSERT INTO roles (name) VALUES ('ROLE_USER')
ON CONFLICT (name) DO NOTHING;

INSERT INTO roles (name) VALUES ('ROLE_ADMIN')
ON CONFLICT (name) DO NOTHING;

-- Obter IDs das roles
DO $$
DECLARE
    role_user_id BIGINT;
    role_admin_id BIGINT;
BEGIN
    -- Obter ID da role USER
    SELECT id INTO role_user_id FROM roles WHERE name = 'ROLE_USER';
    
    -- Obter ID da role ADMIN
    SELECT id INTO role_admin_id FROM roles WHERE name = 'ROLE_ADMIN';
    
    -- Atribuir ROLE_USER a todos os usuários que não têm roles
    INSERT INTO user_roles (user_id, role_id)
    SELECT u.id, role_user_id
    FROM users u
    WHERE NOT EXISTS (
        SELECT 1 FROM user_roles ur WHERE ur.user_id = u.id
    )
    ON CONFLICT DO NOTHING;
    
    -- Atribuir ROLE_ADMIN ao usuário 'admin' se existir
    INSERT INTO user_roles (user_id, role_id)
    SELECT u.id, role_admin_id
    FROM users u
    WHERE u.username = 'admin'
    AND NOT EXISTS (
        SELECT 1 FROM user_roles ur 
        WHERE ur.user_id = u.id AND ur.role_id = role_admin_id
    )
    ON CONFLICT DO NOTHING;
    
    RAISE NOTICE 'Roles atribuídas com sucesso!';
END $$;

-- Verificar usuários e suas roles
SELECT 
    u.id,
    u.username,
    u.email,
    STRING_AGG(r.name, ', ') as roles
FROM users u
LEFT JOIN user_roles ur ON u.id = ur.user_id
LEFT JOIN roles r ON ur.role_id = r.id
GROUP BY u.id, u.username, u.email
ORDER BY u.username;

