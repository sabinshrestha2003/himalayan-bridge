import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { VisitTracker } from "@/components/public/VisitTracker";
import { WhatsAppButton } from "@/components/public/WhatsAppButton";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">{children}</main>
      <Footer />
      <VisitTracker />
      <WhatsAppButton />
    </>
  );
}
