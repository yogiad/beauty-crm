// models/User.ts
import { Schema, model, models } from "mongoose";

const UserSchema = new Schema({
  clerkId: String,
  name: String,
  email: String,
  role: { type: String, enum: ["admin", "therapist"], default: "therapist" },
  createdAt: { type: Date, default: Date.now },
});

export default models.User || model("User", UserSchema);