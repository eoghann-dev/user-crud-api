# Decisions

User fields | Required `name` and unique, required `email` | Keeps the learning model small and realistic.
Read endpoints | `GET /users` and `GET /users/:id` | Covers collection and individual reads.
Authentication | None | Authentication was not part of the stated project requirements.
Responses and errors | `201` create, `200` read/update, `204` delete, `400` invalid input/ID, `404` missing user, `409` duplicate email | Makes API behavior clear and testable in Postman.
Source layout | Conventional `src/` layers, `tests/`, and `postman/` | Assumption for scaffolding; adapt if the project or internship guidance requires another layout.
Update semantics | `PUT` replaces the full user representation and requires both `name` and `email` | Assumption based on the `PUT` method; change only if project guidance requires partial updates.
