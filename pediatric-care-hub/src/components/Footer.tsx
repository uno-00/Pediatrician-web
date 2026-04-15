import { Baby, Phone, Mail, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="border-t bg-secondary/50 py-12">
    <div className="container mx-auto grid gap-8 px-4 md:grid-cols-3">
      <div>
        <div className="mb-3 flex items-center gap-2">
          <div className="rounded-xl bg-primary p-2">
            <Baby className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-heading text-lg font-bold">LittleCare</span>
        </div>
        <p className="text-sm text-muted-foreground">
          Compassionate pediatric care for your little ones. Your child's health is our priority.
        </p>
      </div>
      <div>
        <h4 className="mb-3 font-heading font-semibold">Contact</h4>
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2"><Phone className="h-4 w-4" /> 09353621724</div>
          <div className="flex items-center gap-2"><Mail className="h-4 w-4" /> ysavictori00@gmail.com</div>
          <div className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Cabiao, Nueva Ecija</div>
        </div>
      </div>
      <div>
        <h4 className="mb-3 font-heading font-semibold">Hours</h4>
        <div className="space-y-1 text-sm text-muted-foreground">
          <p>Mon – Fri: 8:00 AM – 6:00 PM</p>
          <p>Saturday: 9:00 AM – 2:00 PM</p>
          <p>Sunday: Closed</p>
        </div>
      </div>
    </div>
    <div className="container mx-auto mt-8 border-t px-4 pt-6 text-center text-xs text-muted-foreground">
      © 2026 LittleCare Pediatrics. All rights reserved.
    </div>
  </footer>
);

export default Footer;
