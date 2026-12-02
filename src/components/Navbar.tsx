import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import Logo from "./Logo";

const LINKS = [
  { href: "#home", label: "الرئيسية" },
  { href: "#features", label: "المميزات" },
  { href: "#download", label: "التحميل" },
  { href: "#contact", label: "تواصل" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-white/10 bg-darker/85 shadow-[0_10px_40px_rgba(0,0,0,0.45)]"
          : "border-white/5 bg-darker/40"
      } backdrop-blur-xl`}
    >
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#home" className="flex items-center gap-3">
          <Logo className="h-11 w-11 drop-shadow-[0_0_18px_rgba(29,185,84,0.55)]" />
          <span className="text-xl font-black tracking-tight">
            Kspm <span className="text-grad">Music</span>
          </span>
        </a>

        <ul className="hidden items-center gap-9 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group relative py-2 text-[15px] font-bold text-white/80 transition-colors hover:text-secondary"
              >
                {l.label}
                <span className="absolute -bottom-0.5 right-0 h-0.5 w-0 rounded-full bg-gradient-to-l from-primary to-secondary transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#download"
            className="hidden items-center gap-2 rounded-full bg-gradient-to-l from-primary to-secondary px-6 py-2.5 text-sm font-extrabold text-[#04120a] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(29,185,84,0.45)] sm:flex"
          >
            <Download className="h-4 w-4" />
            تحميل التطبيق
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="القائمة"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition-colors hover:border-primary/50 hover:text-secondary lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/5 bg-darker/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="space-y-1 px-5 py-4">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 font-bold text-white/85 transition-colors hover:bg-white/5 hover:text-secondary"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="#download"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-primary to-secondary px-4 py-3 font-extrabold text-[#04120a]"
                >
                  <Download className="h-4 w-4" />
                  تحميل التطبيق
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
