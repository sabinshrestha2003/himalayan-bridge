import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { auth } from "@/lib/auth";
import Destination from "@/models/Destination";

export async function GET() {
  await connectDB();
  const session = await auth();
  const filter = session ? {} : { isActive: true };
  const destinations = await Destination.find(filter)
    .sort({ country: 1 })
    .lean();
  return NextResponse.json(destinations);
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  if (!body.country || !body.title || !body.flag) {
    return NextResponse.json({ error: "country, title, and flag are required." }, { status: 400 });
  }

  await connectDB();
  const destination = await Destination.create(body);
  return NextResponse.json(destination, { status: 201 });
}

export async function PUT(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id, ...updates } = await req.json();
  if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

  await connectDB();
  const destination = await Destination.findByIdAndUpdate(id, updates, { new: true });
  if (!destination) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(destination);
}

export async function DELETE(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await req.json();
  if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

  await connectDB();
  const deleted = await Destination.findByIdAndDelete(id);
  if (!deleted) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ message: "Deleted" });
}
