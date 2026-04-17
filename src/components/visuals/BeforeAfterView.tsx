import { X, Check } from "lucide-react";

interface BeforeAfterProps {
  beforeTitle?: string;
  afterTitle?: string;
  beforeItems?: string[];
  afterItems?: string[];
  className?: string;
}

const BeforeAfterView = ({
  beforeTitle = "Before",
  afterTitle = "With VizeEst",
  beforeItems = ["Manual sheet counting", "Scattered RFI notes", "Guesswork on connections"],
  afterItems = ["Automated member detection", "Visual verification trail", "Connection-aware scope"],
  className = "",
}: BeforeAfterProps) => (
  <div className={`relative w-full h-full bg-background/50 rounded-lg overflow-hidden grid grid-cols-2 gap-0 ${className}`}>
    {/* Before */}
    <div className="border-r border-border/20 p-4 flex flex-col">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-5 h-5 rounded-full bg-red-500/20 flex items-center justify-center">
          <X className="w-3 h-3 text-red-400" />
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-red-400">{beforeTitle}</span>
      </div>
      <div className="space-y-2 flex-1">
        {beforeItems.map((item, i) => (
          <div key={i} className="flex items-start gap-2">
            <div className="w-1 h-1 rounded-full bg-red-400/50 mt-1.5 flex-shrink-0" />
            <span className="text-[10px] text-muted-foreground/70 leading-tight">{item}</span>
          </div>
        ))}
      </div>
      <div className="mt-2 h-1 rounded-full bg-red-500/10 overflow-hidden">
        <div className="h-full w-1/3 bg-red-500/30 rounded-full" />
      </div>
      <span className="text-[9px] text-red-400/50 mt-1">Low confidence</span>
    </div>
    {/* After */}
    <div className="p-4 flex flex-col bg-primary/[0.02]">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center">
          <Check className="w-3 h-3 text-emerald-400" />
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">{afterTitle}</span>
      </div>
      <div className="space-y-2 flex-1">
        {afterItems.map((item, i) => (
          <div key={i} className="flex items-start gap-2">
            <div className="w-1 h-1 rounded-full bg-emerald-400/50 mt-1.5 flex-shrink-0" />
            <span className="text-[10px] text-muted-foreground leading-tight">{item}</span>
          </div>
        ))}
      </div>
      <div className="mt-2 h-1 rounded-full bg-emerald-500/10 overflow-hidden">
        <div className="h-full w-[90%] bg-emerald-500/30 rounded-full" />
      </div>
      <span className="text-[9px] text-emerald-400/50 mt-1">High confidence</span>
    </div>
  </div>
);

export default BeforeAfterView;
