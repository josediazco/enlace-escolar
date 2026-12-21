"use client";

import { useEffect, useRef, useState } from "react";

const STATS = [
  { value: 10, prefix: "+", label: "Colegios atendidos" },
  { value: 80, prefix: "+", label: "Talleres realizados" },
  { value: 1600, prefix: "+", label: "Personas capacitadas" },
] as const;

function useCountUp(target: number, active: boolean, duration = 1400) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const animationDuration = reduceMotion ? 0 : duration;

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress =
        animationDuration === 0
          ? 1
          : Math.min((now - start) / animationDuration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setValue(Math.round(target * eased));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, duration, target]);

  return value;
}

function StatCard({
  value,
  prefix,
  label,
  active,
}: {
  value: number;
  prefix: string;
  label: string;
  active: boolean;
}) {
  const current = useCountUp(value, active);

  return (
    <div className="rounded-2xl bg-white px-6 py-8 text-center shadow-sm ring-1 ring-[#0F2A44]/8">
      <p className="text-4xl font-semibold tracking-tight text-[#1E6F6D] sm:text-5xl">
        {prefix}
        {current.toLocaleString("es-CL")}
      </p>
      <p className="mt-3 text-sm font-medium text-[#1E293B] sm:text-base">
        {label}
      </p>
    </div>
  );
}

export function CountUpStats() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="grid gap-5 md:grid-cols-3">
      {STATS.map((stat) => (
        <StatCard key={stat.label} {...stat} active={active} />
      ))}
    </div>
  );
}
