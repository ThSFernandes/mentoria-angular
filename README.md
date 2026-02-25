## Sistema de Monitoria – Frontend Angular & Backend Spring Boot

Aplicação web para gerenciamento de monitoria, composta por um **frontend Angular** e um **backend Spring Boot** com autenticação via **JWT** e persistência em **PostgreSQL**.

---

### Visão Geral da Arquitetura

- **Frontend (`front/`)**
  - Angular (SPA)
  - Consome a API REST do backend via HTTP
  - Utiliza `AuthService` e interceptor HTTP para gerenciar token JWT
- **Backend (`backend/`)**
  - Spring Boot 3 (Java 17+)
  - Spring Security + JWT para autenticação e autorização
  - Spring Data JPA com PostgreSQL
  - Inicialização de usuários e roles padrão (`admin`/`user`)
- **Banco de Dados**
  - PostgreSQL (`monitoria_db`)
  - Scripts SQL auxiliares em `backend/database/` para criação e verificação de roles

---

### Tecnologias Principais

- **Frontend**
  - Angular
  - TypeScript, HTML, SCSS
- **Backend**
  - Java 17+
  - Spring Boot, Spring Security, Spring Data JPA
  - JWT
  - Lombok
  - Maven
- **Banco de Dados**
  - PostgreSQL 12+

---

### Estrutura do Projeto

```text
projeto-monitoria/
├── backend/              # API REST Spring Boot (autenticação, regras de negócio)
│   ├── src/main/java/com/monitoria/auth/
│   ├── src/main/resources/
│   ├── database/         # Scripts SQL (setup, roles, migrações)
│   └── pom.xml
├── front/                # Aplicação Angular
│   ├── src/app/          # Componentes, serviços, guards, interceptors
│   ├── src/assets/
│   ├── angular.json
│   ├── package.json
│   └── venv/             # Virtualenv Python (auxiliar / desenvolvimento)
└── README.md             # Este arquivo
```

---

### Pré‑requisitos

- **Geral**
  - Git
  - Node.js (versão compatível com o Angular usado no projeto)
  - npm
- **Backend**
  - Java 17 ou superior
  - Maven 3.6+
  - PostgreSQL 12+
- **Frontend**
  - Angular CLI instalada globalmente (opcional, mas recomendado):

```bash
npm install -g @angular/cli
```

---

### Configuração do Banco de Dados (PostgreSQL)

1. Instale o PostgreSQL (Windows, Linux ou macOS).
2. Crie o banco de dados:

```sql
CREATE DATABASE monitoria_db;
```

3. Configure as credenciais no arquivo `backend/src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/monitoria_db
spring.datasource.username=postgres
spring.datasource.password=sua_senha
```

4. Opcionalmente, utilize os scripts em `backend/database/` para configurar e verificar roles:
   - `setup.sql`
   - `create_roles.sql`
   - `migrate_roles.sql`
   - `verify_roles.sql`

Mais detalhes estão descritos em `backend/database/README.md` e `backend/database/README_ROLES.md`.

---

### Executando o Backend (Spring Boot)

1. Acesse a pasta do backend:

```bash
cd backend
```

2. Compile e execute com Maven:

```bash
mvn clean install
mvn spring-boot:run
```

3. A API ficará disponível em:

```text
http://localhost:8080
```

Endpoints principais (exemplos):
- `POST /api/auth/login` – autenticação e geração de token JWT
- `GET /api/auth/validate` – validação de token
- `GET /api/auth/me` – informações do usuário autenticado

Usuários padrão (configurados na inicialização):
- `admin` / `admin123`
- `user` / `user123`

Mais detalhes em `backend/README.md`.

---

### Executando o Frontend (Angular)

1. Acesse a pasta do frontend:

```bash
cd front
```

2. Instale as dependências:

```bash
npm install
```

3. Inicie o servidor de desenvolvimento:

```bash
npm start
# ou
ng serve
```

4. A aplicação ficará disponível em:

```text
http://localhost:4200
```

Certifique-se de que o backend está rodando em `http://localhost:8080` para que as chamadas de autenticação funcionem corretamente.

---

### Integração Frontend ↔ Backend

- O serviço de autenticação Angular (`AuthService`) consome os endpoints do backend:
  - `POST http://localhost:8080/api/auth/login`
  - `GET http://localhost:8080/api/auth/validate`
- Um **interceptor HTTP** inclui automaticamente o header `Authorization: Bearer <token>` em cada requisição autenticada.
- Recomenda-se centralizar a URL base da API em `src/environments/environment.ts` no frontend:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'
};
```

Mais detalhes de integração em `backend/INTEGRACAO_FRONTEND.md`.

---

### Scripts Úteis

- **Backend**
  - `mvn clean install` – compila e roda testes
  - `mvn spring-boot:run` – sobe a API em modo desenvolvimento
- **Frontend**
  - `npm start` / `ng serve` – roda o frontend em modo desenvolvimento (`http://localhost:4200`)
  - `ng build` – gera build de produção em `front/dist`

---

### Boas Práticas e Convenções

- Código Java organizado por camadas:
  - `config`, `controller`, `dto`, `entity`, `repository`, `service`, `util`
- Uso de **BCrypt** para hashing de senhas.
- Tokens **JWT** com expiração padrão de 24 horas.
- CORS configurado para permitir o frontend (por padrão, `http://localhost:4200`).

---
