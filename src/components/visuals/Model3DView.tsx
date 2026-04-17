const Model3DView = ({ className = "", highlight = false }: { className?: string; highlight?: boolean }) => (
  <div className={`relative w-full h-full bg-background/50 rounded-lg overflow-hidden ${className}`}>
    {/* Ambient glow */}
    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
    {/* Isometric steel structure */}
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 220" preserveAspectRatio="xMidYMid meet">
      {/* Base grid perspective */}
      <line x1="40" y1="160" x2="160" y2="200" stroke="hsl(var(--muted-foreground))" strokeWidth="0.4" opacity="0.3" />
      <line x1="40" y1="160" x2="160" y2="120" stroke="hsl(var(--muted-foreground))" strokeWidth="0.4" opacity="0.3" />
      <line x1="280" y1="160" x2="160" y2="200" stroke="hsl(var(--muted-foreground))" strokeWidth="0.4" opacity="0.3" />
      <line x1="280" y1="160" x2="160" y2="120" stroke="hsl(var(--muted-foreground))" strokeWidth="0.4" opacity="0.3" />

      {/* Vertical columns */}
      <line x1="80" y1="40" x2="80" y2="170" stroke="hsl(var(--primary))" strokeWidth="3.5" />
      <line x1="160" y1="20" x2="160" y2="155" stroke="hsl(var(--primary))" strokeWidth="3.5" />
      <line x1="240" y1="40" x2="240" y2="170" stroke="hsl(var(--primary))" strokeWidth="3.5" />

      {/* Top beams - 3D effect */}
      <line x1="80" y1="40" x2="160" y2="20" stroke="hsl(var(--secondary))" strokeWidth="3" />
      <line x1="160" y1="20" x2="240" y2="40" stroke="hsl(var(--secondary))" strokeWidth="3" />

      {/* Mid beams */}
      <line x1="80" y1="100" x2="160" y2="85" stroke="hsl(var(--secondary))" strokeWidth="2.5" opacity="0.8" />
      <line x1="160" y1="85" x2="240" y2="100" stroke="hsl(var(--secondary))" strokeWidth="2.5" opacity="0.8" />

      {/* Diagonal bracing */}
      <line x1="80" y1="40" x2="160" y2="85" stroke="hsl(var(--primary))" strokeWidth="1.5" opacity="0.5" />
      <line x1="240" y1="40" x2="160" y2="85" stroke="hsl(var(--primary))" strokeWidth="1.5" opacity="0.5" />

      {/* Connection nodes */}
      {[
        [80, 40], [160, 20], [240, 40],
        [80, 100], [160, 85], [240, 100],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="4" fill="hsl(var(--primary))" opacity="0.9">
          {highlight && <animate attributeName="r" values="4;6;4" dur="2s" repeatCount="indefinite" begin={`${i * 0.3}s`} />}
        </circle>
      ))}

      {highlight && (
        <>
          {/* Connection tag */}
          <rect x="170" y="10" width="60" height="16" rx="3" fill="hsl(var(--primary))" opacity="0.2" />
          <text x="200" y="21" textAnchor="middle" fill="hsl(var(--primary))" fontSize="8" fontWeight="bold">VERIFIED</text>
        </>
      )}
    </svg>
    <div className="absolute top-2 right-2 px-2 py-1 rounded bg-secondary/10 border border-secondary/20">
      <span className="text-[10px] font-mono text-secondary">3D MODEL</span>
    </div>
  </div>
);

export default Model3DView;
