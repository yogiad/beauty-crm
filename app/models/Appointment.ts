// models/Appointment.ts
import { Schema, model, models } from "mongoose";

const AppointmentSchema = new Schema({
  customerId: { type: Schema.Types.ObjectId, ref: "Customer", required: true },
  therapistId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  service: String,
  date: Date,
  status: {
    type: String,
    enum: ["scheduled", "completed", "missed", "cancelled"],
    default: "scheduled",
  },
  notes: String,
  createdAt: { type: Date, default: Date.now },
});

export default models.Appointment || model("Appointment", AppointmentSchema);