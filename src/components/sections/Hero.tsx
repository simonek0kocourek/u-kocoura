"use client";

import dynamic from "next/dynamic";
import { useI18n } from "@/lib/i18n";
import ShinyText from "@/components/react-bits/ShinyText";

const Aurora = dynamic(() => import("@/components/react-bits/Aurora"), { ssr: false });

export default function Hero() {
  const { t } = useI18n();

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Aurora
          colorStops={["#2A1F14", "#C8842D", "#A63D2F"]}
          amplitude={1.2}
          blend={0.6}
          speed={0.4}
        />
      </div>

      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#1A1209]/60 via-[#1A1209]/30 to-[#1A1209]/80" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6">
        <div className="hero-entrance" style={{ animationDelay: "0.08s" }}>
          <h1 className="mb-6 font-heading text-5xl leading-[0.92] tracking-[-0.03em] sm:text-7xl md:text-8xl lg:text-[8.75rem] xl:text-[9.75rem]">
            <ShinyText
              text="U Kocoura"
              speed={3.2}
              delay={0.3}
              color="#E7D4B8"
              shineColor="#FFF9F0"
              spread={100}
              direction="left"
              yoyo={false}
              pauseOnHover={false}
              className="whitespace-nowrap drop-shadow-[0_0_28px_rgba(255,243,220,0.08)]"
            />
          </h1>
        </div>

        <div className="hero-entrance" style={{ animationDelay: "0.2s" }}>
          <p className="mx-auto mb-10 max-w-2xl font-body text-lg leading-relaxed text-[#B89B75] sm:text-xl md:text-2xl">
            {t("hero.tagline")}
          </p>
        </div>

        <div className="hero-entrance" style={{ animationDelay: "0.32s" }}>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#menu"
              onClick={(e) => handleScroll(e, "#menu")}
              className="inline-flex items-center rounded-lg border border-[#F6D08D]/18 bg-[linear-gradient(135deg,rgba(247,219,165,0.98),rgba(200,132,45,0.94))] px-8 py-3.5 text-sm font-medium uppercase tracking-wider text-[#1A1209] shadow-[0_6px_24px_rgba(200,132,45,0.24)] transition-[opacity,box-shadow,transform] duration-300 hover:-translate-y-px hover:opacity-95 hover:shadow-[0_14px_34px_rgba(200,132,45,0.22)] active:translate-y-px"
            >
              {t("hero.viewMenu")}
            </a>
            <a
              href="#contact"
              onClick={(e) => handleScroll(e, "#contact")}
              className="inline-flex items-center rounded-lg border border-[#C8842D]/42 bg-[linear-gradient(180deg,rgba(52,41,25,0.72),rgba(26,18,9,0.84))] px-8 py-3.5 text-sm font-medium uppercase tracking-wider text-[#D6B17A] shadow-[inset_0_0_0_1px_rgba(200,132,45,0.04)] transition-[opacity,box-shadow,transform,border-color] duration-300 hover:-translate-y-px hover:border-[#C8842D]/56 hover:opacity-100 hover:shadow-[0_10px_28px_rgba(0,0,0,0.22)] active:translate-y-px"
            >
              {t("hero.findUs")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
