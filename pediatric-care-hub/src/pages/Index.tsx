import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { CheckCircle2, Timer, Stethoscope } from "lucide-react";

const Index = () => (
  <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-background via-background to-secondary/30">
    <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top,rgba(20,184,166,0.14),transparent_60%)]" />
    <Navbar />
    <HeroSection />
    <section className="container mx-auto px-4 py-5">
      <div className="grid gap-4 rounded-3xl border bg-card/60 p-5 shadow-sm backdrop-blur-sm md:grid-cols-3">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-primary/10 p-2 text-primary">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <p className="text-sm font-medium">Board-certified pediatric specialists</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-accent/10 p-2 text-accent">
            <Timer className="h-5 w-5" />
          </div>
          <p className="text-sm font-medium">Quick scheduling with same-day slots</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-primary/10 p-2 text-primary">
            <Stethoscope className="h-5 w-5" />
          </div>
          <p className="text-sm font-medium">End-to-end care from newborn to teens</p>
        </div>
      </div>
    </section>
    <ServicesSection />
    <AboutSection />
    <CTASection />
    <Footer />
  </div>
);

export default Index;
