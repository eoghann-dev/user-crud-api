import { describe, it, expect } from "@jest/globals";
import request from "supertest";
import app from "../src/app.js";

describe("GET /", () => {
  it("should respond with 404", async () => {
    const res = await request(app).get("/");
    expect(res.status).toBe(404);
  });
});
