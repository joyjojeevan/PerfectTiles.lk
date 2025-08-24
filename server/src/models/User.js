import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    name: { type: String },
    avatar: { type: String },
    provider: { type: String, enum: ["google", "local"], default: "local" },
    providerId: { type: String },
    passwordHash: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);


