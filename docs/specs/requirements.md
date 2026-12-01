# Requirements

## Functional

1. `POST /users` creates a user with a required `name` and unique, required `email`.
2. `GET /users` returns the user collection; `GET /users/:id` returns one user.
3. `PUT /users/:id` updates a user's fields after validating the submitted data.
4. `DELETE /users/:id` removes the specified user.
5. Validate request data and MongoDB identifiers. Return a clear message with the appropriate status for invalid input, duplicate email, and a user that does not exist.
6. Verify the CRUD endpoints by sending requests with Postman.

## Non-functional

1. Implement the HTTP API with Express and persist user records in MongoDB through Mongoose.
2. Do not require authentication for this project.
3. Use consistent REST status codes: `201` for creation; `200` for reads and updates; `204` for deletion; `400` for invalid input or identifier; `404` for a missing user; and `409` for duplicate email.
