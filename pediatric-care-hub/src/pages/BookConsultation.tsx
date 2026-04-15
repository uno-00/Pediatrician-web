import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CalendarCheck, CheckCircle } from "lucide-react";
import { addAppointment } from "@/lib/appointments";
import { useToast } from "@/hooks/use-toast";

const timeSlots = [
  "8:00 AM", "8:30 AM", "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM",
  "11:00 AM", "11:30 AM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
  "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM",
];

const BookConsultation = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    parentName: "", childName: "", childAge: "", phone: "", email: "",
    date: "", time: "", reason: "",
  });

  const handleChange = (field: string, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addAppointment(form);
    toast({ title: "Appointment Booked!", description: "We'll confirm your appointment shortly." });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto flex flex-col items-center justify-center px-4 py-24 text-center">
          <div className="rounded-full bg-primary/10 p-6">
            <CheckCircle className="h-16 w-16 text-primary" />
          </div>
          <h2 className="mt-6 font-heading text-3xl font-bold">Booking Confirmed!</h2>
          <p className="mt-3 max-w-md text-muted-foreground">
            Thank you for booking with LittleCare. We'll send a confirmation to your email shortly.
          </p>
          <div className="mt-6 flex gap-3">
            <Button onClick={() => setSubmitted(false)}>Book Another</Button>
            <Button variant="outline" onClick={() => navigate("/")}>Back to Home</Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container mx-auto max-w-2xl px-4 py-16">
        <Card className="border-0 shadow-lg">
          <CardHeader className="text-center">
            <div className="mx-auto mb-3 inline-flex rounded-full bg-primary/10 p-3">
              <CalendarCheck className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-heading text-2xl">Book a Consultation</CardTitle>
            <CardDescription>Fill in the details below and we'll get back to you</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="parentName">Parent/Guardian Name</Label>
                  <Input id="parentName" required value={form.parentName} onChange={(e) => handleChange("parentName", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="childName">Child's Name</Label>
                  <Input id="childName" required value={form.childName} onChange={(e) => handleChange("childName", e.target.value)} />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="childAge">Child's Age</Label>
                  <Input id="childAge" placeholder="e.g. 3 years" required value={form.childAge} onChange={(e) => handleChange("childAge", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" type="tel" required value={form.phone} onChange={(e) => handleChange("phone", e.target.value)} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" required value={form.email} onChange={(e) => handleChange("email", e.target.value)} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="date">Preferred Date</Label>
                  <Input id="date" type="date" min={today} required value={form.date} onChange={(e) => handleChange("date", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Preferred Time</Label>
                  <Select onValueChange={(v) => handleChange("time", v)} required>
                    <SelectTrigger><SelectValue placeholder="Select time" /></SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((t) => (
                        <SelectItem key={t} value={t}>{t}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="reason">Reason for Visit</Label>
                <Textarea id="reason" placeholder="Briefly describe your concern..." required value={form.reason} onChange={(e) => handleChange("reason", e.target.value)} />
              </div>
              <Button type="submit" size="lg" className="w-full rounded-full">
                <CalendarCheck className="mr-2 h-5 w-5" /> Confirm Booking
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
};

export default BookConsultation;
