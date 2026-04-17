import { useState } from "react";
import { z } from "zod";
import { ScrollReveal } from "@/components/ScrollReveal";
import { GlassCard } from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { ArrowRight, Calendar, CheckCircle2, Shield } from "lucide-react";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  company: z.string().trim().min(1, "Company is required").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  role: z.string().trim().min(1, "Role is required").max(100),
});

export function LeadCaptureCTA() {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse({
      name: fd.get("name"),
      company: fd.get("company"),
      email: fd.get("email"),
      role: fd.get("role"),
    });
    if (!parsed.success) {
      toast({
        title: "Please check the form",
        description: parsed.error.issues[0]?.message ?? "Invalid input",
        variant: "destructive",
      });
      return;
    }
    setSubmitting(true);
    // Placeholder: open mailto with a prefilled body. Replace with backend later.
    const { name, company, email, role } = parsed.data;
    const subject = encodeURIComponent(`Demo request — ${company}`);
    const body = encodeURIComponent(
      `Name: ${name}\nCompany: ${company}\nEmail: ${email}\nRole: ${role}\n\nI'd like to book a VizeEst demo.`
    );
    window.location.href = `mailto:hello@vizeest.com?subject=${subject}&body=${body}`;
    setTimeout(() => {
      setSubmitting(false);
      setDone(true);
      toast({ title: "Request ready", description: "Your email client should now be open. We'll reply within one business day." });
    }, 600);
  };

  return (
    <section id="contact" className="py-28 relative overflow-hidden scroll-mt-24">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal>
            <p className="text-sm font-medium text-primary uppercase tracking-widest mb-3">Get Started</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-5">
              Book your <span className="text-gradient">free pilot takeoff.</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Tell us a little about your team. We'll walk you through VizeEst on a real drawing of yours and show exactly where it saves time and tightens scope.
            </p>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-primary" /> 30-minute personalized demo</li>
              <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-primary" /> Free pilot takeoff on your own job</li>
              <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-primary" /> No credit card. No commitment.</li>
              <li className="flex items-center gap-3"><Shield className="w-5 h-5 text-primary" /> SOC 2 • ISO 27001 • GDPR</li>
            </ul>
          </ScrollReveal>

          <ScrollReveal delay={150} direction="right">
            <GlassCard glow className="p-6 sm:p-8">
              {done ? (
                <div className="text-center py-8">
                  <CheckCircle2 className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold text-foreground mb-2">Thanks — we got it.</h3>
                  <p className="text-muted-foreground">A VizeEst specialist will reach out within one business day.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name" className="mb-1.5 block">Full name</Label>
                      <Input id="name" name="name" required maxLength={100} placeholder="Jane Doe" />
                    </div>
                    <div>
                      <Label htmlFor="company" className="mb-1.5 block">Company</Label>
                      <Input id="company" name="company" required maxLength={100} placeholder="Acme Steel" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="email" className="mb-1.5 block">Work email</Label>
                    <Input id="email" name="email" type="email" required maxLength={255} placeholder="jane@acmesteel.com" />
                  </div>
                  <div>
                    <Label htmlFor="role" className="mb-1.5 block">Your role</Label>
                    <Input id="role" name="role" required maxLength={100} placeholder="Chief Estimator" />
                  </div>
                  <Button type="submit" size="lg" disabled={submitting} className="w-full bg-gradient-primary text-primary-foreground hover:opacity-90 group">
                    {submitting ? "Sending…" : "Book my demo"}
                    <ArrowRight className="w-4 h-4 ml-1 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                  <a
                    href="https://portal.vizeest.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Calendar className="w-4 h-4" />
                    Or pick a time on our calendar
                  </a>
                </form>
              )}
            </GlassCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
