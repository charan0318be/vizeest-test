const ScopeValidation = ({ className = "" }: { className?: string }) => (
  <div className={`relative w-full h-full bg-background/50 rounded-lg overflow-hidden ${className}`}>
    <div className="absolute inset-0 bg-gradient-to-br from-primary/3 to-secondary/3 pointer-events-none" />
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid meet">
      {/* Structure outline */}
      <line x1="50" y1="30" x2="50" y2="170" stroke="hsl(var(--primary))" strokeWidth="2.5" opacity="0.7" />
      <line x1="150" y1="30" x2="150" y2="170" stroke="hsl(var(--primary))" strokeWidth="2.5" opacity="0.7" />
      <line x1="250" y1="30" x2="250" y2="170" stroke="hsl(var(--primary))" strokeWidth="2.5" opacity="0.7" />
      <line x1="45" y1="40" x2="155" y2="40" stroke="hsl(var(--secondary))" strokeWidth="2" opacity="0.6" />
      <line x1="145" y1="40" x2="255" y2="40" stroke="hsl(var(--secondary))" strokeWidth="2" opacity="0.6" />
      <line x1="45" y1="100" x2="155" y2="100" stroke="hsl(var(--secondary))" strokeWidth="2" opacity="0.6" />
      {/* Missing member - dashed */}
      <line x1="145" y1="100" x2="255" y2="100" stroke="hsl(var(--destructive, 0 84% 60%))" strokeWidth="2" strokeDasharray="6 4" opacity="0.8" />
      {/* Warning flag */}
      <rect x="175" y="82" width="50" height="14" rx="3" fill="hsl(var(--destructive, 0 84% 60%))" opacity="0.2" />
      <text x="200" y="92" textAnchor="middle" fill="hsl(var(--destructive, 0 84% 60%))" fontSize="7" fontWeight="bold">MISSING</text>
      {/* Verified checks */}
      <circle cx="100" cy="40" r="8" fill="hsl(var(--primary))" opacity="0.15" />
      <text x="100" y="43" textAnchor="middle" fill="hsl(var(--primary))" fontSize="10">✓</text>
      <circle cx="200" cy="40" r="8" fill="hsl(var(--primary))" opacity="0.15" />
      <text x="200" y="43" textAnchor="middle" fill="hsl(var(--primary))" fontSize="10">✓</text>
      <circle cx="100" cy="100" r="8" fill="hsl(var(--primary))" opacity="0.15" />
      <text x="100" y="103" textAnchor="middle" fill="hsl(var(--primary))" fontSize="10">✓</text>
    </svg>
    <div className="absolute top-2 left-2 px-2 py-1 rounded bg-primary/10 border border-primary/20">
      <span className="text-[10px] font-mono text-primary">SCOPE CHECK</span>
    </div>
    <div className="absolute bottom-2 right-2 flex gap-2">
      <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-500/15 text-emerald-400">3 OK</span>
      <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-red-500/15 text-red-400">1 FLAG</span>
    </div>
  </div>
);

export default ScopeValidation;
