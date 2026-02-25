# Configuração do Banco de Dados PostgreSQL

## Instalação do PostgreSQL

### Windows
1. Baixe o instalador em: https://www.postgresql.org/download/windows/
2. Execute o instalador e siga as instruções
3. Anote a senha do usuário `postgres` que você configurou

### Linux (Ubuntu/Debian)
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

### macOS
```bash
brew install postgresql
brew services start postgresql
```

## Configuração Inicial

1. Acesse o PostgreSQL:
   ```bash
   # Windows (via pgAdmin ou linha de comando)
   psql -U postgres
   
   # Linux/macOS
   sudo -u postgres psql
   ```

2. Execute o script de setup:
   ```sql
   \i database/setup.sql
   ```
   
   Ou execute manualmente:
   ```sql
   CREATE DATABASE monitoria_db;
   ```

3. Configure as credenciais no `application.properties`:
   ```properties
   spring.datasource.url=jdbc:postgresql://localhost:5432/monitoria_db
   spring.datasource.username=postgres
   spring.datasource.password=sua_senha_aqui
   ```

## Verificar Conexão

Após iniciar a aplicação Spring Boot, você pode verificar se a conexão está funcionando:

```sql
\c monitoria_db
\dt
```

Você deve ver a tabela `users` criada automaticamente pelo Hibernate.

## Usuários Padrão

A aplicação cria automaticamente dois usuários ao iniciar:
- `admin` / `admin123`
- `user` / `user123`

Você pode verificar no banco:
```sql
SELECT username, email FROM users;
```

