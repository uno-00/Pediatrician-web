import { Link } from "react-router-dom";
import { CalendarCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTASection = () => (
  <section className="relative overflow-hidden bg-secondary/40 py-24">
    <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
    <div className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
    <div className="container relative mx-auto px-4 text-center">
      <h2 className="font-heading text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
        Ready to Give Your Child<br />the Best Care?
      </h2>
      <p className="mx-auto mt-4 max-w-lg text-lg text-muted-foreground">
        Book your consultation today and experience compassionate, expert pediatric care.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Button asChild size="lg" className="rounded-full px-10 shadow-lg shadow-primary/25">
          <Link to="/book">
            <CalendarCheck className="mr-2 h-5 w-5" />
            Book Consultation
          </Link>
        </Button>
        <Button asChild variant="ghost" size="lg" className="rounded-full">
          <a href="tel:09353621724">
            Call Us <ArrowRight className="ml-2 h-4 w-4" />
          </a>
        </Button>
      </div>
    </div>
  </section>
);

export default CTASection;
