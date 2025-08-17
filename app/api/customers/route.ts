// app/api/customers/route.ts
import { connectToDB } from "@/lib/dbConnect";
import Customer from "@/models/Customer";
import { NextRequest, NextResponse } from "next/server";
import { getAuth } from "@clerk/nextjs/server";

export const POST = async (req: NextRequest) => {
  await connectToDB();
  const { userId } = getAuth(req);
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const customer = await Customer.create({ ...body, therapistId: userId });
  return NextResponse.json(customer, { status: 201 });
};

export const GET = async (req: NextRequest) => {
  await connectToDB();
  const { userId } = getAuth(req);
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  // Admin sees all, therapist sees only theirs
  const user = await User.findOne({ clerkId: userId });
  const filter = user.role === "admin" ? {} : { therapistId: userId };

  const customers = await Customer.find(filter).populate("therapistId", "name");
  return NextResponse.json(customers);
};