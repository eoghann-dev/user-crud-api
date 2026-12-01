import mongoose from "mongoose";
import { afterAll, test, expect } from "@jest/globals";
import { connectToMongoDB, disconnectFromMongoDB } from "../src/config/db.js";

afterAll(async () => {
  await disconnectFromMongoDB();
});

test("connects to MongoDB and responds to ping", async () => {
  await connectToMongoDB();

  const db = mongoose.connection.db;
  expect(db).toBeDefined();

  await expect(db.admin().ping()).resolves.toMatchObject({ ok: 1 });
});
