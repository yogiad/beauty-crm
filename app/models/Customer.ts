// models/Customer.ts
import { Schema, model, models } from "mongoose";

const CustomerSchema = new Schema({
  name: String,
  phone: String,
  email: String,
  address: String,
  skinCondition: {
    type: String,
    enum: ["Oily", "Dry", "Sensitive", "Acne", "Aging", "Combination"],
  },
  lastService: {
    name: String,
    date: Date,
  },
  lastProduct: {
    name: String,
    date: Date,
  },
  therapistId: { type: Schema.Types.ObjectId, ref: "User" },
  nextAppointmentDate: Date,
  nextRecommendedService: String,
  nextRecommendedProduct: String,
  createdAt: { type: Date, default: Date.now },
});

export default models.Customer || model("Customer", CustomerSchema);