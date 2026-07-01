import { StickyHeader } from "@/components/StickyHeader";
import { Hero } from "@/components/Hero";
import { QueEs } from "@/components/QueEs";
import { InscripcionForm } from "@/components/InscripcionForm";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function Home() {
  return (
    <div style={{ position: "relative", width: "100%" }}>
      <StickyHeader />
      <main>
        <Hero />
        <QueEs />
        <InscripcionForm />
      </main>
      <Footer />
      <ScrollReveal />
    </div>
  );
}
