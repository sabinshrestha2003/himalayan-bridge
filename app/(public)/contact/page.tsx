import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ContactForm } from "@/components/public/ContactForm";

export const metadata: Metadata = { title: "Contact Us" };

const info = [
  { icon: MapPin, title: "Visit Us", lines: ["Chabahil, Kathmandu", "Nepal"] },
  { icon: Phone, title: "Call Us", lines: ["+977 014581248"] },
  { icon: Mail, title: "Email Us", lines: ["hello@himalayanbridge.edu"] },
  { icon: Clock, title: "Office Hours", lines: ["Sun - Fri: 7 AM - 5 PM", "Saturday: Closed"] },
];

export default function ContactPage() {
  return (
    <>
      <section className="bg-[#1e3a5f] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-lg text-gray-300 max-w-2xl">Ready to start your journey to Japan? Get in touch for a free consultation.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <Card><CardContent className="p-8"><h2 className="text-2xl font-bold text-[#1e3a5f] mb-6">Send Us a Message</h2><ContactForm /></CardContent></Card>
          </div>
          <div className="space-y-4">
            {info.map((i) => (
              <Card key={i.title}>
                <CardContent className="p-6 pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#1e3a5f]/10 rounded-lg flex items-center justify-center shrink-0">
                      <i.icon className="h-5 w-5 text-[#1e3a5f]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1e3a5f] mb-1">{i.title}</h3>
                      {i.lines.map((l) => <p key={l} className="text-sm text-gray-600">{l}</p>)}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Google Maps Embed */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#1e3a5f] mb-6 text-center">Find Us</h2>
          <div className="rounded-xl overflow-hidden h-80">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.0!2d85.342!3d27.717!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sChabahil%2C%20Kathmandu!5e0!3m2!1sen!2snp!4v1"
              width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade" title="Office Location"
            />
          </div>
        </div>
      </section>
    </>
  );
}
