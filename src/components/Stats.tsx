import { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";
import Reveal from "./Reveal";

function Counter({ to, decimals = 0 }: { to: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.9,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = v.toFixed(decimals);
      },
    });
    return () => controls.stop();
  }, [inView, to, decimals]);

  return <span ref={ref}>0</span>;
}

const STATS = [
  { value: 10, suffix: "M+", decimals: 0, label: "مستخدم نشط" },
  { value: 50, suffix: "M+", decimals: 0, label: "أغنية" },
  { value: 4.9, suffix: "★", decimals: 1, label: "تقييم المتجر" },
  { value: 150, suffix: "+", decimals: 0, label: "دولة حول العالم" },
];

export default function Stats() {
  return (
    <section className="relative py-10 lg:py-14">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.03] px-6 py-9 text-center transition-all duration-500 hover:border-primary/35 hover:bg-white/[0.05]">
                <span className="pointer-events-none absolute -bottom-10 left-1/2 h-24 w-40 -translate-x-1/2 rounded-full bg-primary/10 blur-2xl transition-all duration-500 group-hover:bg-primary/25" />
                <h2 className="mb-2 text-4xl font-black tracking-tight sm:text-5xl">
                  <span className="text-grad">
                    <Counter to={s.value} decimals={s.decimals} />
                    {s.suffix}
                  </span>
                </h2>
                <p className="text-sm font-bold text-white/55">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
