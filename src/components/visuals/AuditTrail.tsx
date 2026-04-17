import { Eye, GitBranch, Shield } from "lucide-react";

const steps = [
  { icon: Eye, label: "Drawing Read", detail: "Sheet S2.1 parsed", color: "text-primary" },
  { icon: GitBranch, label: "Members Detected", detail: "46 members → BOM", color: "text-secondary" },
  { icon: Shield, label: "Review Complete", detail: "3 adjustments logged", color: "text-emerald-400" },
];

const AuditTrail = ({ className = "" }: { className?: string }) => (
  <div className={`relative w-full h-full bg-background/50 rounded-lg overflow-hidden p-4 flex flex-col justify-center ${className}`}>
    <div className="absolute inset-0 bg-gradient-to-b from-primary/3 to-transparent pointer-events-none" />
    <div className="px-2 mb-3">
      <span className="text-[10px] font-mono text-primary font-bold">AUDIT TRAIL</span>
    </div>
    <div className="relative space-y-0">
      {steps.map((step, i) => (
        <div key={i} className="flex items-start gap-3 relative">
          {/* Vertical line */}
          {i < steps.length - 1 && (
            <div className="absolute left-[15px] top-8 w-px h-6 bg-border/30" />
          )}
          <div className={`w-8 h-8 rounded-lg bg-background border border-border/30 flex items-center justify-center flex-shrink-0 ${step.color}`}>
            <step.icon className="w-3.5 h-3.5" />
          </div>
          <div className="pb-4">
            <span className="text-[11px] font-semibold text-foreground block leading-tight">{step.label}</span>
            <span className="text-[10px] text-muted-foreground">{step.detail}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default AuditTrail;
