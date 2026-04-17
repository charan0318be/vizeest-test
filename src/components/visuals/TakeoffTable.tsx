const rows = [
  { mark: "B1", type: "W24×68", len: "32'-6\"", qty: "4", status: "verified" },
  { mark: "C1", type: "W14×90", len: "18'-0\"", qty: "6", status: "verified" },
  { mark: "BR1", type: "HSS6×6×3/8", len: "22'-4\"", qty: "8", status: "review" },
  { mark: "PL1", type: "PL ¾×12", len: "2'-0\"", qty: "12", status: "verified" },
  { mark: "L1", type: "L4×4×3/8", len: "8'-6\"", qty: "16", status: "verified" },
];

const TakeoffTable = ({ className = "", compact = false }: { className?: string; compact?: boolean }) => (
  <div className={`relative w-full h-full bg-background/60 rounded-lg overflow-hidden flex flex-col ${className}`}>
    <div className="absolute inset-0 bg-gradient-to-b from-primary/3 to-transparent pointer-events-none" />
    <div className="px-3 py-2 border-b border-border/30 flex items-center justify-between">
      <span className="text-[10px] font-mono text-primary font-bold">TAKEOFF — BOM EXTRACT</span>
      <span className="text-[10px] font-mono text-muted-foreground">46 members</span>
    </div>
    <div className="flex-1 overflow-hidden">
      <table className="w-full text-[10px]">
        <thead>
          <tr className="border-b border-border/20">
            {["Mark", "Section", "Length", "Qty", "Status"].map(h => (
              <th key={h} className="px-2 py-1.5 text-left text-muted-foreground font-medium">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {(compact ? rows.slice(0, 3) : rows).map((r, i) => (
            <tr key={i} className="border-b border-border/10 hover:bg-primary/5 transition-colors">
              <td className="px-2 py-1.5 font-mono text-foreground font-semibold">{r.mark}</td>
              <td className="px-2 py-1.5 text-muted-foreground">{r.type}</td>
              <td className="px-2 py-1.5 text-muted-foreground">{r.len}</td>
              <td className="px-2 py-1.5 text-foreground font-semibold">{r.qty}</td>
              <td className="px-2 py-1.5">
                <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase ${
                  r.status === "verified" 
                    ? "bg-emerald-500/15 text-emerald-400" 
                    : "bg-amber-500/15 text-amber-400"
                }`}>{r.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default TakeoffTable;
