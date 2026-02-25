# Configuração de Roles no Banco de Dados

Este documento explica como garantir que as roles sejam criadas e configuradas corretamente no banco de dados PostgreSQL.

## 📋 Estrutura das Tabelas

O sistema de roles utiliza três tabelas:

1. **roles**: Armazena as roles disponíveis
2. **users**: Armazena os usuários
3. **user_roles**: Tabela de relacionamento Many-to-Many entre users e roles

## 🚀 Configuração Automática

### Opção 1: Hibernate Auto-Create (Recomendado)

O Hibernate cria automaticamente as tabelas quando você inicia a aplicação Spring Boot pela primeira vez com:

```properties
spring.jpa.hibernate.ddl-auto=update
```

O `DataInitializer` cria automaticamente:
- Tabela `roles` com as roles `ROLE_USER` e `ROLE_ADMIN`
- Tabela `user_roles` para relacionamento
- Atribui roles aos usuários padrão (`admin` e `user`)

### Opção 2: Script SQL Manual

Se preferir criar manualmente, execute os scripts na ordem:

1. **Criar banco de dados:**
   ```bash
   psql -U postgres
   CREATE DATABASE monitoria_db;
   \c monitoria_db;
   ```

2. **Criar roles:**
   ```bash
   psql -U postgres -d monitoria_db -f database/create_roles.sql
   ```

3. **Verificar:**
   ```bash
   psql -U postgres -d monitoria_db -f database/verify_roles.sql
   ```

## 📝 Scripts Disponíveis

### `create_roles.sql`
Cria as tabelas `roles` e `user_roles` e insere as roles básicas.

**Uso:**
```bash
psql -U postgres -d monitoria_db -f database/create_roles.sql
```

### `migrate_roles.sql`
Adiciona roles aos usuários existentes que não têm roles atribuídas.

**Uso:**
```bash
psql -U postgres -d monitoria_db -f database/migrate_roles.sql
```

**Quando usar:**
- Se você já tem usuários no banco e precisa adicionar roles
- Após migrar de um sistema sem roles para um com roles

### `verify_roles.sql`
Verifica o estado atual das roles e relacionamentos no banco.

**Uso:**
```bash
psql -U postgres -d monitoria_db -f database/verify_roles.sql
```

**O que verifica:**
- Se as roles estão cadastradas
- Quais usuários têm quais roles
- Se há usuários sem roles
- Se o usuário admin tem ROLE_ADMIN

## 🔍 Verificar Manualmente

### Ver todas as roles:
```sql
SELECT * FROM roles;
```

### Ver usuários e suas roles:
```sql
SELECT 
    u.username,
    u.email,
    STRING_AGG(r.name, ', ') as roles
FROM users u
LEFT JOIN user_roles ur ON u.id = ur.user_id
LEFT JOIN roles r ON ur.role_id = r.id
GROUP BY u.id, u.username, u.email;
```

### Verificar se um usuário específico tem uma role:
```sql
SELECT 
    u.username,
    r.name as role
FROM users u
JOIN user_roles ur ON u.id = ur.user_id
JOIN roles r ON ur.role_id = r.id
WHERE u.username = 'admin';
```

## ⚠️ Troubleshooting

### Problema: Roles não estão sendo criadas

**Solução 1:** Verifique se o `DataInitializer` está sendo executado:
- Procure por mensagens no console: "Role 'ROLE_USER' criada com sucesso!"
- Se não aparecer, verifique se a classe está anotada com `@Component`

**Solução 2:** Execute o script SQL manualmente:
```bash
psql -U postgres -d monitoria_db -f database/create_roles.sql
```

### Problema: Usuários não têm roles

**Solução:** Execute o script de migração:
```bash
psql -U postgres -d monitoria_db -f database/migrate_roles.sql
```

### Problema: Tabela user_roles não existe

**Solução:** O Hibernate deve criar automaticamente. Se não criou:
1. Verifique `spring.jpa.hibernate.ddl-auto=update` no `application.properties`
2. Execute o script `create_roles.sql` manualmente

## 🔐 Roles Padrão

- **ROLE_USER**: Atribuída automaticamente a todos os novos usuários registrados
- **ROLE_ADMIN**: Atribuída apenas ao usuário `admin` (criado pelo DataInitializer)

## 📊 Estrutura Esperada

Após a configuração correta, você deve ter:

```
roles:
  id | name
  ---|------------
  1  | ROLE_USER
  2  | ROLE_ADMIN

user_roles:
  user_id | role_id
  --------|--------
  1       | 1      (admin tem ROLE_USER)
  1       | 2      (admin tem ROLE_ADMIN)
  2       | 1      (user tem ROLE_USER)
```

## 🎯 Próximos Passos

1. Execute `verify_roles.sql` para verificar o estado atual
2. Se necessário, execute `migrate_roles.sql` para corrigir usuários sem roles
3. Teste o sistema fazendo login e verificando se as roles estão no token JWT

