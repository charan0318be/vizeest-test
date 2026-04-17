import { ScrollReveal } from "@/components/ScrollReveal";
import { GlassCard } from "@/components/GlassCard";
import { HardHat, Ruler, Calculator } from "lucide-react";

const audiences = [
  {
    icon: HardHat,
    title: "For Steel Fabricators",
    description: "Give your business a takeoff workflow that improves speed, accuracy, and internal confidence without removing the estimator from the center of the process.",
  },
  {
    icon: Ruler,
    title: "For Detailers",
    description: "Support detailers with clearer visual understanding, fewer misses, and better coordination with estimators.",
  },
  {
    icon: Calculator,
    title: "For Estimators",
    description: "Less guessing. More visual confidence. Estimators can work faster and more accurately without giving up control.",
  },
];

export function WhoItHelps() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-base font-medium text-primary uppercase tracking-widest mb-3">Who It Helps</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Three stakeholders. One shared need.{" "}
              <span className="text-gradient">A takeoff process built around confidence.</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6">
          {audiences.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 150}>
              <GlassCard glow className="h-full group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl" />
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-primary-subtle flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110 group-hover:bg-gradient-primary">
                    <item.icon className="w-8 h-8 text-primary transition-colors duration-500 group-hover:text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed text-justify">{item.description}</p>
                </div>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
