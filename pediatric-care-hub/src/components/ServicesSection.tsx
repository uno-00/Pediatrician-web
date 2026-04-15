import { Stethoscope, Syringe, Brain, HeartPulse, Baby, Shield } from "lucide-react";

const services = [
  { icon: Stethoscope, title: "Well-Child Visits", desc: "Regular check-ups to track your child's growth and development milestones.", color: "from-primary/10 to-primary/5" },
  { icon: Syringe, title: "Vaccinations", desc: "Complete immunization schedules to keep your child protected.", color: "from-accent/10 to-accent/5" },
  { icon: Brain, title: "Developmental Screening", desc: "Early detection and support for developmental concerns.", color: "from-primary/10 to-primary/5" },
  { icon: HeartPulse, title: "Sick Visits", desc: "Same-day appointments when your child isn't feeling well.", color: "from-accent/10 to-accent/5" },
  { icon: Baby, title: "Newborn Care", desc: "Specialized care for your newest family member from day one.", color: "from-primary/10 to-primary/5" },
  { icon: Shield, title: "Allergy Testing", desc: "Comprehensive allergy assessments and treatment plans.", color: "from-accent/10 to-accent/5" },
];

const ServicesSection = () => (
  <section id="services" className="relative py-24">
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-secondary/30 via-transparent to-secondary/30" />
    <div className="container relative mx-auto px-4">
      <div className="mb-16 text-center">
        <span className="mb-3 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
          What We Offer
        </span>
        <h2 className="font-heading text-3xl font-bold text-foreground md:text-4xl">
          Comprehensive Pediatric Care
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
          From newborn checkups to adolescent health, we provide expert care at every stage
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <div
            key={s.title}
            className="group relative overflow-hidden rounded-2xl border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${s.color} opacity-0 transition-opacity group-hover:opacity-100`} />
            <div className="relative">
              <div className="mb-5 inline-flex rounded-2xl bg-primary/10 p-3.5 text-primary transition-all group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-lg group-hover:shadow-primary/20">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 font-heading text-lg font-bold">{s.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
