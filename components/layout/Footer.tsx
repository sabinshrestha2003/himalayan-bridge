import Link from "next/link";
import { Mountain, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1e3a5f] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Mountain className="h-8 w-8 text-[#c9a84c]" />
              <div>
                <div className="font-bold text-lg" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>Himalayan Bridge</div>
                <div className="text-xs text-[#c9a84c] tracking-wider uppercase">Education Consultancy</div>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Bridging dreams to global education. Helping Nepali students pursue quality education in Japan.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-[#c9a84c] mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/about", label: "About Us" },
                { href: "/courses", label: "Courses" },
                { href: "/visa-assistance", label: "Visa Assistance" },
                { href: "/blog", label: "Blog" },
                { href: "/contact", label: "Contact" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-gray-300 hover:text-[#c9a84c] transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[#c9a84c] mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Japanese Language Classes</li>
              <li>Student Visa Assistance</li>
              <li>University Placement</li>
              <li>Document Preparation</li>
              <li>Pre-departure Orientation</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[#c9a84c] mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-gray-300">
                <MapPin className="h-4 w-4 mt-0.5 text-[#c9a84c] shrink-0" />
                Chabahil, Kathmandu, Nepal
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <Phone className="h-4 w-4 text-[#c9a84c] shrink-0" />
                +977 014581248
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <Mail className="h-4 w-4 text-[#c9a84c] shrink-0" />
                hello@himalayanbridge.edu
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 mt-10 pt-6 text-center text-sm text-gray-400">
          &copy; {new Date().getFullYear()} Himalayan Bridge Education. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
