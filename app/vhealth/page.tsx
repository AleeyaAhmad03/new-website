import Navbar from "../navbar";
import Footer from "../footer";
import { VHealthSection } from "../components/VHealthSection";

export default function VHealthPage() {
  return (
    <main className="relative min-h-screen bg-[#F4F1EA]">
      <div className="sticky top-0 z-50 w-full">
        <Navbar />
      </div>

      <VHealthSection />

      <div className="relative z-10">
        <Footer />
      </div>
    </main>
  );
}
