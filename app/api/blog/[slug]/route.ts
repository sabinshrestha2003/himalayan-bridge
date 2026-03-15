import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { auth } from "@/lib/auth";
import BlogPost from "@/models/BlogPost";

type Ctx = { params: Promise<{ slug: string }> };

export async function GET(_req: NextRequest, { params }: Ctx) {
  const { slug } = await params;
  await connectDB();
  const post = await BlogPost.findOne({ slug }).lean();
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(post);
}

export async function PUT(req: NextRequest, { params }: Ctx) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { slug } = await params;
  const body = await req.json();
  await connectDB();

  const post = await BlogPost.findOneAndUpdate({ slug }, {
    ...(body.title && { title: body.title.trim() }),
    ...(body.content !== undefined && { content: body.content }),
    ...(body.excerpt && { excerpt: body.excerpt.trim() }),
    ...(body.coverImage !== undefined && { coverImage: body.coverImage }),
    ...(body.published !== undefined && { published: body.published }),
  }, { new: true });

  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(post);
}

export async function DELETE(_req: NextRequest, { params }: Ctx) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { slug } = await params;
  await connectDB();
  const deleted = await BlogPost.findOneAndDelete({ slug });
  if (!deleted) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ message: "Deleted" });
}
