import WaveformBg from "@/components/home/waveform-bg";
import Navbar from "@/components/shared/navbar";
import HeroSection from "@/components/home/hero-section";
import ExampleCards from "@/components/home/example-cards";

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <WaveformBg />
      <Navbar />
      <main className="flex flex-col items-center">
        <HeroSection />
        <ExampleCards />
      </main>
    </div>
  );
}
