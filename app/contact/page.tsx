import Navbar from "../navbar";
import Footer from "../footer";
import { ContactSection } from "../components/ContactSection";

export default function ContactPage() {
  return (
    <main className="relative min-h-screen bg-[#F4F1EA]">
      <div className="sticky top-0 z-50 w-full">
        <Navbar />
      </div>

      <ContactSection />

      <div className="relative z-10">
        <Footer />
      </div>
    </main>
  );
}
