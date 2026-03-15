import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { auth } from "@/lib/auth";
import Course from "@/models/Course";

export async function GET() {
  await connectDB();
  const session = await auth();
  const filter = session ? {} : { isActive: true };
  const courses = await Course.find(filter).sort({ level: 1, createdAt: -1 }).lean();
  return NextResponse.json(courses);
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { title, description, duration, schedule, fee, level, type, isActive } = await req.json();
  if (!title || !description || !duration || !schedule || !fee || !level) {
    return NextResponse.json({ error: "All fields required." }, { status: 400 });
  }
  if (!["beginner", "intermediate", "advanced"].includes(level)) {
    return NextResponse.json({ error: "Invalid level." }, { status: 400 });
  }

  await connectDB();
  const course = await Course.create({
    title: title.trim(), description: description.trim(),
    duration: duration.trim(), schedule: schedule.trim(),
    fee: fee.trim(), level, type: type || "japanese-language", isActive: isActive ?? true,
  });
  return NextResponse.json(course, { status: 201 });
}

export async function PUT(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id, ...updates } = await req.json();
  if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

  await connectDB();
  const course = await Course.findByIdAndUpdate(id, updates, { new: true });
  if (!course) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(course);
}

export async function DELETE(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await req.json();
  if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

  await connectDB();
  const deleted = await Course.findByIdAndDelete(id);
  if (!deleted) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ message: "Deleted" });
}
