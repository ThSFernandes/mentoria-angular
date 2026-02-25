# Serviço de Autenticação Spring Boot

Backend Spring Boot com Spring Security, JWT e PostgreSQL para autenticação do frontend Angular.

## 📋 Pré-requisitos

- Java 17 ou superior
- Maven 3.6+
- PostgreSQL 12+
- IDE (IntelliJ IDEA, Eclipse, VS Code)

## 🗄️ Configuração do Banco de Dados

1. Instale o PostgreSQL se ainda não tiver instalado
2. Crie o banco de dados:

```sql
CREATE DATABASE monitoria_db;
```

3. Configure as credenciais no arquivo `src/main/resources/application.properties`:
   - `spring.datasource.username=postgres`
   - `spring.datasource.password=sua_senha`

## 🚀 Como Executar

### Opção 1: Usando Maven

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

### Opção 2: Usando IDE

1. Importe o projeto como projeto Maven
2. Execute a classe `AuthApplication.java`

A aplicação estará rodando em: `http://localhost:8080`

## 📡 Endpoints da API

### POST /api/auth/login
Autentica um usuário e retorna um token JWT.

**Request Body:**
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Response (200 OK):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "username": "admin",
    "email": "admin@formula1.com"
  }
}
```

### GET /api/auth/validate
Valida um token JWT.

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "authenticated": true,
  "user": {
    "username": "admin",
    "email": "admin@formula1.com"
  }
}
```

### GET /api/auth/me
Retorna informações do usuário autenticado.

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "username": "admin",
  "email": "admin@formula1.com"
}
```

## 👤 Usuários Padrão

O sistema cria automaticamente dois usuários ao iniciar:

- **Username:** `admin` | **Password:** `admin123`
- **Username:** `user` | **Password:** `user123`

## 🔧 Configuração do Frontend Angular

Atualize o `auth.service.ts` no frontend para fazer chamadas HTTP reais:

```typescript
login(username: string, password: string): Observable<boolean> {
  return this.http.post<LoginResponse>('http://localhost:8080/api/auth/login', {
    username,
    password
  }).pipe(
    map(response => {
      localStorage.setItem('auth_token', response.token);
      localStorage.setItem('current_user', JSON.stringify(response.user));
      this.isAuthenticatedSubject.next(true);
      this.currentUserSubject.next(response.user);
      return true;
    }),
    catchError(() => {
      return of(false);
    })
  );
}
```

E adicione um interceptor HTTP para incluir o token nas requisições:

```typescript
// http.interceptor.ts
intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
  const token = localStorage.getItem('auth_token');
  if (token) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }
  return next.handle(req);
}
```

## 🔐 Segurança

- Senhas são criptografadas usando BCrypt
- Tokens JWT com expiração de 24 horas
- CORS configurado para `http://localhost:4200` (Angular)
- Validação de entrada com Bean Validation

## 📝 Estrutura do Projeto

```
backend/
├── src/
│   ├── main/
│   │   ├── java/com/monitoria/auth/
│   │   │   ├── config/          # Configurações (Security, CORS)
│   │   │   ├── controller/      # Controllers REST
│   │   │   ├── dto/             # Data Transfer Objects
│   │   │   ├── entity/          # Entidades JPA
│   │   │   ├── repository/      # Repositórios JPA
│   │   │   ├── service/         # Lógica de negócio
│   │   │   └── util/            # Utilitários (JWT)
│   │   └── resources/
│   │       └── application.properties
│   └── test/                    # Testes
└── pom.xml
```

## 🛠️ Tecnologias Utilizadas

- Spring Boot 3.2.0
- Spring Security
- Spring Data JPA
- PostgreSQL
- JWT (jjwt 0.12.3)
- Lombok
- Maven

## 📄 Licença

Este projeto é parte do sistema de monitoria.

