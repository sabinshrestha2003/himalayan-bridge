import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { connectDB } from "@/lib/mongodb";
import BlogPost from "@/models/BlogPost";
import { formatDate } from "@/lib/utils";
import { BlogSearch } from "@/components/public/BlogSearch";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Blog" };

async function getPosts(search?: string) {
  await connectDB();
  const filter: Record<string, unknown> = { published: true };
  if (search) filter.$or = [{ title: { $regex: search, $options: "i" } }, { excerpt: { $regex: search, $options: "i" } }];
  return JSON.parse(JSON.stringify(await BlogPost.find(filter).sort({ createdAt: -1 }).lean()));
}

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ search?: string }> }) {
  const { search } = await searchParams;
  const posts = await getPosts(search);

  return (
    <>
      <section className="bg-[#1e3a5f] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Blog</h1>
          <p className="text-lg text-gray-300 max-w-2xl">Insights, tips, and stories for your educational journey to Japan.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlogSearch initial={search} />
          {posts.length === 0 ? (
            <p className="text-gray-500 text-center py-16">{search ? "No posts found." : "No blog posts yet. Check back soon!"}</p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
              {posts.map((p: { _id: string; slug: string; title: string; excerpt: string; createdAt: string }) => (
                <Card key={p._id} className="hover:shadow-lg transition-shadow flex flex-col">
                  <CardContent className="p-6 pt-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 text-sm text-gray-400 mb-3"><Calendar className="h-4 w-4" />{formatDate(p.createdAt)}</div>
                    <h2 className="text-lg font-semibold text-[#1e3a5f] mb-2">{p.title}</h2>
                    <p className="text-gray-600 text-sm flex-1 mb-4">{p.excerpt}</p>
                    <Button variant="link" className="p-0 justify-start" asChild>
                      <Link href={`/blog/${p.slug}`}>Read More <ArrowRight className="h-4 w-4" /></Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
