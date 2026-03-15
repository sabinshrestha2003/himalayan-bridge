import type { Metadata } from "next";
import { Users, Target, Heart, Award, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = { title: "About Us" };

const team = [
  { name: "Rajesh Adhikari", role: "Founder & MD", bio: "10+ years in international education consulting. JLPT N1 certified." },
  { name: "Yuki Tanaka", role: "Head of Japanese Language", bio: "Native Japanese speaker and certified instructor specializing in JLPT prep." },
  { name: "Sita Poudel", role: "Visa & Documentation Lead", bio: "Former embassy staff with 8 years of student visa processing experience." },
  { name: "Kenji Watanabe", role: "Japan Partnerships", bio: "Based in Tokyo, manages relationships with 50+ partner institutions." },
];

const values = [
  { icon: Target, title: "Mission-Driven", desc: "Making quality Japanese education accessible to every ambitious Nepali student." },
  { icon: Heart, title: "Student-First", desc: "Every decision prioritizes the wellbeing and success of our students." },
  { icon: Users, title: "Community", desc: "Building a supportive network connecting Nepali students in Japan." },
  { icon: Award, title: "Excellence", desc: "Highest standards in education consulting, language instruction, and visa assistance." },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-[#1e3a5f] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Us</h1>
            <p className="text-lg text-gray-300 leading-relaxed">
              Since 2020, Himalayan Bridge Education has been connecting ambitious Nepali students with world-class educational opportunities in Japan. Based in Chabahil, Kathmandu.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#1e3a5f] mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>Himalayan Bridge Education was founded with a simple yet powerful vision: to bridge the gap between Nepali students&apos; aspirations and Japan&apos;s world-renowned educational institutions.</p>
                <p>Our founder, having experienced the challenges of studying abroad firsthand, recognized the need for a consultancy that truly understands both Nepali and Japanese cultures.</p>
                <p>Today, we&apos;ve helped over 500 students successfully begin their educational journey in Japan, with a 98% visa approval rate and partnerships with more than 50 Japanese institutions.</p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-[#1e3a5f]/5 to-[#c9a84c]/10 rounded-2xl p-10">
              <h3 className="text-xl font-bold text-[#1e3a5f] mb-6">Why Nepal to Japan?</h3>
              <ul className="space-y-3">
                {["World-class education with affordable tuition", "Strong demand for skilled workers — excellent career prospects", "Rich cultural exchange between Nepal and Japan", "Generous scholarship programs for international students", "Safe, clean, and technologically advanced environment"].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-[#c9a84c] mt-0.5 shrink-0" />
                    <span className="text-gray-700 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#1e3a5f] mb-12 text-center">Our Values</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <Card key={v.title} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6 pt-6">
                  <div className="w-12 h-12 bg-[#c9a84c]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <v.icon className="h-6 w-6 text-[#c9a84c]" />
                  </div>
                  <h3 className="font-semibold text-[#1e3a5f] mb-2">{v.title}</h3>
                  <p className="text-sm text-gray-600">{v.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#1e3a5f] mb-12 text-center">Our Team</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((m) => (
              <Card key={m.name} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 pt-6 text-center">
                  <div className="w-20 h-20 bg-[#1e3a5f]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-[#1e3a5f]">{m.name.charAt(0)}</span>
                  </div>
                  <h3 className="font-semibold text-[#1e3a5f]">{m.name}</h3>
                  <div className="text-sm text-[#c9a84c] font-medium mb-3">{m.role}</div>
                  <p className="text-sm text-gray-600">{m.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
