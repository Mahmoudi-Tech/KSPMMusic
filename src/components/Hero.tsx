import { motion, type Variants } from "framer-motion";
import { useMemo } from "react";
import {
  AudioLines,
  Download,
  Music2,
  Play,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { NoteGlyph } from "./Logo";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } },
};

function Equalizer({ bars = 28, className = "" }: { bars?: number; className?: string }) {
  const items = useMemo(
    () =>
      Array.from({ length: bars }, () => ({
        dur: 0.9 + Math.random() * 1.4,
        delay: Math.random() * 2,
        h: 20 + Math.random() * 80,
      })),
    [bars]
  );
  return (
    <div className={`flex items-end gap-[3px] ${className}`} aria-hidden="true">
      {items.map((b, i) => (
        <span
          key={i}
          className="min-w-[2px] flex-1 origin-bottom rounded-full bg-gradient-to-t from-primary/70 to-secondary/90"
          style={{
            height: `${b.h}%`,
            animation: `eq ${b.dur}s ease-in-out ${b.delay}s infinite alternate`,
          }}
        />
      ))}
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-24 pt-32 lg:pt-40">
      {/* Ambient orbs */}
      <div className="pointer-events-none absolute -top-44 right-[-10%] h-[520px] w-[520px] animate-float-a rounded-full bg-primary/20 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-[-15%] left-[-8%] h-[460px] w-[460px] rounded-full bg-secondary/15 blur-[130px]" />

      {/* Grid texture */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_65%_60%_at_50%_38%,black,transparent)]" />

      {/* Ambient equalizer strip */}
      <Equalizer
        bars={60}
        className="pointer-events-none absolute inset-x-0 bottom-8 hidden h-24 px-12 opacity-20 md:flex"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2 lg:gap-10 lg:px-8"
      >
        {/* Copy */}
        <div className="text-center lg:text-start">
          <motion.div variants={item} className="mb-7 inline-flex">
            <span className="glass inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-bold text-secondary">
              <Sparkles className="h-4 w-4" />
              الإصدار الجديد متاح الآن — v1.1
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mb-6 text-4xl font-black leading-[1.25] sm:text-5xl xl:text-[3.6rem]"
          >
            استمع إلى <span className="text-grad">موسيقاك المفضلة</span> بلا حدود
          </motion.h1>

          <motion.p variants={item} className="mx-auto mb-10 max-w-xl leading-8 text-white/60 lg:mx-0">
            Kspm Music هو تطبيقك المثالي للاستماع إلى الموسيقى مجاناً. آلاف الأغاني، قوائم تشغيل
            مخصصة، جودة صوت عالية، وتجربة فريدة بلا إعلانات مزعجة.
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              href="#download"
              className="group flex items-center gap-2.5 rounded-full bg-gradient-to-l from-primary to-secondary px-8 py-4 font-extrabold text-[#04120a] shadow-[0_14px_40px_rgba(29,185,84,0.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_55px_rgba(29,185,84,0.55)]"
            >
              <Download className="h-5 w-5 transition-transform duration-300 group-hover:translate-y-0.5" />
              تحميل الآن مجاناً
            </a>
            <a
              href="#features"
              className="glass flex items-center gap-2.5 rounded-full px-8 py-4 font-extrabold text-white transition-all duration-300 hover:border-primary/50 hover:bg-primary/10 hover:text-secondary"
            >
              <Play className="h-4 w-4 fill-current" />
              اكتشف المميزات
            </a>
          </motion.div>

          {/* Trust row */}
          <motion.div variants={item} className="mt-12 flex flex-wrap items-center justify-center gap-6 lg:justify-start">
            <div className="glass flex items-center gap-3 rounded-2xl px-5 py-3">
              <span className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                ))}
              </span>
              <span className="text-sm font-extrabold">4.9</span>
              <span className="h-4 w-px bg-white/15" />
              <span className="text-sm font-bold text-white/60">+2M تقييم</span>
            </div>
            <div className="glass flex items-center gap-3 rounded-2xl px-5 py-3">
              <Equalizer bars={7} className="h-6 w-16" />
              <span className="text-sm font-bold text-white/60">
                <span className="font-black text-secondary">+10M</span> مستخدم نشط
              </span>
            </div>
          </motion.div>
        </div>

        {/* Visual */}
        <motion.div variants={item} className="relative mx-auto w-full max-w-[480px]">
          <div className="relative mx-auto aspect-square w-[300px] sm:w-[400px]">
            {/* Pulse rings */}
            <span className="absolute inset-0 -m-7 animate-pulse-ring rounded-full border border-primary/30" />
            <span
              className="absolute inset-0 -m-7 animate-pulse-ring rounded-full border border-secondary/25"
              style={{ animationDelay: "1.6s" }}
            />

            {/* Glow */}
            <div className="absolute inset-0 scale-125 rounded-full bg-primary/20 blur-[80px]" />

            {/* Spinning vinyl */}
            <div
              className="absolute inset-0 animate-spin-slower rounded-full"
              style={{
                background:
                  "repeating-radial-gradient(circle at center, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1.5px, rgba(255,255,255,0.015) 1.5px, rgba(255,255,255,0.015) 7px), radial-gradient(circle, #0d2b1a 0%, #07190e 58%, #050f08 100%)",
                boxShadow:
                  "0 0 100px rgba(29,185,84,0.28), inset 0 0 70px rgba(0,0,0,0.65)",
              }}
            >
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "conic-gradient(from 10deg, transparent 0deg, rgba(255,255,255,0.09) 30deg, transparent 70deg, transparent 190deg, rgba(255,255,255,0.06) 225deg, transparent 260deg)",
                }}
              />
              <div className="absolute inset-0 m-auto flex h-[36%] w-[36%] items-center justify-center rounded-full bg-gradient-to-br from-secondary via-primary to-[#0c6e33] shadow-[0_0_60px_rgba(29,185,84,0.55)]">
                <NoteGlyph className="h-[56%] w-[56%] text-[#04120a]" />
              </div>
              <div className="absolute inset-0 m-auto h-3.5 w-3.5 rounded-full bg-darker ring-1 ring-black/50" />
            </div>

            {/* Floating chip: no ads */}
            <div className="glass absolute -top-2 right-0 z-10 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-[0_18px_40px_rgba(0,0,0,0.35)] animate-float-a sm:-right-10">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/20 ring-1 ring-primary/40">
                <ShieldCheck className="h-5 w-5 text-secondary" />
              </span>
              <span className="leading-tight">
                <b className="block text-sm">بدون إعلانات</b>
                <small className="block text-xs text-white/55">استماع نقي 100%</small>
              </span>
            </div>

            {/* Floating chip: quality */}
            <div
              className="glass absolute left-0 top-1/3 z-10 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-[0_18px_40px_rgba(0,0,0,0.35)] animate-float-b sm:-left-10"
              style={{ animationDelay: "1.2s" }}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/20 ring-1 ring-primary/40">
                <AudioLines className="h-5 w-5 text-secondary" />
              </span>
              <span className="leading-tight">
                <b className="block text-sm">جودة 320kbps</b>
                <small className="block text-xs text-white/55">صوت استثنائي</small>
              </span>
            </div>

            {/* Mini player */}
            <div className="glass absolute -bottom-9 right-1/2 z-10 w-64 translate-x-1/2 rounded-2xl p-3 shadow-[0_24px_50px_rgba(0,0,0,0.45)]">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-secondary to-[#0c6e33]">
                  <Music2 className="h-5 w-5 text-[#04120a]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-extrabold">Kspm Mix — الليلة</p>
                  <div className="mt-1.5 h-1 rounded-full bg-white/15">
                    <div className="h-full w-2/3 rounded-full bg-gradient-to-l from-primary to-secondary" />
                  </div>
                </div>
                <span className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary text-[#04120a] transition-transform hover:scale-110">
                  <Play className="h-4 w-4 fill-current" />
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
