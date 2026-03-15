import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { auth } from "@/lib/auth";
import PageVisit from "@/models/PageVisit";
import ContactSubmission from "@/models/ContactSubmission";
import BlogPost from "@/models/BlogPost";
import Course from "@/models/Course";

export async function POST(req: NextRequest) {
  const { page } = await req.json();
  if (!page) return NextResponse.json({ error: "page required" }, { status: 400 });

  await connectDB();
  await PageVisit.create({
    page,
    referrer: req.headers.get("referer") || "",
    userAgent: req.headers.get("user-agent") || "",
  });
  return NextResponse.json({ ok: true }, { status: 201 });
}

export async function GET() {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await connectDB();
  const since = new Date();
  since.setDate(since.getDate() - 30);

  const [totalContacts, unreadContacts, totalPosts, totalCourses, totalVisits, visitsByDay, topPages] =
    await Promise.all([
      ContactSubmission.countDocuments(),
      ContactSubmission.countDocuments({ status: "new" }),
      BlogPost.countDocuments(),
      Course.countDocuments({ isActive: true }),
      PageVisit.countDocuments({ createdAt: { $gte: since } }),
      PageVisit.aggregate([
        { $match: { createdAt: { $gte: since } } },
        { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } }, count: { $sum: 1 } } },
        { $sort: { _id: 1 } },
      ]),
      PageVisit.aggregate([
        { $match: { createdAt: { $gte: since } } },
        { $group: { _id: "$page", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 5 },
      ]),
    ]);

  return NextResponse.json({ totalContacts, unreadContacts, totalPosts, totalCourses, totalVisits, visitsByDay, topPages });
}
