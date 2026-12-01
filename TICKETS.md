# Ticket Ledger

## Status

| ID    | Title                          | Status      | Blocked by                 | Completed |
| ----- | ------------------------------ | ----------- | -------------------------- | --------- |
| T-000 | Scaffolding the API project    | Done        | —                          | 2026-12-01 |
| T-001 | Creating users through the API | Todo        | T-000                      | —         |
| T-002 | Reading users through the API  | Todo        | T-001                      | —         |
| T-003 | Updating users through the API | Todo        | T-001                      | —         |
| T-004 | Deleting users through the API | Todo        | T-001                      | —         |
| T-005 | Verifying CRUD with Postman    | Todo        | T-001, T-002, T-003, T-004 | —         |

## T-000 — Scaffolding the API project

**Blocked by:** None  
**Read first:** `PROJECT.md`; `docs/specs/architecture.md`

**Acceptance criteria**

- The source layout in `docs/specs/architecture.md` is created, or any internship/project constraint requiring a different layout is recorded there and followed.
- The Express application starts and connects to MongoDB using Mongoose configuration supplied through environment variables; a safe `.env.example` documents required keys without secrets.
- A test runner and lint/format commands are configured and runnable.
- A README skeleton explains setup, configuration, running the API, and running tests.

**User override (2026-11-30):** Skip the README TODO criterion for this check.

## T-001 — Creating users through the API

**Blocked by:** T-000  
**Read first:** `docs/specs/requirements.md`; `docs/specs/architecture.md`

**Acceptance criteria**

- `POST /users` persists a user with required `name` and unique, required `email`, then returns `201`.
- Missing/invalid required input returns `400` with a clear message; a duplicate email returns `409` with a clear message.
- Automated tests cover successful creation and the validation/conflict cases.

## T-002 — Reading users through the API

**Blocked by:** T-001  
**Read first:** `docs/specs/requirements.md`; `docs/specs/architecture.md`

**Acceptance criteria**

- `GET /users` returns the persisted user collection with `200`.
- `GET /users/:id` returns the matching persisted user with `200`.
- A malformed ID returns `400`; a valid ID with no matching user returns `404`, each with a clear message.
- Automated tests cover collection, found, malformed-ID, and not-found cases.

## T-003 — Updating users through the API

**Blocked by:** T-001  
**Read first:** `docs/specs/requirements.md`; `docs/specs/architecture.md`

**Acceptance criteria**

- `PUT /users/:id` replaces the user's `name` and `email` after validating both required fields, persists the result, and returns `200`.
- Invalid input or ID returns `400`; a missing user returns `404`; an email conflict returns `409`; each error has a clear message.
- Automated tests cover successful update and each applicable error case.

**Assumption:** `PUT` replaces the full user representation; use `PATCH` instead only if project guidance requires partial updates.

## T-004 — Deleting users through the API

**Blocked by:** T-001  
**Read first:** `docs/specs/requirements.md`; `docs/specs/architecture.md`

**Acceptance criteria**

- `DELETE /users/:id` removes the matching user and returns `204`.
- A malformed ID returns `400`; a valid ID with no matching user returns `404`; errors have a clear message.
- Automated tests verify deletion and both error cases.

## T-005 — Verifying CRUD with Postman

**Blocked by:** T-001, T-002, T-003, T-004  
**Read first:** `PROJECT.md`; `docs/specs/requirements.md`; `docs/specs/architecture.md`

**Acceptance criteria**

- A Postman collection is saved under `postman/` and can be imported without hard-coded credentials or secrets.
- The collection includes runnable requests for create, list, retrieve, update, and delete, plus representative validation, duplicate-email, invalid-ID, and not-found cases.
- README instructions explain how to configure the base URL and MongoDB-backed API, import the collection, and run the requests in lifecycle order.
