import { useMagneticEffect } from "@/hooks/useMousePosition";
import { cn } from "@/lib/utils";
import React from "react";

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  size?: "default" | "lg";
  children: React.ReactNode;
}

export function MagneticButton({ variant = "primary", size = "default", className, children, ...props }: MagneticButtonProps) {
  const { ref, transform, onMouseMove, onMouseLeave } = useMagneticEffect(0.3);

  const variants = {
    primary: "bg-gradient-primary text-primary-foreground glow-sm hover:glow-md",
    outline: "border border-border bg-transparent hover:border-primary/50 hover:bg-primary/5 text-foreground",
    ghost: "bg-transparent hover:bg-muted text-foreground",
  };

  const sizes = {
    default: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  return (
    <button
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={cn(
        "relative inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-300",
        variants[variant],
        sizes[size],
        className
      )}
      style={{ transform, transition: "transform 0.2s ease-out, box-shadow 0.3s ease" }}
      {...props}
    >
      {children}
    </button>
  );
}
