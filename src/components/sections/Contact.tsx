"use client";

import dynamic from "next/dynamic";
import { useI18n } from "@/lib/i18n";
import FadeContent from "@/components/react-bits/FadeContent";
import AnimatedContent from "@/components/react-bits/AnimatedContent";

const Waves = dynamic(() => import("@/components/react-bits/Waves"), { ssr: false });

const mapsQuery = encodeURIComponent("U Kocoura, Nerudova 205/2, 118 00 Praha 1");
const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
const mapsEmbedUrl = `https://www.google.com/maps?q=${mapsQuery}&z=17&output=embed`;

export default function Contact() {
  const { t } = useI18n();

  return (
    <section
      id="contact"
      className="ambient-transition relative isolate overflow-hidden bg-[radial-gradient(circle_at_top,rgba(200,132,45,0.09),transparent_30%),#2A1F14] py-24 sm:py-32"
    >
      <div className="absolute inset-0 z-0 opacity-20">
        <Waves
          lineColor="#C8842D"
          backgroundColor="transparent"
          waveSpeedX={0.015}
          waveSpeedY={0.008}
          waveAmpX={30}
          waveAmpY={15}
          friction={0.92}
          tension={0.008}
          maxCursorMove={80}
          xGap={14}
          yGap={40}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimatedContent distance={60} duration={0.8} threshold={0.2}>
          <h2 className="mb-12 text-center font-heading text-3xl tracking-[-0.02em] text-[#F5E6D0] sm:mb-16 sm:text-4xl md:text-5xl">
            {t("contact.title")}
          </h2>
        </AnimatedContent>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          <FadeContent blur={true} duration={800} threshold={0.2} className="pointer-events-none">
            <div className="pointer-events-none h-[300px] overflow-hidden rounded-2xl border border-[#4A3828]/50 shadow-[0_8px_40px_rgba(0,0,0,0.3)] sm:h-[420px]">
              <iframe
                src={mapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, pointerEvents: "none" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="U Kocoura location map"
              />
            </div>
          </FadeContent>

          <FadeContent blur={true} duration={800} delay={200} threshold={0.2}>
            <div className="flex flex-col justify-center gap-8">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-[#C8842D]/20 bg-[#C8842D]/10">
                  <svg className="h-5 w-5 text-[#C8842D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657 13.414 20.9a1.998 1.998 0 0 1-2.827 0l-4.244-4.243a8 8 0 1 1 11.314 0Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  </svg>
                </div>
                <div>
                  <h3 className="mb-1 font-heading text-lg tracking-[-0.01em] text-[#F5E6D0]">
                    {t("contact.address")}
                  </h3>
                  <p className="font-body text-sm leading-relaxed text-[#B89B75]">
                    Nerudova 205/2
                    <br />
                    118 00 Praha 1 - Mala Strana
                    <br />
                    Czech Republic
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-[#C8842D]/20 bg-[#C8842D]/10">
                  <svg className="h-5 w-5 text-[#C8842D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  </svg>
                </div>
                <div>
                  <h3 className="mb-1 font-heading text-lg tracking-[-0.01em] text-[#F5E6D0]">
                    {t("contact.hours")}
                  </h3>
                  <p className="font-body text-sm text-[#B89B75]">{t("contact.hoursValue")}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-[#C8842D]/20 bg-[#C8842D]/10">
                  <svg className="h-5 w-5 text-[#C8842D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 0 1 2-2h3.28a1 1 0 0 1 .948.684l1.498 4.493a1 1 0 0 1-.502 1.21l-2.257 1.13a11.042 11.042 0 0 0 5.516 5.516l1.13-2.257a1 1 0 0 1 1.21-.502l4.493 1.498a1 1 0 0 1 .684.949V19a2 2 0 0 1-2 2h-1C9.716 21 3 14.284 3 6V5Z" />
                  </svg>
                </div>
                <div>
                  <h3 className="mb-1 font-heading text-lg tracking-[-0.01em] text-[#F5E6D0]">
                    {t("contact.phone")}
                  </h3>
                  <a
                    href="tel:+420257530107"
                    className="font-body text-sm text-[#B89B75] transition-[filter,opacity] duration-300 hover:opacity-100 hover:drop-shadow-[0_0_14px_rgba(200,132,45,0.16)]"
                  >
                    +420 257 530 107
                  </a>
                </div>
              </div>

              <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                <a
                  href={mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg border border-[#F6D08D]/18 bg-[linear-gradient(135deg,rgba(247,219,165,0.98),rgba(200,132,45,0.94))] px-6 py-3 text-sm font-medium uppercase tracking-wider text-[#1A1209] shadow-[0_6px_24px_rgba(200,132,45,0.24)] transition-[opacity,box-shadow,transform] duration-300 hover:-translate-y-px hover:opacity-95 hover:shadow-[0_14px_34px_rgba(200,132,45,0.22)] active:translate-y-px"
                >
                  {t("contact.openInMaps")}
                </a>
              </div>
            </div>
          </FadeContent>
        </div>
      </div>
    </section>
  );
}
