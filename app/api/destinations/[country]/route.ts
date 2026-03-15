import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Destination from "@/models/Destination";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ country: string }> }
) {
  const { country } = await params;
  await connectDB();
  const destination = await Destination.findOne({
    country: country.toLowerCase(),
    isActive: true,
  }).lean();

  if (!destination) {
    return NextResponse.json({ error: "Destination not found" }, { status: 404 });
  }
  return NextResponse.json(destination);
}
