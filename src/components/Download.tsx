import { Download as DownloadIcon, Music4, Smartphone, TabletSmartphone } from "lucide-react";
import Reveal from "./Reveal";
import { NoteGlyph } from "./Logo";

const APK_URL =
  "https://github.com/Mahmoudi-Tech/KSPM-Music/releases/download/v1.1/KSPM.Music_V1.1.apk";

function GooglePlayIcon({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 512 512" className={className} aria-hidden="true" fill="currentColor">
      <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z" />
    </svg>
  );
}

function AppStoreIcon({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 800 800" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M638.4 0H161.6C72.3 0 0 72.3 0 161.6v476.9C0 727.7 72.3 800 161.6 800h476.9c89.2 0 161.6-72.3 161.6-161.6V161.6C800 72.3 727.7 0 638.4 0z"
      />
      <path
        fill="#000"
        d="m396.6 183.8 16.2-28c10-17.5 32.3-23.4 49.8-13.4s23.4 32.3 13.4 49.8L319.9 462.4h112.9c36.6 0 57.1 43 41.2 72.8H143c-20.2 0-36.4-16.2-36.4-36.4s16.2-36.4 36.4-36.4h92.8l118.8-205.9-37.1-64.4c-10-17.5-4.1-39.6 13.4-49.8 17.5-10 39.6-4.1 49.8 13.4l15.9 28.1zM256.2 572.7l-35 60.7c-10 17.5-32.3 23.4-49.8 13.4S148 614.5 158 597l26-45c29.4-9.1 53.3-2.1 72.2 20.7zm301.4-110.1h94.7c20.2 0 36.4 16.2 36.4 36.4s-16.2 36.4-36.4 36.4h-52.6l35.5 61.6c10 17.5 4.1 39.6-13.4 49.8-17.5 10-39.6 4.1-49.8-13.4-59.8-103.7-104.7-181.3-134.5-233-30.5-52.6-8.7-105.4 12.8-123.3 23.9 41 59.6 102.9 107.3 185.5z"
      />
    </svg>
  );
}

export default function Download() {
  return (
    <section id="download" className="relative py-24 lg:py-32">
      <div className="pointer-events-none absolute right-1/2 top-1/2 h-[380px] w-[720px] translate-x-1/2 rounded-full bg-primary/10 blur-[150px]" />

      <div className="relative mx-auto max-w-5xl px-5 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-primary/25 bg-gradient-to-br from-primary/[0.14] via-white/[0.03] to-secondary/[0.1] p-10 text-center sm:p-16">
            {/* Watermark */}
            <Music4 className="pointer-events-none absolute -left-10 -top-10 h-56 w-56 rotate-12 text-primary/[0.08]" />
            <Music4 className="pointer-events-none absolute -bottom-14 -right-12 h-64 w-64 -rotate-12 text-primary/[0.07]" />

            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-secondary/10 px-5 py-1.5 text-sm font-bold text-secondary">
              <DownloadIcon className="h-4 w-4" />
              متاح مجاناً 100%
            </span>

            <h2 className="mb-4 text-3xl font-black sm:text-4xl lg:text-[2.6rem]">
              حمّل <span className="text-grad">Kspm Music</span> الآن
            </h2>
            <p className="mx-auto mb-12 max-w-lg text-lg leading-8 text-white/55">
              انضم إلى ملايين المستخدمين واستمتع بموسيقاك المفضلة أينما كنت — متاح مجاناً على أجهزة
              Android، وقريباً على iOS.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-5">
              {/* Google Play — live link */}
              <a
                href={APK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl bg-black px-7 py-3.5 ring-1 ring-white/15 transition-all duration-300 hover:-translate-y-1 hover:ring-primary/60 hover:shadow-[0_18px_45px_rgba(29,185,84,0.35)]"
              >
                <GooglePlayIcon className="h-8 w-8 text-white transition-transform duration-300 group-hover:scale-110" />
                <span className="flex flex-col items-start leading-tight">
                  <small className="text-[11px] font-medium text-white/55">حمّل الآن</small>
                  <span className="text-lg font-extrabold text-white">Google Play</span>
                </span>
              </a>

              {/* App Store — coming soon */}
              <div className="relative">
                <span className="absolute -left-3 -top-3 z-10 animate-blink-soft rounded-full bg-gradient-to-l from-primary to-secondary px-3 py-1 text-[11px] font-black text-[#04120a] shadow-[0_6px_16px_rgba(29,185,84,0.5)]">
                  قريباً
                </span>
                <div className="flex items-center gap-4 rounded-2xl border border-dashed border-white/25 bg-black/60 px-7 py-3.5 opacity-80">
                  <AppStoreIcon className="h-8 w-8" />
                  <span className="flex flex-col items-start leading-tight">
                    <small className="text-[11px] font-medium text-white/55">حمّل من</small>
                    <span className="text-lg font-extrabold text-white">App Store</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Meta chips */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-sm font-bold text-white/45">
              <span className="glass flex items-center gap-2 rounded-full px-4 py-1.5">
                <Smartphone className="h-4 w-4 text-secondary/80" />
                Android 8.0+
              </span>
              <span className="glass flex items-center gap-2 rounded-full px-4 py-1.5">
                <NoteGlyph className="h-3.5 w-3.5 text-secondary/80" />
                الإصدار v1.1
              </span>
              <span className="glass flex items-center gap-2 rounded-full px-4 py-1.5">
                <TabletSmartphone className="h-4 w-4 text-secondary/80" />
                هاتف وجهاز لوحي
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
