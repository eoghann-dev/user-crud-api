# User CRUD API

A Node.js and Express project scaffold for a MongoDB-backed user CRUD API.

<!-- TODO: add screenshot/GIF -->

## Problem it solves

The project is intended to provide API consumers with a simple way to manage user records using validated input and clear HTTP responses. The initial scaffold sets up the application structure, database connection, and development checks.

## Current features

- Express application and MongoDB/Mongoose connection scaffold.
- Environment-based configuration with `dotenv`.
- Jest/Supertest test tooling, ESLint, and Prettier commands.

## Tech stack

- Node.js with Express
- MongoDB with Mongoose
- Jest and Supertest
- ESLint and Prettier

## Getting started

### Prerequisites

- Node.js
- npm
- MongoDB, either local or hosted

### Install

```bash
npm install
```

### Configure environment

Create a `.env` file in the project root using `.env.example` as a template:

```env
MONGO_URI=mongodb://127.0.0.1:27017/user-crud-api
PORT=8080
```

Use your database provider's URI if MongoDB is hosted. Keep credentials in `.env`; do not commit that file.

### Run

`TODO: add an npm start script and document the start command.`

### Test and code checks

```bash
npm run test
npm run lint
npm run format
```

Use `npm run format` to format files. It may modify files in the project.

## Project structure

```text
src/
  config/
  controllers/
  models/
  routes/
tests/
postman/
docs/
  specs/
```

## Architecture

Express exposes the API, route handlers call controllers, and Mongoose provides MongoDB persistence through the User model. The Postman collection is intended for manual API checks. See [architecture details](docs/specs/architecture.md).

## Roadmap

- Create users through the API.
- Read users through the API.
- Update users through the API.
- Delete users through the API.
- Verify CRUD operations with Postman.
