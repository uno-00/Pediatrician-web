import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, LayoutDashboard, LockKeyhole, Activity } from "lucide-react";
import { isAdminAuthenticated, isAdminLocked, loginAdmin } from "@/lib/adminAuth";
import { useToast } from "@/hooks/use-toast";

const features = [
  {
    icon: LayoutDashboard,
    title: "Real-time Dashboard",
    description: "Track pending, confirmed, and completed appointments in one place.",
  },
  {
    icon: LockKeyhole,
    title: "Secure Access",
    description: "Use an isolated admin panel flow that is separate from patient pages.",
  },
  {
    icon: Activity,
    title: "Operational Insights",
    description: "Review trends and update appointment statuses quickly during clinic hours.",
  },
];

const AdminLanding = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  if (isAdminAuthenticated()) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    const isValid = loginAdmin(username.trim(), password);
    if (isValid) {
      navigate("/admin/dashboard");
      return;
    }

    if (isAdminLocked()) {
      toast({
        title: "Too many attempts",
        description: "Login is temporarily locked. Please wait 5 minutes and try again.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Access denied",
      description: "Invalid username or password.",
      variant: "destructive",
    });
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-background via-background to-secondary/30">
      <div className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />

      <header className="relative border-b bg-card/80 backdrop-blur-lg">
        <div className="container mx-auto flex items-center justify-between px-4 py-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-primary/10 p-2">
              <ShieldCheck className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">LittleCare</p>
              <p className="font-heading text-lg font-bold">Admin Portal</p>
            </div>
          </div>
          <Button asChild variant="outline">
            <Link to="/">Back to Website</Link>
          </Button>
        </div>
      </header>

      <main className="container relative mx-auto px-4 py-16 md:py-24">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              Protected admin access
            </span>
            <h1 className="mt-5 font-heading text-4xl font-extrabold leading-tight md:text-6xl">
              Manage appointments with a clean, modern dashboard
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground md:text-lg">
              Sign in to a secure admin workspace built for fast triage, clear status updates, and smoother daily clinic operations.
            </p>

            <div className="mt-10 grid max-w-2xl gap-4 sm:grid-cols-3">
              {features.map((feature) => (
                <Card key={feature.title} className="border-border/80 bg-card/80 shadow-md">
                  <CardHeader>
                    <div className="mb-2 inline-flex w-fit rounded-xl bg-primary/10 p-2">
                      <feature.icon className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-base">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>

          <Card className="mx-auto w-full max-w-md border-border/80 bg-card/90 shadow-xl">
            <CardHeader>
              <CardTitle>Admin Login</CardTitle>
              <CardDescription>
                Enter your username and password.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="admin-username">
                    Username
                  </Label>
                  <Input
                    id="admin-username"
                    autoComplete="username"
                    className="bg-background"
                    placeholder="Enter username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="admin-password">
                    Password
                  </Label>
                  <Input
                    id="admin-password"
                    type="password"
                    autoComplete="current-password"
                    className="bg-background"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full">
                  Sign In
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default AdminLanding;
