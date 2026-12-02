import { Music4 } from "lucide-react";

const ITEMS = [
  "استماع بلا حدود",
  "جودة صوت 320kbps",
  "بدون إعلانات مزعجة",
  "تحميل غير محدود",
  "قوائم تشغيل ذكية",
  "مزامنة سحابية",
  "موسيقى من +150 دولة",
  "ملايين الأغاني",
];

export default function Marquee() {
  return (
    <section dir="ltr" className="relative overflow-hidden border-y border-white/5 bg-white/[0.02] py-5">
      <div className="flex w-max animate-[marquee-x_32s_linear_infinite]">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center">
            {ITEMS.map((t, i) => (
              <span
                key={i}
                dir="rtl"
                className="flex items-center gap-3 px-7 text-base font-extrabold text-white/50"
              >
                <Music4 className="h-4 w-4 text-primary/70" />
                {t}
              </span>
            ))}
          </div>
        ))}
      </div>
      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-darker to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-darker to-transparent" />
    </section>
  );
}
