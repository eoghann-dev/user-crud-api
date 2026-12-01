# User CRUD API

A REST API for creating, reading, updating, and deleting user records.

<!-- TODO: add screenshot/GIF -->

## Problem it solves

API consumers need a simple way to manage user records with validated input and clear HTTP responses. This project provides basic user CRUD endpoints for Node.js applications and API testing.

## Tech stack

- Node.js
- Express
- MongoDB
- Mongoose
- Postman

## Getting started

### Prerequisites

- Node.js
- npm
- MongoDB

### Install

```bash
npm install
```

### Environment variables

`TODO: document the MongoDB and server environment variable names and a safe .env.example.`

### Run

`TODO: add the run command from package.json scripts once configured.`

### Test

`TODO: add the test command from package.json scripts once configured.`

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

Express exposes the REST endpoints, while Mongoose maps requests to the MongoDB-backed `User` model. Each user requires a `name` and a unique `email`. Requests are handled through routes and controllers, and Postman is used for manual endpoint checks. See [architecture details](docs/specs/architecture.md).

## Roadmap

- Scaffold the API project.
- Create users through the API.
- Read users through the API.
- Update users through the API.
- Delete users through the API.
- Verify CRUD operations with Postman.
