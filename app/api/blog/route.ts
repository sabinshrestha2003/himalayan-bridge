import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { auth } from "@/lib/auth";
import BlogPost from "@/models/BlogPost";
import { slugify } from "@/lib/utils";

export async function GET(req: NextRequest) {
  await connectDB();
  const { searchParams } = new URL(req.url);
  const search = searchParams.get("search");

  const session = await auth();
  const filter: Record<string, unknown> = session ? {} : { published: true };

  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: "i" } },
      { excerpt: { $regex: search, $options: "i" } },
    ];
  }

  const posts = await BlogPost.find(filter).sort({ createdAt: -1 }).lean();
  return NextResponse.json(posts);
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { title, content, excerpt, coverImage, published } = await req.json();
  if (!title?.trim() || !content?.trim() || !excerpt?.trim()) {
    return NextResponse.json({ error: "Title, content, and excerpt are required." }, { status: 400 });
  }

  await connectDB();
  let slug = slugify(title);
  if (await BlogPost.findOne({ slug })) slug = `${slug}-${Date.now()}`;

  const post = await BlogPost.create({
    title: title.trim(), slug, content, excerpt: excerpt.trim(),
    coverImage: coverImage || "", published: published ?? false,
  });
  return NextResponse.json(post, { status: 201 });
}
