import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, GraduationCap, DollarSign, FileCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { connectDB } from "@/lib/mongodb";
import { getFlagUrl } from "@/lib/utils";
import Destination from "@/models/Destination";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Study Destinations — Himalayan Bridge Education" };

async function getDestinations() {
  await connectDB();
  return JSON.parse(JSON.stringify(
    await Destination.find({ isActive: true }).sort({ country: 1 }).lean()
  ));
}

export default async function DestinationsPage() {
  const destinations = await getDestinations();

  return (
    <>
      <section className="bg-[#1e3a5f] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Study Destinations</h1>
          <p className="text-lg text-gray-300 max-w-2xl">
            Explore top countries for Nepali students. We provide complete guidance — from visa processing to university placement.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {destinations.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg mb-4">Destinations coming soon!</p>
              <Button asChild><Link href="/contact">Contact Us for Details</Link></Button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {destinations.map((d: Record<string, any>) => (
                <Card key={d._id} className="group hover:shadow-lg transition-all hover:border-[#c9a84c]/30 flex flex-col overflow-hidden">
                  <div className="w-full h-[60px] relative bg-gray-50">
                    <Image src={getFlagUrl(d.country, 160)} alt={d.title} fill className="object-cover" />
                  </div>
                  <CardContent className="p-6 flex-1 flex flex-col">
                    <h2 className="text-xl font-bold text-[#1e3a5f] group-hover:text-[#c9a84c] transition-colors mb-4">
                      {d.title}
                    </h2>

                    <div className="space-y-3 mb-6 flex-1">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <GraduationCap className="h-4 w-4 text-[#1e3a5f]" />
                        <span>{d.universities?.length || 0} partner universities</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <FileCheck className="h-4 w-4 text-[#1e3a5f]" />
                        <span>{d.visaSteps?.length || 0}-step visa process</span>
                      </div>
                      {d.costEstimate && (
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <DollarSign className="h-4 w-4 text-[#1e3a5f]" />
                          <span>
                            {d.costEstimate.currency} {d.costEstimate.tuitionMin?.toLocaleString()}–{d.costEstimate.tuitionMax?.toLocaleString()}/yr tuition
                          </span>
                        </div>
                      )}
                    </div>

                    <Button asChild className="w-full">
                      <Link href={`/destinations/${d.country}`}>
                        Explore {d.title} <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-[#1e3a5f] text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Not Sure Which Country Is Right for You?</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Our counselors will assess your profile, budget, and career goals to recommend the best destination.
          </p>
          <Button size="lg" variant="gold" asChild>
            <Link href="/contact">Get Free Counseling <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>
      </section>
    </>
  );
}
