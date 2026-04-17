import { ParticleBackground } from "@/components/ParticleBackground";
import heroWorkflow from "@/assets/hero-workflow.png";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";
import { GlassCard } from "@/components/GlassCard";
import { ArrowRight, Play } from "lucide-react";

const scrollToId = (id: string) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

export function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden">
      <ParticleBackground />

      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-float" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] animate-float-delayed" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <ScrollReveal>
              <button onClick={() => scrollToId("pricing")} className="inline-block mb-8">
                <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass text-xs font-medium text-primary animate-glow-pulse hover:bg-primary/5 transition-colors duration-300">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  Built for steel fabricators who want faster takeoffs with stronger estimator confidence
                </div>
              </button>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <h1 className="text-5xl sm:text-6xl lg:text-[4rem] font-light text-foreground leading-[1.08] tracking-tight mb-6">
                Faster takeoffs aren't enough. You need accuracy you can trust — with the{" "}
                <span className="text-gradient font-medium">estimator still in charge.</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p className="text-xl text-muted-foreground max-w-2xl mt-4 mb-10 leading-relaxed text-justify">
                VizeEst is an estimator sidekick built to help fabricators move faster with better accuracy. It gives estimators a clearer way to verify what they are seeing, reduce manual errors, and work with more confidence at every stage. Whether it is a new estimator or a senior one, the platform is there to support judgment, not take it away.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="flex flex-wrap items-center gap-4 mb-8">
                <Button
                  size="lg"
                  className="bg-gradient-primary text-primary-foreground hover:opacity-90 group"
                  onClick={() => scrollToId("contact")}
                >
                  Book a Demo
                  <ArrowRight className="w-4 h-4 ml-1 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
                <Button variant="outline" size="lg" className="group" onClick={() => scrollToId("how-it-works")}>
                  <Play className="w-4 h-4" />
                  See It In Action
                </Button>
              </div>
            </ScrollReveal>
          </div>

          {/* Right side - Visual */}
          <ScrollReveal delay={400} direction="right">
            <GlassCard tilt glow className="p-2 sm:p-3">
              <img
                src={heroWorkflow}
                alt="VizeEst platform showing 2D drawing with detected steel members, 3D verification view, and detection results table side by side"
                className="w-full h-auto rounded-xl img-embossed"
                loading="eager"
              />
            </GlassCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
