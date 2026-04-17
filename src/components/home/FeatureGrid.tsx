import { ScrollReveal } from "@/components/ScrollReveal";
import { GlassCard } from "@/components/GlassCard";
import { Eye, Zap, Shield, FileText, CheckCircle, Workflow } from "lucide-react";

const features = [
  {
    icon: Eye,
    title: "Visual Verification",
    description: "See the structure more clearly before you commit to the number. Verification becomes faster, and confidence becomes easier to build.",
  },
  {
    icon: Zap,
    title: "Takeoff Acceleration",
    description: "Move through takeoffs faster with a workflow built to reduce manual rechecking and mental reconstruction.",
  },
  {
    icon: Shield,
    title: "Scope Confidence",
    description: "Catch missing items, unclear interpretation, and scope earlier before they become bid risk or downstream headaches.",
  },
  {
    icon: FileText,
    title: "Quote Readiness",
    description: "Reach pricing with stronger internal confidence. The estimator stays accountable. The workflow just helps them with clarity.",
  },
  {
    icon: CheckCircle,
    title: "Review Confidence",
    description: "Give reviewers and leaders a workflow that is easier to understand, explained before the quote goes out.",
  },
  {
    icon: Workflow,
    title: "Estimator Workflow",
    description: "From drawing upload to final confidence. A practical flow built for real estimation workflow, not just a flashy output.",
  },
];

export function FeatureGrid() {
  return (
    <section className="py-24 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-base font-medium text-primary uppercase tracking-widest mb-3">What You Get</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Faster takeoffs with <span className="text-gradient">stronger accuracy.</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              The edge is not just faster counting. The edge is helping estimators understand what they are pricing with more clarity and less hesitation.
            </p>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto mt-3">
              That creates better output quality, better internal trust, and a workflow your team can actually stand behind.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <ScrollReveal key={feature.title} delay={i * 100}>
              <GlassCard glow className="h-full group">
                <div className="w-14 h-14 rounded-xl bg-gradient-primary-subtle flex items-center justify-center mb-5 transition-all duration-500 group-hover:scale-110 group-hover:bg-gradient-primary">
                  <feature.icon className="w-7 h-7 text-primary transition-colors duration-500 group-hover:text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed text-justify">{feature.description}</p>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
