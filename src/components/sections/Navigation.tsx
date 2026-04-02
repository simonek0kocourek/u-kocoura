"use client";

import { useI18n } from "@/lib/i18n";
import GradualBlur from "@/components/react-bits/GradualBlur";
import ShinyText from "@/components/react-bits/ShinyText";

function CzechFlag({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 14" aria-hidden="true" className={className}>
      <rect width="20" height="7" fill="#F8F8F8" />
      <rect y="7" width="20" height="7" fill="#D7141A" />
      <path d="M0 0 9 7 0 14V0Z" fill="#11457E" />
    </svg>
  );
}

function UkFlag({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 14" aria-hidden="true" className={className}>
      <rect width="20" height="14" fill="#012169" />
      <path d="M0 0 20 14M20 0 0 14" stroke="#FFF" strokeWidth="4" />
      <path d="M0 0 20 14M20 0 0 14" stroke="#C8102E" strokeWidth="2" />
      <path d="M10 0V14M0 7h20" stroke="#FFF" strokeWidth="6" />
      <path d="M10 0V14M0 7h20" stroke="#C8102E" strokeWidth="3" />
    </svg>
  );
}

export default function Navigation() {
  const { lang, setLang, t } = useI18n();

  const navLinks = [
    { href: "#about", label: t("nav.about") },
    { href: "#menu", label: t("nav.menu") },
    { href: "#reviews", label: t("nav.reviews") },
    { href: "#contact", label: t("nav.findUs") },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed left-0 right-0 top-0 z-50">
      <div className="relative overflow-hidden">
        <div className="relative z-10 mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-8">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="shrink-0 font-heading text-xl tracking-[-0.02em] transition-[filter,opacity] duration-300 hover:opacity-100 hover:drop-shadow-[0_0_18px_rgba(245,230,208,0.16)] sm:text-2xl"
          >
            <ShinyText
              text="U Kocoura"
              speed={3.8}
              delay={0}
              color="#E7D4B8"
              shineColor="#FFF9F0"
              spread={112}
              direction="left"
              yoyo={false}
              pauseOnHover={false}
              className="drop-shadow-[0_0_16px_rgba(255,243,220,0.06)]"
            />
          </a>

          <div className="hidden min-w-0 flex-1 justify-center md:flex">
            <div className="flex items-center gap-1 rounded-full border border-[#4A3828]/40 bg-[linear-gradient(180deg,rgba(52,41,25,0.72),rgba(26,18,9,0.76))] p-2 shadow-[0_14px_34px_rgba(0,0,0,0.18)] backdrop-blur-md">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-[#EED9B9]/90 transition-[background-color,opacity,transform] duration-300 hover:-translate-y-px hover:bg-[#C8842D]/10 hover:opacity-100 lg:px-5"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setLang("cz")}
              aria-label="Switch to Czech"
              aria-pressed={lang === "cz"}
              className={`flex items-center gap-1 rounded-full px-2 py-1.5 text-xs font-medium transition-[opacity,transform,box-shadow,background-color] duration-300 ${
                lang === "cz"
                  ? "scale-105 bg-[#C8842D]/12 text-[#F5E6D0] shadow-[0_0_0_1px_rgba(200,132,45,0.22),0_0_18px_rgba(200,132,45,0.12)]"
                  : "opacity-72 hover:scale-105 hover:bg-[#342919]/80"
              }`}
            >
              <CzechFlag className="h-[14px] w-5 overflow-hidden rounded-[3px] shadow-[0_0_0_1px_rgba(255,255,255,0.12)]" />
              <span className="hidden text-[#B89B75] sm:inline">CZ</span>
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-label="Switch to English"
              aria-pressed={lang === "en"}
              className={`flex items-center gap-1 rounded-full px-2 py-1.5 text-xs font-medium transition-[opacity,transform,box-shadow,background-color] duration-300 ${
                lang === "en"
                  ? "scale-105 bg-[#C8842D]/12 text-[#F5E6D0] shadow-[0_0_0_1px_rgba(200,132,45,0.22),0_0_18px_rgba(200,132,45,0.12)]"
                  : "opacity-72 hover:scale-105 hover:bg-[#342919]/80"
              }`}
            >
              <UkFlag className="h-[14px] w-5 overflow-hidden rounded-[3px] shadow-[0_0_0_1px_rgba(255,255,255,0.12)]" />
              <span className="hidden text-[#B89B75] sm:inline">EN</span>
            </button>
          </div>
        </div>

        <GradualBlur
          target="parent"
          position="top"
          height="6rem"
          strength={2}
          divCount={5}
          curve="bezier"
          exponential={true}
          opacity={1}
          style={{ zIndex: 0 }}
        />
      </div>
    </nav>
  );
}
