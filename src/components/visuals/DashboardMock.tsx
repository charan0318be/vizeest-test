const DashboardMock = ({ 
  variant = "fabricator",
  className = "" 
}: { 
  variant?: "fabricator" | "estimator" | "detailer";
  className?: string;
}) => {
  const configs = {
    fabricator: {
      title: "BID OVERVIEW",
      stats: [
        { label: "Active Bids", value: "12", trend: "+3" },
        { label: "Win Rate", value: "34%", trend: "+8%" },
        { label: "Avg Turnaround", value: "2.1d", trend: "-40%" },
      ],
    },
    estimator: {
      title: "ESTIMATOR WORKSPACE",
      stats: [
        { label: "Active Takeoffs", value: "5", trend: "" },
        { label: "Members Verified", value: "234", trend: "+46" },
        { label: "Sheets Processed", value: "18", trend: "" },
      ],
    },
    detailer: {
      title: "DETAILER COORDINATION",
      stats: [
        { label: "Scope Items", value: "89", trend: "" },
        { label: "Flags Raised", value: "4", trend: "" },
        { label: "Annotations", value: "23", trend: "+7" },
      ],
    },
  };

  const c = configs[variant];

  return (
    <div className={`relative w-full h-full bg-background/50 rounded-lg overflow-hidden flex flex-col ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-br from-primary/3 to-secondary/3 pointer-events-none" />
      {/* Header */}
      <div className="px-3 py-2 border-b border-border/20 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-emerald-400" />
        <span className="text-[10px] font-mono text-primary font-bold">{c.title}</span>
      </div>
      {/* Stats */}
      <div className="grid grid-cols-3 gap-px bg-border/10 flex-1">
        {c.stats.map((s, i) => (
          <div key={i} className="bg-background/30 p-3 flex flex-col items-center justify-center">
            <span className="text-[9px] text-muted-foreground uppercase tracking-wider mb-1">{s.label}</span>
            <span className="text-lg font-bold text-foreground">{s.value}</span>
            {s.trend && (
              <span className="text-[9px] text-emerald-400 font-mono mt-0.5">{s.trend}</span>
            )}
          </div>
        ))}
      </div>
      {/* Activity bar */}
      <div className="px-3 py-2 border-t border-border/20 flex items-center gap-2">
        <div className="flex-1 h-1 rounded-full bg-muted/30 overflow-hidden">
          <div className="h-full w-3/4 bg-gradient-to-r from-primary/40 to-secondary/40 rounded-full" />
        </div>
        <span className="text-[9px] text-muted-foreground">75%</span>
      </div>
    </div>
  );
};

export default DashboardMock;
