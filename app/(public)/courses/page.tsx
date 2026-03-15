import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Calendar, DollarSign, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { connectDB } from "@/lib/mongodb";
import Course from "@/models/Course";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Courses — Himalayan Bridge Education" };

const TYPES = [
  { value: "", label: "All Courses" },
  { value: "japanese-language", label: "Japanese Language" },
  { value: "korean-language", label: "Korean Language" },
  { value: "ielts-prep", label: "IELTS Preparation" },
  { value: "pte-prep", label: "PTE Preparation" },
  { value: "gre-sat-prep", label: "GRE / SAT Prep" },
];

async function getCourses(type?: string) {
  await connectDB();
  const filter: Record<string, any> = { isActive: true };
  if (type) filter.type = type;
  return JSON.parse(JSON.stringify(await Course.find(filter).sort({ level: 1, createdAt: -1 }).lean()));
}

export default async function CoursesPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  const courses = await getCourses(type);
  const activeType = type || "";

  const heading = TYPES.find((t) => t.value === activeType)?.label || "All Courses";

  return (
    <>
      <section className="bg-[#1e3a5f] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{heading}</h1>
          <p className="text-lg text-gray-300 max-w-2xl">Structured courses designed for Nepali students — from language training to test preparation.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {TYPES.map((t) => (
              <Link
                key={t.value}
                href={t.value ? `/courses?type=${t.value}` : "/courses"}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeType === t.value
                    ? "bg-[#1e3a5f] text-white"
                    : "bg-[#1e3a5f]/5 text-[#1e3a5f] hover:bg-[#1e3a5f]/10"
                }`}
              >
                {t.label}
              </Link>
            ))}
          </div>

          {courses.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg mb-4">No courses found for this category. Check back soon!</p>
              <Button asChild><Link href="/contact">Contact Us for Details</Link></Button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((c: Record<string, string>) => (
                <Card key={c._id} className="hover:shadow-lg transition-shadow flex flex-col">
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant={c.level} className="w-fit">{c.level.charAt(0).toUpperCase() + c.level.slice(1)}</Badge>
                      {c.type && c.type !== "japanese-language" && (
                        <Badge variant="beginner" className="w-fit text-xs">
                          {TYPES.find((t) => t.value === c.type)?.label || c.type}
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-[#1e3a5f]">{c.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <p className="text-gray-600 text-sm mb-6 flex-1">{c.description}</p>
                    <div className="space-y-2 mb-6">
                      <div className="flex items-center gap-2 text-sm text-gray-500"><Clock className="h-4 w-4" />{c.duration}</div>
                      <div className="flex items-center gap-2 text-sm text-gray-500"><Calendar className="h-4 w-4" />{c.schedule}</div>
                      <div className="flex items-center gap-2 text-sm text-gray-500"><DollarSign className="h-4 w-4" />{c.fee}</div>
                    </div>
                    <Button asChild className="w-full"><Link href="/contact">Enroll Now <ArrowRight className="h-4 w-4" /></Link></Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-[#1e3a5f] mb-6">About Our Certifications</h2>
          <p className="text-gray-600 mb-8">We prepare students for globally recognized language and test certifications.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { l: "JLPT", d: "Japanese" },
              { l: "TOPIK", d: "Korean" },
              { l: "IELTS", d: "English" },
              { l: "PTE", d: "English" },
            ].map((x) => (
              <div key={x.l} className="bg-[#1e3a5f]/5 rounded-lg p-4">
                <div className="text-xl font-bold text-[#1e3a5f]">{x.l}</div>
                <div className="text-xs text-gray-500 mt-1">{x.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
