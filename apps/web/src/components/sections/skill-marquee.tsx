import { useLayoutEffect, useRef } from "react";

import type { Skills } from "@/data";

const SPEED = 50;

export function SkillMarquee({ skills }: { skills: Skills[] }) {
  const stripRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;

    const apply = () => {
      const duration = strip.offsetWidth / 2 / SPEED;
      strip.style.animation = "none";
      void strip.offsetHeight;
      strip.style.animation = "";
      strip.style.animationDuration = `${duration * 1000}ms`;
    };

    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(strip);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={stripRef}
      className="absolute inset-y-0 left-0 flex w-max shrink-0 items-center animate-marquee motion-reduce:animate-none"
    >
      {[0, 1].map((group) => (
        <div key={group} aria-hidden={group === 1} className="flex shrink-0 gap-8 pr-8">
          {[...skills, ...skills].map((skill, i) => (
            <span key={`${group}-${i}`} className="text-muted-foreground text-sm shrink-0">
              {skill}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
