import "dotenv/config";
import mongoose from "mongoose";

export async function connectToMongoDB() {
  await mongoose.connect(process.env.MONGO_URI);
}

export async function disconnectFromMongoDB() {
  await mongoose.connection.close();
}
