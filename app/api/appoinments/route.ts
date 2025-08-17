// app/api/appointments/route.ts
import { connectToDB } from "@/lib/dbConnect";
import Appointment from "@/models/Appointment";
import { NextRequest, NextResponse } from "next/server";
import { getAuth } from "@clerk/nextjs/server";

export const POST = async (req: NextRequest) => {
  await connectToDB();
  const { userId } = getAuth(req);
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const appointment = await Appointment.create({ ...body, therapistId: userId });
  return NextResponse.json(appointment, { status: 201 });
};

export const GET = async () => {
  await connectToDB();
  const appointments = await Appointment.find()
    .populate("customerId", "name")
    .populate("therapistId", "name");
  return NextResponse.json(appointments);
};