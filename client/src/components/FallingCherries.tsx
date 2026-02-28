import { useEffect, useState } from "react";

interface Cherry {
  id: string;
  left: string;
  drift: string;
  size: string;
  duration: string;
  opacity: string;
}

export function FallingCherries() {
  const [cherries, setCherries] = useState<Cherry[]>([]);

  useEffect(() => {
    // Replicating the exact cherry rain from vanilla JS
    const interval = setInterval(() => {
      const count = Math.random() < 0.6 ? 1 : 2;
      const newCherries: Cherry[] = Array.from({ length: count }).map(() => ({
        id: Math.random().toString(36).substring(2, 9),
        left: `${Math.random() * 100}vw`, // use vw instead of window.innerWidth for consistency
        drift: `${(Math.random() * 140 - 70).toFixed(0)}px`,
        size: `${(Math.random() * 10 + 10).toFixed(0)}px`,
        duration: `${(Math.random() * 5 + 6).toFixed(2)}s`,
        opacity: (Math.random() * 0.35 + 0.45).toFixed(2),
      }));

      setCherries((prev) => [...prev, ...newCherries]);

      // Cleanup cherries after they finish falling (~12 seconds max)
      setTimeout(() => {
        setCherries((prev) => prev.filter((c) => !newCherries.find((n) => n.id === c.id)));
      }, 12000);
    }, 900);

    return () => clearInterval(interval);
  }, []);

  return (
    <div id="cherry-rain" aria-hidden="true" className="fixed inset-0 pointer-events-none z-[2]">
      {cherries.map((cherry) => (
        <div
          key={cherry.id}
          className="falling-cherry"
          style={{
            left: cherry.left,
            width: cherry.size,
            height: cherry.size,
            opacity: cherry.opacity,
            animationDuration: cherry.duration,
            // @ts-ignore - custom property for animation
            "--drift": cherry.drift,
          }}
        />
      ))}
    </div>
  );
}
