import Navbar from "../navbar";
import Footer from "../footer";
import { CorporateAbout } from "../components/CorporateAbout";

export default function AboutPage() {
  return (
    <main className="relative min-h-screen bg-[#F4F1EA]">
      <div className="sticky top-0 z-50 w-full">
        <Navbar />
      </div>

      <CorporateAbout />

      <div className="relative z-10">
        <Footer />
      </div>
    </main>
  );
}
