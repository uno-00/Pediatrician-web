import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CalendarCheck, ShieldCheck, Heart, Star } from "lucide-react";
import heroImg from "@/assets/hero-doctor.jpg";

const HeroSection = () => (
  <section className="relative overflow-hidden">
    {/* Decorative blobs */}
    <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
    <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />

    <div className="container mx-auto grid items-center gap-12 px-4 py-20 md:grid-cols-2 md:py-28 lg:py-32">
      <div className="animate-slide-up space-y-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-semibold text-primary">
          <ShieldCheck className="h-4 w-4" /> Trusted by 5,000+ Families
        </div>
        <h1 className="font-heading text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground md:text-5xl lg:text-6xl">
          Gentle Care for{" "}
          <span className="relative inline-block text-primary">
            Your Little One
            <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" fill="none">
              <path d="M2 6C50 2 150 2 198 6" stroke="hsl(12 80% 62%)" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </span>
        </h1>
        <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">
          Expert pediatric consultations made simple. Book an appointment in seconds and give your child the best care they deserve.
        </p>
        <div className="flex flex-wrap gap-4">
          <Button asChild size="lg" className="rounded-full px-8 shadow-lg shadow-primary/25 transition-shadow hover:shadow-xl hover:shadow-primary/30">
            <Link to="/book">
              <CalendarCheck className="mr-2 h-5 w-5" />
              Book Consultation
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-full px-8">
            <a href="#services">
              <Heart className="mr-2 h-5 w-5" />
              Our Services
            </a>
          </Button>
        </div>
        {/* Social proof */}
        <div className="flex items-center gap-3 pt-2">
          <div className="flex -space-x-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-9 w-9 rounded-full border-2 border-background bg-secondary" />
            ))}
          </div>
          <div>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="h-4 w-4 fill-accent text-accent" />
              ))}
            </div>
            <p className="text-xs text-muted-foreground">Rated 4.9/5 by happy parents</p>
          </div>
        </div>
      </div>

      {/* Hero image with decorative frame */}
      <div className="animate-fade-in relative flex justify-center">
        <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-primary/20 via-transparent to-accent/20 blur-2xl" />
        <div className="relative overflow-hidden rounded-[2rem] border-4 border-card shadow-2xl">
          <img
            src={heroImg}
            alt="Dr. Sarah - Pediatrician"
            className="w-full max-w-md object-cover"
            width={896}
            height={1152}
          />
          {/* Floating card */}
          <div className="absolute bottom-6 left-6 right-6 rounded-2xl border bg-card/90 p-4 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-primary/10 p-2">
                <CalendarCheck className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Next Available</p>
                <p className="text-xs text-muted-foreground">Today · 2:30 PM</p>
              </div>
              <Button asChild size="sm" className="ml-auto rounded-full">
                <Link to="/book">Book</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
