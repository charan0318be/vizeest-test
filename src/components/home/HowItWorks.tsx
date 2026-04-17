import { ScrollReveal } from "@/components/ScrollReveal";

const steps = [
  { num: "01", title: "Bring in the drawing", description: "Start with what your team already uses. No need to change how you begin the estimation process." },
  { num: "02", title: "See it in 3D", description: "Understand the building faster. What used to take time to mentally interpret becomes easier to verify." },
  { num: "03", title: "Estimate with confidence", description: "Price with less second guessing. Fewer pauses, fewer doubts, clearer decisions." },
  { num: "04", title: "Move forward stronger", description: "Cleaner review. Better trust. Easier conversations across the team before the number goes out." },
];

export function HowItWorks() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-muted/30 to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-base font-medium text-primary uppercase tracking-widest mb-3">How It Works</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Upload the drawing. Verify visually. <span className="text-gradient">Price with more confidence.</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/40 via-primary/20 to-transparent hidden sm:block" />

          <div className="space-y-10">
            {steps.map((step, i) => (
              <ScrollReveal key={step.num} delay={i * 150}>
                <div className="flex gap-6 sm:gap-8 items-start group">
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center transition-all duration-500 group-hover:bg-gradient-primary group-hover:glow-sm group-hover:scale-105">
                      <span className="text-lg font-bold text-muted-foreground transition-colors duration-500 group-hover:text-primary-foreground">{step.num}</span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <span className="text-xs font-bold text-primary/60 uppercase tracking-widest mb-1 block">Step {i + 1}</span>
                    <h3 className="text-xl font-semibold text-foreground mb-2">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-justify">{step.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
