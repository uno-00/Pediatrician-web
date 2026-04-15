import { Award, Clock, Users, Heart } from "lucide-react";

const stats = [
  { icon: Users, value: "5,000+", label: "Happy Families", color: "text-primary" },
  { icon: Award, value: "15+", label: "Years Experience", color: "text-accent" },
  { icon: Clock, value: "Same Day", label: "Appointments", color: "text-primary" },
  { icon: Heart, value: "99%", label: "Satisfaction Rate", color: "text-accent" },
];

const testimonials = [
  {
    name: "Maricel Dela Cruz",
    text: "Kinabahan ako nung unang check-up ng baby ko, pero sobrang mahinahon ni Doc at malinaw magpaliwanag. Ramdam mong alaga talaga ang bata.",
    rating: 5,
  },
  {
    name: "Ruel Mendoza",
    text: "Mabilis at maayos ang booking. Nagka-fever anak ko sa umaga, nakakuha kami ng schedule agad within the day. Malaking tulong sa amin.",
    rating: 5,
  },
  {
    name: "Jenny Mae Santos",
    text: "Hindi minamadali yung consultation. Tinitingnan mabuti yung concern at binibigyan kami ng practical na advice na madaling sundan sa bahay.",
    rating: 5,
  },
];

const AboutSection = () => (
  <section className="relative overflow-hidden py-24">
    {/* Stats */}
    <div className="container mx-auto px-4">
      <div className="rounded-3xl bg-gradient-to-r from-primary to-primary/80 p-10 shadow-2xl shadow-primary/20 md:p-14">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="mx-auto mb-3 inline-flex rounded-2xl bg-primary-foreground/20 p-3">
                <s.icon className="h-7 w-7 text-primary-foreground" />
              </div>
              <p className="font-heading text-3xl font-extrabold text-primary-foreground md:text-4xl">{s.value}</p>
              <p className="mt-1 text-sm font-medium text-primary-foreground/80">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Testimonials */}
    <div className="container mx-auto mt-24 px-4">
      <div className="mb-14 text-center">
        <span className="mb-3 inline-block rounded-full bg-accent/10 px-4 py-1.5 text-sm font-semibold text-accent">
          Testimonials
        </span>
        <h2 className="font-heading text-3xl font-bold text-foreground md:text-4xl">
          What Parents Say
        </h2>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <div key={t.name} className="rounded-2xl border bg-card p-7 shadow-sm transition-shadow hover:shadow-lg">
            <div className="mb-4 flex gap-1">
              {Array.from({ length: t.rating }).map((_, i) => (
                <svg key={i} className="h-5 w-5 fill-accent text-accent" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground italic">"{t.text}"</p>
            <p className="text-sm font-semibold text-foreground">{t.name}</p>
            <p className="text-xs text-muted-foreground">Verified Parent from Nueva Ecija</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;
