const DrawingView = ({ className = "" }: { className?: string }) => (
  <div className={`relative w-full h-full bg-background/50 rounded-lg overflow-hidden ${className}`}>
    {/* Grid */}
    <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="hsl(var(--primary))" strokeWidth="0.3" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
    {/* Beams & Columns */}
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid meet">
      {/* Columns */}
      <line x1="60" y1="40" x2="60" y2="170" stroke="hsl(var(--primary))" strokeWidth="3" opacity="0.8" />
      <line x1="150" y1="40" x2="150" y2="170" stroke="hsl(var(--primary))" strokeWidth="3" opacity="0.8" />
      <line x1="240" y1="40" x2="240" y2="170" stroke="hsl(var(--primary))" strokeWidth="3" opacity="0.8" />
      {/* Beams */}
      <line x1="55" y1="50" x2="155" y2="50" stroke="hsl(var(--secondary))" strokeWidth="2.5" opacity="0.7" />
      <line x1="145" y1="50" x2="245" y2="50" stroke="hsl(var(--secondary))" strokeWidth="2.5" opacity="0.7" />
      <line x1="55" y1="110" x2="155" y2="110" stroke="hsl(var(--secondary))" strokeWidth="2.5" opacity="0.7" />
      <line x1="145" y1="110" x2="245" y2="110" stroke="hsl(var(--secondary))" strokeWidth="2.5" opacity="0.7" />
      {/* Braces */}
      <line x1="60" y1="50" x2="150" y2="110" stroke="hsl(var(--primary))" strokeWidth="1.5" opacity="0.4" strokeDasharray="4 3" />
      <line x1="150" y1="50" x2="240" y2="110" stroke="hsl(var(--primary))" strokeWidth="1.5" opacity="0.4" strokeDasharray="4 3" />
      {/* Dimension lines */}
      <line x1="60" y1="180" x2="150" y2="180" stroke="hsl(var(--muted-foreground))" strokeWidth="0.5" />
      <text x="105" y="192" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="8" opacity="0.6">W24×68</text>
      <line x1="150" y1="180" x2="240" y2="180" stroke="hsl(var(--muted-foreground))" strokeWidth="0.5" />
      <text x="195" y="192" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="8" opacity="0.6">W24×68</text>
      {/* Labels */}
      <text x="60" y="35" textAnchor="middle" fill="hsl(var(--primary))" fontSize="7" fontWeight="bold">C1</text>
      <text x="150" y="35" textAnchor="middle" fill="hsl(var(--primary))" fontSize="7" fontWeight="bold">C2</text>
      <text x="240" y="35" textAnchor="middle" fill="hsl(var(--primary))" fontSize="7" fontWeight="bold">C3</text>
    </svg>
    {/* Title badge */}
    <div className="absolute top-2 left-2 px-2 py-1 rounded bg-primary/10 border border-primary/20">
      <span className="text-[10px] font-mono text-primary">PLAN VIEW — S2.1</span>
    </div>
  </div>
);

export default DrawingView;
