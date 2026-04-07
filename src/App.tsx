import { useEffect } from "react";
import Lenis from "lenis";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductSection from "./components/ProductSection";
import ProcessSection from "./components/ProcessSection";
import ExportSection from "./components/ExportSection";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="min-h-screen bg-white selection:bg-brand-100 selection:text-brand-900 font-sans">
      <Navbar />
      <div className="flex flex-col">
        <Hero />
        <ProductSection />
        <ProcessSection />
        <ExportSection />
        <Certifications />
        <Contact />
      </div>
      <Footer />
    </main>
  );
}
