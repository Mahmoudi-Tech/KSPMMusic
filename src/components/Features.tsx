import {
  Ban,
  Download,
  Globe,
  Headphones,
  ListMusic,
  RefreshCcw,
  Wand2,
} from "lucide-react";
import Reveal from "./Reveal";

const FEATURES = [
  {
    icon: Headphones,
    title: "جودة صوت استثنائية",
    desc: "استمتع بأعلى جودة صوت حتى 320kbps مع دعم الصوت المحيطي لمساحة استماع نقية تماماً.",
  },
  {
    icon: Download,
    title: "تحميل غير محدود",
    desc: "حمّل أغانيك المفضلة واستمع إليها بدون إنترنت في أي وقت وأي مكان كنت.",
  },
  {
    icon: ListMusic,
    title: "قوائم تشغيل ذكية",
    desc: "أنشئ قوائم تشغيلك الخاصة أو دع الذكاء الاصطناعي يقترح لك الأنسب لمزاجك.",
  },
  {
    icon: Ban,
    title: "بدون إعلانات",
    desc: "تجربة استماع نقية ومستمرة دون أي إعلانات مزعجة أو مقاطعات مفاجئة.",
  },
  {
    icon: Globe,
    title: "موسيقى عالمية",
    desc: "ملايين الأغاني من مختلف الدول والثقافات واللغات، تُحدَّث يومياً بأحدث الإصدارات.",
  },
  {
    icon: RefreshCcw,
    title: "مزامنة سحابية",
    desc: "زامن مكتبتك وقوائم التشغيل عبر جميع أجهزتك في لحظات، وأكمل من حيث توقفت.",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 lg:py-32">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-primary/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mb-16 text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-5 py-1.5 text-sm font-bold text-secondary">
            <Wand2 className="h-4 w-4" />
            المميزات
          </span>
          <h2 className="mb-4 text-3xl font-black sm:text-4xl lg:text-[2.6rem]">
            لماذا <span className="text-grad">Kspm Music</span>؟
          </h2>
          <p className="mx-auto max-w-xl text-lg text-white/55">
            كل ما تحتاجه لتجربة موسيقية استثنائية، في تطبيق واحد أنيق وسريع.
          </p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.1} className="h-full">
              <div className="group relative h-full overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.03] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-primary/40 hover:bg-white/[0.05] hover:shadow-[0_24px_60px_-12px_rgba(29,185,84,0.3)]">
                {/* Top gradient line */}
                <span className="absolute inset-x-0 top-0 h-[3px] origin-right scale-x-0 bg-gradient-to-l from-primary to-secondary transition-transform duration-500 group-hover:scale-x-100" />
                {/* Corner glow */}
                <span className="pointer-events-none absolute -left-16 -top-16 h-40 w-40 rounded-full bg-primary/0 blur-3xl transition-all duration-500 group-hover:bg-primary/15" />

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/25 to-secondary/10 ring-1 ring-primary/30 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                  <f.icon className="h-7 w-7 text-secondary" />
                </div>
                <h3 className="mb-3 text-xl font-extrabold">{f.title}</h3>
                <p className="leading-relaxed text-white/60">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
