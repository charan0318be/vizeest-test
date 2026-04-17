import { ArrowRight, Check } from "lucide-react";

interface Step {
  label: string;
  status: "done" | "active" | "pending";
}

const defaultSteps: Step[] = [
  { label: "Upload", status: "done" },
  { label: "Detect", status: "done" },
  { label: "Verify", status: "active" },
  { label: "Export", status: "pending" },
];

const WorkflowPipeline = ({ steps = defaultSteps, className = "" }: { steps?: Step[]; className?: string }) => (
  <div className={`relative w-full h-full bg-background/50 rounded-lg overflow-hidden flex items-center justify-center px-4 ${className}`}>
    <div className="absolute inset-0 bg-gradient-to-r from-primary/3 via-transparent to-secondary/3 pointer-events-none" />
    <div className="flex items-center gap-2 sm:gap-3 relative z-10 flex-wrap justify-center">
      {steps.map((step, i) => (
        <div key={i} className="flex items-center gap-2 sm:gap-3">
          <div className="flex flex-col items-center gap-1.5">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold transition-all ${
              step.status === "done"
                ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                : step.status === "active"
                ? "bg-primary/20 text-primary border border-primary/40 shadow-[0_0_12px_hsl(var(--primary)/0.3)]"
                : "bg-muted/30 text-muted-foreground border border-border/30"
            }`}>
              {step.status === "done" ? <Check className="w-4 h-4" /> : String(i + 1).padStart(2, "0")}
            </div>
            <span className={`text-[10px] font-medium ${
              step.status === "active" ? "text-primary" : "text-muted-foreground"
            }`}>{step.label}</span>
          </div>
          {i < steps.length - 1 && (
            <ArrowRight className={`w-3.5 h-3.5 mt-[-14px] ${
              step.status === "done" ? "text-emerald-400/50" : "text-muted-foreground/30"
            }`} />
          )}
        </div>
      ))}
    </div>
  </div>
);

export default WorkflowPipeline;
