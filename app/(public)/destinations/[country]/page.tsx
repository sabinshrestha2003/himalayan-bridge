import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, FileCheck, Globe, DollarSign, GraduationCap, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { connectDB } from "@/lib/mongodb";
import { getFlagUrl } from "@/lib/utils";
import Destination from "@/models/Destination";

export const dynamic = "force-dynamic";

async function getDestination(country: string) {
  await connectDB();
  const dest = await Destination.findOne({ country: country.toLowerCase(), isActive: true }).lean();
  return dest ? JSON.parse(JSON.stringify(dest)) : null;
}

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> {
  const { country } = await params;
  const dest = await getDestination(country);
  return { title: dest ? `Study in ${dest.title} — Himalayan Bridge Education` : "Destination Not Found" };
}

export default async function CountryPage({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  const dest = await getDestination(country);
  if (!dest) notFound();

  return (
    <>
      {/* Hero */}
      <section className="bg-[#1e3a5f] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-6">
            <Image src={getFlagUrl(dest.country)} alt={dest.title} width={48} height={36} className="rounded-sm" />
            <div>
              <h1 className="text-4xl md:text-5xl font-bold">Study in {dest.title}</h1>
              <p className="text-gray-300 mt-2">Complete guide for Nepali students</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 mt-6">
            <Button size="lg" variant="gold" asChild>
              <Link href="/contact">Apply Now <ArrowRight className="h-4 w-4" /></Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-[#1e3a5f]" asChild>
              <Link href="/destinations">All Destinations</Link>
            </Button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Visa Steps */}
        {dest.visaSteps?.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-[#1e3a5f]/10 rounded-lg flex items-center justify-center">
                <FileCheck className="h-5 w-5 text-[#1e3a5f]" />
              </div>
              <h2 className="text-2xl font-bold text-[#1e3a5f]">Visa Process</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {dest.visaSteps.map((s: any) => (
                <Card key={s.step} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-[#c9a84c] text-white rounded-full flex items-center justify-center text-sm font-bold shrink-0">
                        {s.step}
                      </div>
                      <div>
                        <h3 className="font-semibold text-[#1e3a5f] mb-1">{s.title}</h3>
                        <p className="text-sm text-gray-600">{s.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Required Documents */}
        {dest.documents?.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-[#1e3a5f]/10 rounded-lg flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-[#1e3a5f]" />
              </div>
              <h2 className="text-2xl font-bold text-[#1e3a5f]">Required Documents</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {dest.documents.map((doc: any, i: number) => (
                <Card key={i}>
                  <CardHeader>
                    <CardTitle className="text-lg text-[#1e3a5f]">{doc.category}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {doc.items.map((item: string, j: number) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-gray-600">
                          <span className="text-[#c9a84c] mt-0.5">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Language Requirements */}
        {dest.languageRequirements && (
          <section>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-[#1e3a5f]/10 rounded-lg flex items-center justify-center">
                <Globe className="h-5 w-5 text-[#1e3a5f]" />
              </div>
              <h2 className="text-2xl font-bold text-[#1e3a5f]">Language Requirements</h2>
            </div>
            <Card>
              <CardContent className="p-6">
                <div className="grid sm:grid-cols-3 gap-6 mb-4">
                  {[
                    { label: "IELTS", value: dest.languageRequirements.ielts },
                    { label: "PTE", value: dest.languageRequirements.pte },
                    { label: "TOEFL", value: dest.languageRequirements.toefl },
                  ].map((t) => (
                    <div key={t.label} className="text-center p-4 bg-[#1e3a5f]/5 rounded-lg">
                      <div className="text-sm text-gray-500 mb-1">{t.label}</div>
                      <div className="text-xl font-bold text-[#1e3a5f]">{t.value || "N/A"}</div>
                    </div>
                  ))}
                </div>
                {dest.languageRequirements.notes && (
                  <p className="text-sm text-gray-600 bg-amber-50 p-3 rounded-lg">
                    <strong>Note:</strong> {dest.languageRequirements.notes}
                  </p>
                )}
              </CardContent>
            </Card>
          </section>
        )}

        {/* Cost Estimates */}
        {dest.costEstimate && (
          <section>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-[#1e3a5f]/10 rounded-lg flex items-center justify-center">
                <DollarSign className="h-5 w-5 text-[#1e3a5f]" />
              </div>
              <h2 className="text-2xl font-bold text-[#1e3a5f]">Cost Estimates</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-sm text-gray-500 mb-2">Annual Tuition</div>
                  <div className="text-2xl font-bold text-[#1e3a5f]">
                    {dest.costEstimate.currency} {dest.costEstimate.tuitionMin?.toLocaleString()} – {dest.costEstimate.tuitionMax?.toLocaleString()}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-sm text-gray-500 mb-2">Monthly Living Cost</div>
                  <div className="text-2xl font-bold text-[#1e3a5f]">
                    {dest.costEstimate.currency} {dest.costEstimate.livingCost?.toLocaleString()}
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>
        )}

        {/* Universities */}
        {dest.universities?.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-[#1e3a5f]/10 rounded-lg flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-[#1e3a5f]" />
              </div>
              <h2 className="text-2xl font-bold text-[#1e3a5f]">Top Universities</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {dest.universities.map((u: any, i: number) => (
                <Card key={i} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-5">
                    <h3 className="font-semibold text-[#1e3a5f] mb-1">{u.name}</h3>
                    <p className="text-sm text-gray-500 mb-2">{u.location} · {u.ranking}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {u.popularCourses?.map((course: string, j: number) => (
                        <Badge key={j} variant="beginner" className="text-xs">{course}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* CTA */}
      <section className="bg-[#1e3a5f] text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Study in {dest.title}?</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Let our expert counselors guide you through the entire process — from application to arrival.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" variant="gold" asChild><Link href="/contact">Start Your Application</Link></Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-[#1e3a5f]" asChild>
              <Link href="/courses">Browse Courses</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
