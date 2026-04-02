"use client";

import Image from "next/image";
import { useI18n } from "@/lib/i18n";
import CountUp from "@/components/react-bits/CountUp";
import AnimatedContent from "@/components/react-bits/AnimatedContent";
import ScrollFloat from "@/components/react-bits/ScrollFloat";

export default function About() {
  const { t } = useI18n();

  return (
    <section
      id="about"
      className="ambient-transition relative isolate bg-[radial-gradient(circle_at_top,rgba(200,132,45,0.08),transparent_32%),#1A1209] py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimatedContent distance={60} duration={0.8} threshold={0.2}>
          <h2 className="mb-12 text-center font-heading text-3xl tracking-[-0.02em] text-[#F5E6D0] sm:mb-16 sm:text-4xl md:text-5xl">
            {t("about.title")}
          </h2>
        </AnimatedContent>

        <div className="mb-16 grid items-center gap-10 lg:mb-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="mx-auto max-w-3xl lg:mx-0">
            <ScrollFloat
              animationDuration={1.15}
              stagger={0.008}
              scrollStart="top bottom-=8%"
              scrollEnd="bottom center"
              containerClassName="my-0"
              textClassName="!font-body !text-[clamp(1rem,2.4vw,1.35rem)] !font-normal !leading-[1.8] !text-[#B89B75]"
            >
              {t("about.description")}
            </ScrollFloat>
          </div>

          <AnimatedContent
            distance={70}
            duration={0.9}
            threshold={0.2}
            className="mx-auto w-full max-w-md lg:max-w-none"
          >
            <div className="relative">
              <div className="absolute inset-x-10 -bottom-6 top-6 rounded-full bg-[#C8842D]/20 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-[#4A3828]/60 bg-[linear-gradient(180deg,rgba(52,41,25,0.96),rgba(26,18,9,0.98))] p-3 shadow-[0_24px_70px_rgba(0,0,0,0.35)]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.4rem]">
                  <Image
                    src="/food/platters/hot_plate_for_two.png"
                    alt={t("about.highlightAlt")}
                    fill
                    sizes="(max-width: 1024px) 100vw, 38vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(26,18,9,0.04),rgba(26,18,9,0.6))]" />
                </div>
                <div className="flex flex-col gap-4 px-3 pb-3 pt-5 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="mb-2 text-xs uppercase tracking-[0.28em] text-[#C8842D]">
                      {t("about.highlightEyebrow")}
                    </p>
                    <p className="font-heading text-2xl tracking-[-0.02em] text-[#F5E6D0]">
                      {t("about.highlightTitle")}
                    </p>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#B89B75]">
                      {t("about.highlightNote")}
                    </p>
                  </div>
                  <span className="inline-flex w-fit items-center rounded-full border border-[#C8842D]/25 bg-[#C8842D]/10 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-[#F2C27A] shadow-[0_0_16px_rgba(200,132,45,0.12)]">
                    {t("about.highlightBadge")}
                  </span>
                </div>
              </div>
            </div>
          </AnimatedContent>
        </div>

        <AnimatedContent distance={80} duration={1} threshold={0.2} delay={0.2}>
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
            <div className="rounded-2xl border border-[#4A3828]/60 bg-[linear-gradient(180deg,rgba(52,41,25,0.96),rgba(42,31,20,0.98))] p-7 text-center shadow-[0_16px_50px_rgba(0,0,0,0.24)] sm:p-8">
              <div className="mb-2 flex items-center justify-center gap-1">
                <CountUp
                  to={4.5}
                  from={0}
                  duration={2}
                  className="font-heading text-5xl text-[#C8842D] sm:text-6xl"
                  separator=""
                />
              </div>
              <div className="mb-2 flex items-center justify-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`h-4 w-4 ${i < 4 ? "text-[#C8842D]" : "text-[#C8842D]/50"}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 0 0-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 0 0 .951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="font-body text-sm uppercase tracking-[0.18em] text-[#B89B75]">
                {t("about.rating")}
              </p>
            </div>

            <div className="rounded-2xl border border-[#4A3828]/60 bg-[linear-gradient(180deg,rgba(52,41,25,0.96),rgba(42,31,20,0.98))] p-7 text-center shadow-[0_16px_50px_rgba(0,0,0,0.24)] sm:p-8">
              <div className="mb-2 flex items-center justify-center">
                <CountUp
                  to={1000}
                  from={0}
                  duration={2.5}
                  className="font-heading text-5xl text-[#C8842D] sm:text-6xl"
                  separator=","
                />
                <span className="font-heading text-5xl text-[#C8842D] sm:text-6xl">+</span>
              </div>
              <p className="font-body text-sm uppercase tracking-[0.18em] text-[#B89B75]">
                {t("about.reviews")}
              </p>
            </div>

            <div className="rounded-2xl border border-[#4A3828]/60 bg-[linear-gradient(180deg,rgba(52,41,25,0.96),rgba(42,31,20,0.98))] p-7 text-center shadow-[0_16px_50px_rgba(0,0,0,0.24)] sm:p-8">
              <div className="mb-2 flex items-center justify-center">
                <svg className="h-12 w-12 text-[#C8842D] sm:h-14 sm:w-14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M6 5h9.5a1 1 0 0 1 .997 1.083l-.66 8.25A3 3 0 0 1 12.847 17H8.153a3 3 0 0 1-2.99-2.667L4.503 6.083A1 1 0 0 1 5.5 5Zm10.5 2.5h1a2.5 2.5 0 0 1 0 5h-1"
                  />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 2.5v3M11 2.5v3M14 2.5v3" />
                </svg>
              </div>
              <p className="font-body text-sm uppercase tracking-[0.18em] text-[#B89B75]">
                {t("about.tradition")}
              </p>
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
