# Library Management System

A RESTful API built with **NestJS**, **TypeORM**, and **MySQL** for managing books, borrowers, and the borrowing process.

---

## Requirements

- Node.js v18+
- MySQL (running locally or via Docker)
- npm

---

## Setup

### 1. Clone & install dependencies

```bash
git clone <your-repo-url>
cd library-system
npm install
```

### 2. Create the database

Connect to your MySQL server and run:

```sql
CREATE DATABASE library_management_sys;
```

### 3. Configure the database connection

The connection is defined in `src/database/database.providers.ts`. By default it connects to:

| Setting  | Value                   |
|----------|-------------------------|
| Host     | localhost               |
| Port     | 3306                    |
| Username | root                    |
| Password | _(empty)_               |
| Database | library_management_sys  |

Update those values to match your environment if needed.

### 4. Run database migrations

```bash
# Generate migration from entities
npm run migration:generate --name=InitSchema

# Apply migration to database
npm run migration:run
```

---

## Running the app

```bash
# Development (watch mode)
npm run start:dev

# Standard start
npm run start

# Production
npm run start:prod
```

The app will start on **http://localhost:3000**

---

## API Documentation (Swagger)

Open your browser and go to:

```
http://localhost:3000/docs
```

Swagger lists all available endpoints with request/response schemas.

For protected endpoints click **Authorize** in Swagger and enter:

| Field    | Value  |
|----------|--------|
| Username | admin  |
| Password | admin  |

> The `admin` user is automatically created in the database on first startup.

---

## API Endpoints

### Auth
| Method | Endpoint      | Description              | Auth required |
|--------|---------------|--------------------------|---------------|
| POST   | /auth/login   | Login and verify creds   | No            |

### Books
| Method | Endpoint          | Description                         | Auth required |
|--------|-------------------|-------------------------------------|---------------|
| GET    | /book             | List all books                      | No            |
| GET    | /book/search      | Search by title, author, or ISBN    | No            |
| GET    | /book/:id         | Get a book by ID                    | No            |
| POST   | /book             | Add a new book                      | No            |
| PUT    | /book/:id         | Update a book                       | No            |
| DELETE | /book/:id         | Delete a book                       | No            |

### Borrowers
| Method | Endpoint           | Description             | Auth required |
|--------|--------------------|-------------------------|---------------|
| GET    | /borrower          | List all borrowers      | Yes           |
| GET    | /borrower/:id      | Get a borrower by ID    | Yes           |
| POST   | /borrower          | Register a borrower     | Yes           |
| PUT    | /borrower/:id      | Update a borrower       | Yes           |
| DELETE | /borrower/:id      | Delete a borrower       | Yes           |

### Borrowing Process
| Method | Endpoint                            | Description                              | Auth required |
|--------|-------------------------------------|------------------------------------------|---------------|
| POST   | /borrow/checkout                    | Check out a book (14-day due date)       | Yes           |
| PUT    | /borrow/return/:id                  | Return a borrowed book                   | Yes           |
| GET    | /borrow/current/:borrowerId         | Books a borrower currently has           | Yes           |
| GET    | /borrow/history/:borrowerId         | Full borrow history for a borrower       | Yes           |
| GET    | /borrow/overdue                     | List all overdue borrows                 | Yes           |
| GET    | /borrow/report?from=&to=&format=    | Analytics report (json / csv / xlsx)     | Yes           |
| GET    | /borrow/export/overdue-last-month   | Export last month's overdue borrows      | Yes           |
| GET    | /borrow/export/all-last-month       | Export all borrows from last month       | Yes           |

> Export endpoints accept `?format=csv` or `?format=xlsx` (default: xlsx).

---

## Authentication

Protected routes use **HTTP Basic Auth**.

Default credentials:

```
Username: admin
Password: admin
```

These are seeded automatically to the database on first startup. The password is stored hashed (bcryptjs).

---

## Rate Limiting

The following endpoints are rate-limited to **10 requests per 60 seconds** per client:

- `POST /borrow/checkout`
- `GET /borrow/report`

All other endpoints share a global limit of **100 requests per 60 seconds**.

---

## Running Tests

```bash
# Unit tests
npm run test

# Test coverage
npm run test:cov

# End-to-end tests
npm run test:e2e
```

---

## Migration Commands

```bash
# Generate a new migration
npm run migration:generate --name=<MigrationName>

# Run pending migrations
npm run migration:run

# Revert the last migration
npm run migration:revert

# Show migration status
npm run migration:show
```

---

## Tech Stack

- **Runtime**: Node.js
- **Framework**: NestJS
- **Database**: MySQL
- **ORM**: TypeORM
- **Auth**: Passport.js (HTTP Basic)
- **Validation**: class-validator
- **API Docs**: Swagger / OpenAPI
- **Export**: ExcelJS (CSV & XLSX)

