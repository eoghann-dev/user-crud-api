import {
  describe,
  it,
  expect,
  beforeAll,
  beforeEach,
  afterAll,
} from "@jest/globals";
import { connectToMongoDB, disconnectFromMongoDB } from "../src/config/db.js";
import request from "supertest";
import app from "../src/app.js";
import User from "../src/models/user.js";

describe("GET /", () => {
  it("should respond with 404", async () => {
    const res = await request(app).get("/");
    expect(res.status).toBe(404);
  });
});

describe("POST /users", () => {
  beforeEach(async () => {
    await User.deleteOne({ email: "success-test@example.com" });
  });

  beforeAll(async () => await connectToMongoDB());
  afterAll(async () => await disconnectFromMongoDB());
  it("creates a new user with a valid data", async () => {
    const newUser = { name: "Test User", email: "success-test@example.com" };
    const response = await request(app)
      .post("/users")
      .send(newUser)
      .expect(201);

    expect(response.body.name).toBe(newUser.name);
    expect(response.body.email).toBe(newUser.email);
  });

  it("creates a new user with an existing email", async () => {
    const user = { name: "Test User", email: "duplicate-test@example.com" };
    await request(app).post("/users").send(user);

    const invalidUser = {
      name: "Test User",
      email: "duplicate-test@example.com",
    };
    const response = await request(app)
      .post("/users")
      .send(invalidUser)
      .expect(409);

    expect(response.body.message).toBe("User already exists");
  });

  it("creates a new user with an invalid input", async () => {
    const invalidUser = { name: "Test User", email: "" };
    const response = await request(app)
      .post("/users")
      .send(invalidUser)
      .expect(400);

    expect(response.body.error).not.toBe("");
  });
});
