import { useCallback, useRef, useState } from "react";

export function useTiltEffect(intensity = 10) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("");

  const onMouseMove = useCallback(
    (e: React.MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setTransform(
        `perspective(800px) rotateY(${x * intensity}deg) rotateX(${-y * intensity}deg)`
      );
    },
    [intensity]
  );

  const onMouseLeave = useCallback(() => {
    setTransform("perspective(800px) rotateY(0deg) rotateX(0deg)");
  }, []);

  return { ref, transform, onMouseMove, onMouseLeave };
}

export function useMagneticEffect(strength = 0.3) {
  const ref = useRef<HTMLButtonElement>(null);
  const [transform, setTransform] = useState("");

  const onMouseMove = useCallback(
    (e: React.MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      setTransform(`translate(${x * strength}px, ${y * strength}px)`);
    },
    [strength]
  );

  const onMouseLeave = useCallback(() => {
    setTransform("translate(0px, 0px)");
  }, []);

  return { ref, transform, onMouseMove, onMouseLeave };
}
