import { ArrowRight, FileText, DollarSign, CheckSquare } from "lucide-react";

const QuotePipeline = ({ className = "" }: { className?: string }) => (
  <div className={`relative w-full h-full bg-background/50 rounded-lg overflow-hidden flex items-center justify-center px-4 ${className}`}>
    <div className="absolute inset-0 bg-gradient-to-r from-primary/3 to-secondary/3 pointer-events-none" />
    <div className="flex items-center gap-3 sm:gap-5 relative z-10">
      {/* Stage 1: Takeoff */}
      <div className="flex flex-col items-center gap-1.5">
        <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
          <FileText className="w-6 h-6 text-primary" />
        </div>
        <span className="text-[9px] font-mono text-muted-foreground">TAKEOFF</span>
        <span className="text-[8px] text-emerald-400">46 items</span>
      </div>
      <ArrowRight className="w-4 h-4 text-primary/30" />
      {/* Stage 2: Cost */}
      <div className="flex flex-col items-center gap-1.5">
        <div className="w-14 h-14 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center">
          <DollarSign className="w-6 h-6 text-secondary" />
        </div>
        <span className="text-[9px] font-mono text-muted-foreground">PRICING</span>
        <span className="text-[8px] text-amber-400">validating</span>
      </div>
      <ArrowRight className="w-4 h-4 text-primary/30" />
      {/* Stage 3: Quote */}
      <div className="flex flex-col items-center gap-1.5">
        <div className="w-14 h-14 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shadow-[0_0_12px_rgba(16,185,129,0.15)]">
          <CheckSquare className="w-6 h-6 text-emerald-400" />
        </div>
        <span className="text-[9px] font-mono text-emerald-400 font-bold">QUOTE</span>
        <span className="text-[8px] text-emerald-400/70">ready</span>
      </div>
    </div>
  </div>
);

export default QuotePipeline;
