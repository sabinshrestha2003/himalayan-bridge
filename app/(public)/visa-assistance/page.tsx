import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, AlertCircle, ArrowRight, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = { title: "Visa Assistance" };

const steps = [
  { n: 1, title: "Initial Consultation", desc: "We assess your profile, discuss goals, and determine the best visa category and timeline." },
  { n: 2, title: "Document Preparation", desc: "We help gather, translate, and organize all required documents including financials and academics." },
  { n: 3, title: "COE Application", desc: "We prepare your Certificate of Eligibility application and submit it to Japanese Immigration." },
  { n: 4, title: "Processing & Tracking", desc: "We track your application status and keep you updated throughout the 1-3 month processing period." },
  { n: 5, title: "Embassy Interview", desc: "We coach you for the embassy interview — preparing answers and explaining what to expect." },
  { n: 6, title: "Pre-departure Support", desc: "Once approved, we help with flights, accommodation, and pre-departure orientation." },
];

const docs = [
  "Valid passport (minimum 2 years validity)", "Academic transcripts and certificates (SLC/SEE, +2)",
  "Japanese language proficiency certificate (JLPT/NAT)", "Financial documents (bank statements, sponsor letter)",
  "Birth certificate", "Citizenship certificate", "Passport-size photographs", "Statement of purpose / Study plan",
];

const faqs = [
  { q: "How long does the visa process take?", a: "Typically 3-6 months from initial application to visa issuance. COE processing alone takes 1-3 months." },
  { q: "What Japanese level do I need?", a: "Most language schools require at least 150 hours of study or JLPT N5. Some universities require N2 or higher." },
  { q: "Can I work while studying?", a: "Yes! Student visa holders can work up to 28 hours/week during school and 40 hours during vacations with permission." },
  { q: "How much does it cost to study in Japan?", a: "Language school: ¥600,000-800,000/year. National universities: around ¥535,800/year. Many scholarships available." },
  { q: "Do you guarantee visa approval?", a: "While we can't legally guarantee it, our 98% success rate speaks to our thorough preparation process." },
];

export default function VisaPage() {
  return (
    <>
      <section className="bg-[#1e3a5f] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Visa Assistance</h1>
          <p className="text-lg text-gray-300 max-w-2xl">Navigate the Japanese student visa process with confidence. Our experienced team handles every detail.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#1e3a5f] mb-12 text-center">Step-by-Step Process</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((s) => (
              <Card key={s.n} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 pt-6">
                  <div className="w-10 h-10 bg-[#c9a84c] rounded-full flex items-center justify-center text-white font-bold text-sm mb-4">{s.n}</div>
                  <h3 className="font-semibold text-[#1e3a5f] mb-2">{s.title}</h3>
                  <p className="text-sm text-gray-600">{s.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-[#1e3a5f] mb-6">Required Documents</h2>
            <ul className="space-y-3">
              {docs.map((d) => (
                <li key={d} className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-[#c9a84c] mt-0.5 shrink-0" /><span className="text-gray-700">{d}</span></li>
              ))}
            </ul>
          </div>
          <Card className="bg-amber-50 border-amber-200">
            <CardContent className="p-6 pt-6">
              <div className="flex items-center gap-2 mb-4"><AlertCircle className="h-5 w-5 text-amber-600" /><h3 className="font-semibold text-amber-800">Important Notes</h3></div>
              <ul className="space-y-3 text-sm text-amber-800">
                <li>All documents must be originals or certified copies with official translations.</li>
                <li>Financial sponsors must show minimum bank balance as specified by immigration.</li>
                <li>Requirements may change — our team stays updated with latest regulations.</li>
                <li>Start the process at least 6 months before your intended departure.</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-12">
            <HelpCircle className="h-10 w-10 text-[#c9a84c] mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-[#1e3a5f]">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-6">
            {faqs.map((f) => (
              <div key={f.q} className="bg-white rounded-xl p-6 shadow-sm border">
                <h3 className="font-semibold text-[#1e3a5f] mb-2">{f.q}</h3>
                <p className="text-gray-600 text-sm">{f.a}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button size="lg" asChild><Link href="/contact">Ask Us Anything <ArrowRight className="h-4 w-4" /></Link></Button>
          </div>
        </div>
      </section>
    </>
  );
}
