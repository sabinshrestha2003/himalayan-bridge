"use client";

import Link from "next/link";
import Image from "next/image";
import { GraduationCap, FileCheck, Users, BookOpen, Globe, ArrowRight, Star, CheckCircle, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FadeUp, ScrollFadeIn, StaggerItem, CountUp } from "@/components/public/AnimatedSection";
import { getFlagUrl } from "@/lib/utils";

const services = [
  { icon: BookOpen, title: "Language Classes", desc: "Japanese, Korean, IELTS, PTE, and GRE/SAT preparation with experienced instructors." },
  { icon: FileCheck, title: "Visa Assistance", desc: "Complete guidance through the student visa process for Japan, Australia, UK, USA, and more." },
  { icon: GraduationCap, title: "University Placement", desc: "We connect you with top universities worldwide, matched to your goals and budget." },
  { icon: Users, title: "Consultation Services", desc: "One-on-one counseling to plan your education journey and prepare for life abroad." },
];

const stats = [
  { value: "500+", label: "Students Placed" },
  { value: "50+", label: "Partner Institutions" },
  { value: "98%", label: "Visa Success Rate" },
  { value: "6", label: "Destination Countries" },
];

const destinations = [
  { title: "Japan", slug: "japan", desc: "Language schools & top universities" },
  { title: "Australia", slug: "australia", desc: "World-class education & work rights" },
  { title: "United Kingdom", slug: "uk", desc: "Prestigious universities & research" },
  { title: "USA & Canada", slug: "usa-canada", desc: "Ivy League & global opportunities" },
  { title: "New Zealand", slug: "new-zealand", desc: "Quality education & PR pathways" },
  { title: "South Korea", slug: "south-korea", desc: "Affordable & culturally rich" },
];

const courseTypes = [
  { label: "Japanese Language", href: "/courses?type=japanese-language", flagSlug: "japan" },
  { label: "Korean Language", href: "/courses?type=korean-language", flagSlug: "south-korea" },
  { label: "IELTS Preparation", href: "/courses?type=ielts-prep", flagSlug: null },
  { label: "PTE Preparation", href: "/courses?type=pte-prep", flagSlug: null },
  { label: "GRE / SAT Prep", href: "/courses?type=gre-sat-prep", flagSlug: null },
];

const testimonials = [
  { name: "Aarav Sharma", role: "Tokyo International University", text: "Himalayan Bridge made my dream of studying in Japan a reality. Their guidance through every step was invaluable." },
  { name: "Priya Thapa", role: "JLPT N2 Certified", text: "The Japanese language classes are excellent. The teachers are patient and the curriculum is well-structured." },
  { name: "Bikash Gurung", role: "University of Melbourne", text: "From visa documents to pre-departure orientation, they handled everything professionally. Highly recommend!" },
];

const heroCards = [
  { slug: "australia", label: "Australia", color: "#4a90d9", delay: "0s" },
  { slug: "japan", label: "Japan", color: "#c9a84c", delay: "0.5s" },
  { slug: "uk", label: "United Kingdom", color: "#1e3a5f", delay: "1s" },
];

function HeroIllustration() {
  return (
    <div className="relative w-full max-w-lg mx-auto aspect-square">
      {/* Background glow */}
      <div className="absolute inset-0 bg-radial from-[#e8f0fe] to-transparent rounded-full opacity-60" />

      {/* Globe outline */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-52 h-52 rounded-full border border-[#4a90d9]/10" />

      {/* Graduation cap badge — center */}
      <div className="absolute top-[22%] left-1/2 -translate-x-1/2 z-10">
        <GraduationCap className="h-14 w-14 text-[#c9a84c] drop-shadow-md" />
      </div>

      {/* Success badge — top right */}
      <div className="absolute top-[12%] right-[8%] bg-white rounded-full w-16 h-16 flex flex-col items-center justify-center shadow-lg border-2 border-[#c9a84c]">
        <span className="text-sm font-bold text-[#1e3a5f]">98%</span>
        <span className="text-[9px] font-semibold text-green-500">Success</span>
      </div>

      {/* Floating country cards */}
      <div className="absolute top-[30%] left-[2%] animate-[float1_4s_ease-in-out_infinite] bg-white rounded-xl shadow-lg border border-[#e8f0fe] p-4 flex flex-col items-center gap-2 w-28">
        <div className="w-full h-1 rounded-full bg-[#4a90d9]/60" />
        <Image src={getFlagUrl("australia")} alt="Australia" width={40} height={24} className="rounded-sm" />
        <span className="text-xs font-semibold text-[#1e3a5f]">Australia</span>
      </div>

      <div className="absolute top-[38%] right-[2%] animate-[float2_5s_ease-in-out_infinite_0.5s] bg-white rounded-xl shadow-lg border border-[#e8f0fe] p-4 flex flex-col items-center gap-2 w-28">
        <div className="w-full h-1 rounded-full bg-[#c9a84c]/60" />
        <Image src={getFlagUrl("japan")} alt="Japan" width={40} height={24} className="rounded-sm" />
        <span className="text-xs font-semibold text-[#1e3a5f]">Japan</span>
      </div>

      <div className="absolute bottom-[14%] left-1/2 -translate-x-1/2 animate-[float3_4.5s_ease-in-out_infinite_1s] bg-white rounded-xl shadow-lg border border-[#e8f0fe] p-4 flex flex-col items-center gap-2 w-28">
        <div className="w-full h-1 rounded-full bg-[#1e3a5f]/40" />
        <Image src={getFlagUrl("uk")} alt="United Kingdom" width={40} height={24} className="rounded-sm" />
        <span className="text-xs font-semibold text-[#1e3a5f]">United Kingdom</span>
      </div>

      {/* Sparkle dots */}
      <div className="absolute top-[18%] left-[15%] w-2 h-2 rounded-full bg-[#c9a84c] animate-pulse" />
      <div className="absolute bottom-[25%] right-[10%] w-1.5 h-1.5 rounded-full bg-[#4a90d9] animate-pulse" />
      <div className="absolute top-[60%] left-[10%] w-1.5 h-1.5 rounded-full bg-[#1e3a5f]/40 animate-pulse" />

      {/* Keyframes */}
      <style>{`
        @keyframes float1 { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        @keyframes float2 { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
        @keyframes float3 { 0%,100% { transform: translateX(-50%) translateY(0); } 50% { transform: translateX(-50%) translateY(-10px); } }
      `}</style>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      {/* Hero — Light, compact, two-column */}
      <section className="relative bg-[#f8fafc] overflow-hidden">
        {/* Subtle gradient on right */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#1e3a5f]/[0.03] to-transparent pointer-events-none" />
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#c9a84c]/[0.05] rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 relative">
          <div className="grid md:grid-cols-2 gap-6 md:gap-10 items-center">
            {/* Left — Text */}
            <div>
              <FadeUp delay={0.1}>
                <div className="inline-flex items-center gap-2 bg-[#1e3a5f]/[0.07] text-[#1e3a5f] px-4 py-1.5 rounded-full text-sm font-medium mb-4">
                  <Globe className="h-4 w-4 text-[#c9a84c]" /> Bridging Dreams to Global Education
                </div>
              </FadeUp>

              <FadeUp delay={0.3}>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight text-[#1e3a5f] mb-3 tracking-wide">
                  Your Journey to{" "}
                  <span className="text-[#c9a84c]">Global Education</span>{" "}
                  Starts Here
                </h1>
              </FadeUp>

              <FadeUp delay={0.5}>
                <p className="text-sm md:text-base text-gray-600 mb-5 leading-relaxed max-w-lg">
                  Nepal&apos;s trusted education consultancy helping students achieve their dream of studying abroad. Expert guidance in language training, visa processing, and university placement across 6 countries.
                </p>
              </FadeUp>

              <FadeUp delay={0.7}>
                <div className="flex flex-wrap gap-3">
                  <Button size="lg" variant="gold" asChild>
                    <Link href="/destinations">Explore Destinations <ArrowRight className="h-4 w-4" /></Link>
                  </Button>
                  <Button size="lg" variant="outline" className="border-[#1e3a5f] text-[#1e3a5f] hover:bg-[#1e3a5f] hover:text-white" asChild>
                    <Link href="/contact">Free Consultation</Link>
                  </Button>
                </div>
              </FadeUp>

              {/* Stats — directly below buttons */}
              <FadeUp delay={0.9}>
                <div className="mt-6 pt-6 border-t border-gray-200/60">
                  <div className="grid grid-cols-4 gap-4">
                    {stats.map((s) => (
                      <CountUp key={s.label} value={s.value} label={s.label} />
                    ))}
                  </div>
                </div>
              </FadeUp>
            </div>

            {/* Right — Illustration */}
            <FadeUp delay={0.4} className="hidden md:block">
              <HeroIllustration />
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Study Destinations */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollFadeIn>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-4">Study Destinations</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">Choose from top study destinations worldwide. We handle visa, placement, and pre-departure for each.</p>
            </div>
          </ScrollFadeIn>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {destinations.map((d, i) => (
              <StaggerItem key={d.slug} index={i}>
                <Link href={`/destinations/${d.slug}`} className="group block h-full">
                  <Card className="hover:shadow-lg hover:border-[#c9a84c]/30 hover:-translate-y-1 transition-all h-full">
                    <CardContent className="p-5 text-center">
                      <Image src={getFlagUrl(d.slug)} alt={d.title} width={32} height={24} className="rounded-sm mx-auto mb-3" />
                      <h3 className="font-bold text-[#1e3a5f] group-hover:text-[#c9a84c] transition-colors text-sm mb-1">{d.title}</h3>
                      <p className="text-xs text-gray-500">{d.desc}</p>
                    </CardContent>
                  </Card>
                </Link>
              </StaggerItem>
            ))}
          </div>
          <ScrollFadeIn className="text-center mt-8">
            <Button variant="outline" asChild>
              <Link href="/destinations">View All Destinations <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </ScrollFadeIn>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollFadeIn>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-4">Our Services</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">Comprehensive support for every step of your educational journey.</p>
            </div>
          </ScrollFadeIn>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <StaggerItem key={s.title} index={i}>
                <Card className="group hover:shadow-lg hover:border-[#c9a84c]/30 transition-all h-full">
                  <CardContent className="p-6 pt-6">
                    <div className="w-12 h-12 bg-[#1e3a5f]/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#c9a84c]/20 transition-colors">
                      <s.icon className="h-6 w-6 text-[#1e3a5f] group-hover:text-[#c9a84c] transition-colors" />
                    </div>
                    <h3 className="font-semibold text-[#1e3a5f] mb-2">{s.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </div>
        </div>
      </section>

      {/* Test Prep & Classes */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollFadeIn>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-4">Test Prep & Language Classes</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">From Japanese and Korean language to IELTS, PTE, and GRE/SAT — we prepare you for success.</p>
            </div>
          </ScrollFadeIn>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {courseTypes.map((c, i) => (
              <StaggerItem key={c.label} index={i}>
                <Link href={c.href} className="group block h-full">
                  <Card className="hover:shadow-lg hover:border-[#c9a84c]/30 transition-all h-full">
                    <CardContent className="p-5 text-center">
                      {c.flagSlug ? (
                        <Image src={getFlagUrl(c.flagSlug)} alt={c.label} width={32} height={24} className="rounded-sm mx-auto mb-3" />
                      ) : (
                        <BookOpen className="h-8 w-8 text-[#1e3a5f] mx-auto mb-3" />
                      )}
                      <h3 className="font-semibold text-[#1e3a5f] group-hover:text-[#c9a84c] transition-colors text-sm">{c.label}</h3>
                    </CardContent>
                  </Card>
                </Link>
              </StaggerItem>
            ))}
          </div>
          <ScrollFadeIn className="text-center mt-8">
            <Button variant="outline" asChild>
              <Link href="/courses">View All Courses <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </ScrollFadeIn>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <ScrollFadeIn>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-6">Why Choose Himalayan Bridge?</h2>
                <p className="text-gray-600 mb-8 leading-relaxed">We understand the unique challenges Nepali students face when pursuing education abroad. Our experienced team provides personalized support tailored to your needs.</p>
                <ul className="space-y-4">
                  {["Experienced certified language instructors", "98% visa approval success rate", "Partnerships with 50+ institutions across 6 countries", "Complete end-to-end support from enrollment to arrival", "Affordable fees with scholarship guidance"].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-[#c9a84c] mt-0.5 shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollFadeIn>
            <ScrollFadeIn>
              <div className="bg-gradient-to-br from-[#1e3a5f] to-[#162d4a] rounded-2xl p-10 text-white">
                <Award className="h-12 w-12 text-[#c9a84c] mb-6" />
                <h3 className="text-2xl font-bold mb-4">Start Your Journey Today</h3>
                <p className="text-gray-300 mb-6 leading-relaxed">Book a free consultation with our education experts. We&apos;ll assess your profile and create a personalized plan.</p>
                <Button variant="gold" size="lg" asChild>
                  <Link href="/contact">Book Free Consultation <ArrowRight className="h-4 w-4" /></Link>
                </Button>
              </div>
            </ScrollFadeIn>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollFadeIn>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-4">What Our Students Say</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">Hear from students who achieved their dream of studying abroad with our help.</p>
            </div>
          </ScrollFadeIn>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <StaggerItem key={t.name} index={i}>
                <Card className="hover:shadow-lg transition-shadow h-full">
                  <CardContent className="p-6 pt-6">
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, j) => <Star key={j} className="h-4 w-4 fill-[#c9a84c] text-[#c9a84c]" />)}
                    </div>
                    <p className="text-gray-600 mb-4 leading-relaxed italic">&ldquo;{t.text}&rdquo;</p>
                    <div>
                      <div className="font-semibold text-[#1e3a5f]">{t.name}</div>
                      <div className="text-sm text-gray-500">{t.role}</div>
                    </div>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1e3a5f] text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <ScrollFadeIn>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Begin Your Journey?</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">Take the first step towards your dream of studying abroad. Contact us today for a free consultation.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" variant="gold" asChild><Link href="/contact">Contact Us</Link></Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-[#1e3a5f]" asChild>
                <Link href="/destinations">Explore Destinations</Link>
              </Button>
            </div>
          </ScrollFadeIn>
        </div>
      </section>
    </>
  );
}
