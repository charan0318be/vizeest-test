import { ScrollReveal } from "@/components/ScrollReveal";

const textBadges = [
  "SOC 2 • ISO 27001 • GDPR",
  "Built for steel fabrication workflows",
  "Reduces takeoff uncertainty",
];

export function TrustBar() {
  return (
    <section className="py-12 border-y border-border/30 relative">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/[0.02] via-transparent to-secondary/[0.02] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
          {textBadges.map((badge, i) => (
            <ScrollReveal key={badge} delay={i * 80}>
              <div className="px-6 py-3 glass rounded-full text-sm font-medium text-muted-foreground hover:text-foreground transition-all duration-300 cursor-default hover:glow-sm hover:border-primary/30">
                {badge}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
