import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true },
    avatarUrl: { type: String },
    plan: { type: String, enum: ["starter", "pro", "enterprise"], default: "starter" },
  },
  { timestamps: true }
);

export const User = mongoose.model("User", userSchema);