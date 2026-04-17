import DrawingView from "./DrawingView";
import Model3DView from "./Model3DView";

const SyncedViews = ({ className = "" }: { className?: string }) => (
  <div className={`relative w-full h-full bg-background/40 rounded-lg overflow-hidden grid grid-cols-2 gap-0 ${className}`}>
    <div className="relative border-r border-primary/10">
      <DrawingView />
      <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-background/80 border border-border/30">
        <span className="text-[9px] text-muted-foreground font-mono">2D PLAN</span>
      </div>
    </div>
    <div className="relative">
      <Model3DView highlight />
      <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-background/80 border border-border/30">
        <span className="text-[9px] text-muted-foreground font-mono">3D VIEW</span>
      </div>
    </div>
    {/* Connection indicator */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
      <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center shadow-[0_0_16px_hsl(var(--primary)/0.3)]">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M1 7h12M8 3l4 4-4 4" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  </div>
);

export default SyncedViews;
