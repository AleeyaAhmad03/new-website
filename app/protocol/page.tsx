import Navbar from "../navbar";
import Footer from "../footer";
import SihatProtocols from "../components/SihatProtocols";
import ClosedLoopMethodology from "../components/ClosedLoopMethodology";

export default function ProtocolPage() {
  return (
    <main className="relative min-h-screen bg-[#F4F1EA]">
      <div className="sticky top-0 z-50 w-full">
        <Navbar />
      </div>

      <SihatProtocols />
      <ClosedLoopMethodology />

      <div className="relative z-10">
        <Footer />
      </div>
    </main>
  );
}
