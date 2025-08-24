import mongoose from "mongoose";

export async function connectDatabase(mongoUri) {
  const connectionString = mongoUri || process.env.MONGODB_URI;
  if (!connectionString) {
    throw new Error("MONGODB_URI is not set");
  }

  mongoose.set("strictQuery", true);

  try {
    const connection = await mongoose.connect(connectionString, {
      dbName: process.env.MONGODB_DB || undefined,
    });
    console.log(`MongoDB connected: ${connection.connection.host}`);
    return connection;
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    throw error;
  }
}


