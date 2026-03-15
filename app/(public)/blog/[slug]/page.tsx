import { notFound } from "next/navigation";
import Link from "next/link";
import { Calendar, ArrowLeft } from "lucide-react";
import { connectDB } from "@/lib/mongodb";
import BlogPost from "@/models/BlogPost";
import { formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

interface Props { params: Promise<{ slug: string }> }

async function getPost(slug: string) {
  await connectDB();
  const post = await BlogPost.findOne({ slug, published: true }).lean();
  return post ? JSON.parse(JSON.stringify(post)) : null;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  return post ? { title: post.title, description: post.excerpt } : { title: "Not Found" };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <article className="py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Button variant="ghost" className="mb-8" asChild>
          <Link href="/blog"><ArrowLeft className="h-4 w-4" /> Back to Blog</Link>
        </Button>
        <h1 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-4">{post.title}</h1>
        <div className="flex items-center gap-2 text-gray-500 mb-10"><Calendar className="h-4 w-4" />{formatDate(post.createdAt)}</div>
        <div className="prose prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: post.content }} />
      </div>
    </article>
  );
}
