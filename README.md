# Internship Task - Task Management System

A robust Task Management System built with [NestJS](https://nestjs.com), [PostgreSQL](https://www.postgresql.org/), and [TypeORM](https://typeorm.io/).

## 🚀 Features

- **User Authentication**: Secure JWT-based auth with Access and Refresh tokens.
- **User Management**: Role-based access control (ADMIN, AUTHOR, USER).
- **Task Management**: CRUD operations with automated ownership checks.
- **Comment System**: Collaborative task commenting with author-level permissions.
- **Swagger Documentation**: Auto-generated API specs.

## 🛠 Project Setup

### 1. Database Initialization

This project uses PostgreSQL. Start the database container using Docker Compose:

```bash
docker-compose up -d
```

### 2. Install Dependencies

The project uses **Yarn PnP** (Plug'n'Play) for optimized dependency management.

```bash
yarn install
```

### 3. Environment Configuration

Create a `.env` file in the root directory. You can use the following default configuration:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=intership_task_user
DB_PASSWORD=FQm78Ds2dP1BtJgveMNdgGodiAyO2L21
DB_DATABASE=intership_task

JWT_ACCESS_SECRET=your_jwt_access_secret
JWT_REFRESH_SECRET=your_jwt_refresh_secret
JWT_ACCESS_EXPIRES_IN=1h
JWT_REFRESH_EXPIRES_IN=7d

PORT=8080
```

### 4. Create Admin User (Seeding)

Run the following command to create the initial administrator account:

```bash
yarn seed
```

_Note: Default credentials are set in `src/seed-admin.ts` (Email: `imangali@gmail.com`, Pass: `admin123`)._

### 5. Start the Application

```bash
# development mode
yarn start:dev
```

## 📖 API Documentation

Once the server is running, explore the interactive documentation at:
👉 **[http://localhost:8080/docs](http://localhost:8080/docs)**

---

## 🧠 Technical Rationale & Justifications

### 🏛 Architecture: Layered & Modular

The project follows the standard NestJS architecture (Modules -> Controllers -> Services).

- **Rationale**: This promotes high cohesion and low coupling. Each feature (User, Task, Comment) is encapsulated in its own module, making the codebase scalable and easier to test.

### 📦 Dependency Management: Yarn PnP Mode

We use Yarn 4 Zero-Installs with PnP.

- **Justification**: PnP eliminates `node_modules`, reducing project size, improving install times, and ensuring that all developers use the exact same dependency graph. It also helps detect missing dependencies that standard `npm` might ignore due to hoisting.

### 🛡 Security: JWT & Refresh Tokens

Implemented a dual-token strategy for authentication.

- **Justification**: Short-lived Access Tokens minimize the risk of token theft, while Refresh Tokens allow for a seamless user experience without frequent logins. Passwords are hashed using **Bcrypt** for industry-standard security.

### 💂 Authorization: Decorators & Guards

Used custom `@Roles` decorators and a global `RolesGuard`.

- **Justification**: Declarative authorization directly on controller endpoints improves readability and ensures that business rules (e.g., "Only ADMINs can delete users") are enforced consistently.

### 🔗 Data Integrity: TypeORM Relations

Tasks and Comments are linked to Users via many-to-one relations.

- **Justification**: This ensures referential integrity at the database level and allows for efficient "join" queries, enabling features like "Get all tasks by user" or "Get author of a comment" without manual filtering.

### 📝 Validation & Documentation

Utilized `class-validator` for DTOs and `@nestjs/swagger` for docs.

- - **Justification**: Validating data at the entry point prevents "garbage in, garbage out" scenarios. Swagger ensures that the API is self-documenting, which is critical for frontend-backend collaboration.
