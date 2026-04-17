import { ScrollReveal } from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const scrollToId = (id: string) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

export function PricingTeaser() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
        <ScrollReveal>
          <p className="text-sm font-medium text-primary uppercase tracking-widest mb-3">Pricing</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
            Start with adoption. <span className="text-gradient">Scale with usage.</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="flex flex-col sm:flex-row justify-center gap-6 mb-10">
            <p className="text-muted-foreground">Pro for teams getting started.</p>
            <p className="text-muted-foreground">Enterprise for larger rollout.</p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="group bg-gradient-primary text-primary-foreground hover:opacity-90" onClick={() => scrollToId("contact")}>
              Talk to Sales
              <ArrowRight className="w-4 h-4 ml-1 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
            <Button variant="outline" size="lg" onClick={() => window.open("https://portal.vizeest.com/", "_blank")}>
              Get Started Free
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
