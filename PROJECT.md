# User CRUD API

## Overview

An internship project to build a REST API for creating, reading, updating, and deleting users.

## Problem

Provide a simple API for managing user records with validated input and clear HTTP responses.

## Users

API consumers and the developer testing the endpoints with Postman.

## Features

- Create, list, retrieve, update, and delete users.
- Validate user input and return appropriate status codes and messages.
- Exercise the endpoints using Postman.

## Tech stack

- Node.js with Express
- MongoDB accessed through Mongoose

## MVP

- User fields: required `name` and unique, required `email`.
- Endpoints: `POST /users`, `GET /users`, `GET /users/:id`, `PUT /users/:id`, and `DELETE /users/:id`.
- No authentication.
- Standard success and error responses are defined in `docs/specs/requirements.md`.

## Out of scope

- Authentication and authorization.
- Deployment, pagination, and features beyond basic user CRUD.
