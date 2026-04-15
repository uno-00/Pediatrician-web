import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Baby, Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const links = [
    { to: "/", label: "Home" },
    { to: "/#services", label: "Services", isHash: true },
    { to: "/book", label: "Book Consultation" },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b bg-card/90 backdrop-blur-lg">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="rounded-xl bg-gradient-to-br from-primary to-primary/80 p-2 shadow-md shadow-primary/20">
            <Baby className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-heading text-xl font-extrabold tracking-tight text-foreground">
            LittleCare
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) =>
            l.isHash ? (
              <a
                key={l.to}
                href={l.to}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {l.label}
              </a>
            ) : (
              <Link
                key={l.to}
                to={l.to}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location.pathname === l.to
                    ? "text-primary"
                    : "text-muted-foreground"
                }`}
              >
                {l.label}
              </Link>
            ),
          )}
          <Button asChild size="sm" className="rounded-full px-6 shadow-md shadow-primary/20">
            <Link to="/book">Book Now</Link>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button className="rounded-lg p-2 transition-colors hover:bg-secondary md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="animate-slide-up border-t bg-card px-4 pb-5 pt-2 md:hidden">
          {links.map((l) =>
            l.isHash ? (
              <a
                key={l.to}
                href={l.to}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
              >
                {l.label}
              </a>
            ) : (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
              >
                {l.label}
              </Link>
            ),
          )}
          <Button asChild size="sm" className="mt-3 w-full rounded-full">
            <Link to="/book" onClick={() => setOpen(false)}>
              Book Now
            </Link>
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
