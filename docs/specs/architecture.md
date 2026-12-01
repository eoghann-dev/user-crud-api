# Architecture

## Components

- Express exposes the REST endpoints and returns HTTP responses.
- Mongoose provides the User model and MongoDB persistence.
- Postman is used to exercise the API endpoints.

## Source layout

- `src/config/`: database connection and configuration.
- `src/models/`: Mongoose models.
- `src/controllers/`: request handling and CRUD logic.
- `src/routes/`: Express route definitions.
- `tests/`: automated API tests.
- `postman/`: Postman collection for manual endpoint checks.

Assumption: use this conventional layout unless the existing project structure or internship guidance requires another.

## Data model

- User: required `name`; required, unique `email`.

## Key flows

- Create/update: receive request, validate fields, persist through Mongoose, return the result or a validation/conflict response.
- Read: retrieve all users or find one by ID; return `404` when the requested user does not exist.
- Delete: find and remove the user; return `404` if absent, otherwise `204`.

## Risks

- Email uniqueness must be enforced by the database as well as validated in requests to handle concurrent creates.
- Invalid MongoDB identifiers should be rejected as `400`, rather than reported as missing records.
