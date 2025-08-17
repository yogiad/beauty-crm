// app/api/reminders/route.ts
import { connectToDB } from "@/lib/dbConnect";
import Appointment from "@/models/Appointment";
import Customer from "@/models/Customer";
import { sendEmail } from "@/lib/email";
import { sendWhatsApp } from "@/lib/whatsapp";
import { NextResponse } from "next/server";

export const GET = async () => {
  await connectToDB();

  const inTwoDays = new Date();
  inTwoDays.setDate(inTwoDays.getDate() + 2);
  inTwoDays.setHours(0, 0, 0, 0);

  const endOfDay = new Date(inTwoDays);
  endOfDay.setHours(23, 59, 59, 999);

  const appointments = await Appointment.find({
    date: { $gte: inTwoDays, $lte: endOfDay },
    status: "scheduled",
  }).populate("customerId");

  const results = [];

  for (let appt of appointments) {
    const customer = appt.customerId as any;

    await sendEmail(
      customer.email,
      "Appointment Reminder",
      `Hi ${customer.name}, your ${appt.service} is on ${appt.date.toLocaleDateString()}.`
    );

    await sendWhatsApp(
      customer.phone,
      `Hi ${customer.name}! Reminder: Your ${appt.service} is on ${new Date(appt.date).toDateString()}. See you soon!`
    );

    results.push(`Sent to ${customer.name}`);
  }

  return NextResponse.json({ sent: results.length, logs: results });
};