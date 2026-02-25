-- Script para verificar se as roles estão configuradas corretamente no banco
-- Execute este script para verificar o estado atual das roles e usuários

-- Conectar ao banco de dados
-- \c monitoria_db;

-- Verificar se a tabela roles existe e quais roles estão cadastradas
SELECT '=== ROLES CADASTRADAS ===' as info;
SELECT id, name FROM roles ORDER BY id;

-- Verificar se a tabela user_roles existe
SELECT '=== RELACIONAMENTOS USER-ROLES ===' as info;
SELECT 
    u.id as user_id,
    u.username,
    r.id as role_id,
    r.name as role_name
FROM users u
LEFT JOIN user_roles ur ON u.id = ur.user_id
LEFT JOIN roles r ON ur.role_id = r.id
ORDER BY u.username, r.name;

-- Resumo: Usuários e suas roles
SELECT '=== RESUMO: USUÁRIOS E SUAS ROLES ===' as info;
SELECT 
    u.username,
    u.email,
    COALESCE(STRING_AGG(r.name, ', '), 'SEM ROLES') as roles,
    COUNT(ur.role_id) as total_roles
FROM users u
LEFT JOIN user_roles ur ON u.id = ur.user_id
LEFT JOIN roles r ON ur.role_id = r.id
GROUP BY u.id, u.username, u.email
ORDER BY u.username;

-- Verificar usuários sem roles (devem ter pelo menos ROLE_USER)
SELECT '=== USUÁRIOS SEM ROLES (ATENÇÃO!) ===' as info;
SELECT 
    u.id,
    u.username,
    u.email
FROM users u
WHERE NOT EXISTS (
    SELECT 1 FROM user_roles ur WHERE ur.user_id = u.id
);

-- Verificar se o usuário admin tem ROLE_ADMIN
SELECT '=== VERIFICAÇÃO DO USUÁRIO ADMIN ===' as info;
SELECT 
    u.username,
    CASE 
        WHEN EXISTS (
            SELECT 1 FROM user_roles ur 
            JOIN roles r ON ur.role_id = r.id 
            WHERE ur.user_id = u.id AND r.name = 'ROLE_ADMIN'
        ) THEN 'SIM - Tem ROLE_ADMIN'
        ELSE 'NÃO - Não tem ROLE_ADMIN'
    END as tem_role_admin
FROM users u
WHERE u.username = 'admin';

