import { useTiltEffect } from "@/hooks/useMousePosition";
import { cn } from "@/lib/utils";
import React from "react";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  tilt?: boolean;
  glow?: boolean;
}

export function GlassCard({ children, className, tilt = true, glow = false }: GlassCardProps) {
  const { ref, transform, onMouseMove, onMouseLeave } = useTiltEffect(8);

  return (
    <div
      ref={tilt ? ref : undefined}
      onMouseMove={tilt ? onMouseMove : undefined}
      onMouseLeave={tilt ? onMouseLeave : undefined}
      className={cn(
        "glass rounded-xl p-6 border-gradient transition-all duration-500",
        glow && "hover:glow-sm",
        className
      )}
      style={{
        transform: tilt ? transform : undefined,
        transition: "transform 0.2s ease-out",
      }}
    >
      {children}
    </div>
  );
}
