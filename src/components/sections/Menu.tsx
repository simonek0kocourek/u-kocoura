"use client";

import { startTransition, useMemo, useState } from "react";
import Image from "next/image";
import { useI18n } from "@/lib/i18n";
import { menuCategories } from "@/lib/menu-data";
import AnimatedContent from "@/components/react-bits/AnimatedContent";
import GradualBlur from "@/components/react-bits/GradualBlur";
import TiltedCard from "@/components/react-bits/TiltedCard";

export default function Menu() {
  const { lang, t } = useI18n();
  const [activeTab, setActiveTab] = useState("platters");

  const activeCategory = useMemo(
    () => menuCategories.find((category) => category.id === activeTab),
    [activeTab]
  );

  return (
    <section
      id="menu"
      className="ambient-transition relative isolate bg-[radial-gradient(circle_at_top,rgba(200,132,45,0.1),transparent_28%),#2A1F14] py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimatedContent distance={60} duration={0.8} threshold={0.2}>
          <h2 className="mb-12 text-center font-heading text-3xl tracking-[-0.02em] text-[#F5E6D0] sm:text-4xl md:text-5xl">
            {t("menu.title")}
          </h2>
        </AnimatedContent>

        <div className="mb-12 flex flex-wrap justify-center gap-2 sm:mb-16 sm:gap-3">
          {menuCategories.map((category) => {
            const isActive = activeTab === category.id;

            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  startTransition(() => setActiveTab(category.id));
                }}
                className={`group relative isolate overflow-hidden rounded-lg border px-4 py-2.5 text-xs font-medium uppercase tracking-wider transition-[transform,box-shadow,border-color,opacity] duration-300 sm:px-6 sm:text-sm ${
                  isActive
                    ? "border-[#C8842D]/28 text-[#F5E6D0] shadow-[0_10px_30px_rgba(200,132,45,0.16)]"
                    : "border-[#4A3828]/50 text-[#D5BB95]/82 hover:-translate-y-px hover:border-[#C8842D]/26 hover:shadow-[0_0_24px_rgba(200,132,45,0.08)]"
                }`}
              >
                <span className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,rgba(61,49,32,0.94),rgba(41,30,20,0.96))]" />
                <div
                  className={`pointer-events-none absolute inset-0 -z-10 transition-opacity duration-300 ${
                    isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                  }`}
                >
                  <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(245,230,208,0.14),rgba(200,132,45,0.08))]" />
                  <GradualBlur
                    target="parent"
                    position="top"
                    height="100%"
                    strength={2}
                    divCount={5}
                    curve="bezier"
                    exponential={true}
                    opacity={1}
                    className="rounded-lg"
                    style={{ inset: 0, zIndex: 0 }}
                  />
                </div>
                <span className="relative z-10">{category.label[lang]}</span>
              </button>
            );
          })}
        </div>

        <div key={activeTab} className="space-y-6">
          {activeTab === "platters" && activeCategory?.items[0] && (
            <AnimatedContent distance={80} duration={1} threshold={0.2}>
              <div className="mb-16 flex flex-col items-center gap-8 rounded-[1.75rem] border border-[#4A3828]/50 bg-[#1A1209] p-6 shadow-[0_16px_60px_rgba(0,0,0,0.3)] sm:p-8 lg:flex-row lg:gap-12">
                <div className="flex-shrink-0">
                  <TiltedCard
                    imageSrc="/food/platters/hot_plate_for_two.png"
                    altText={activeCategory.items[0].name[lang]}
                    captionText={activeCategory.items[0].name[lang]}
                    containerHeight="320px"
                    containerWidth="320px"
                    imageHeight="300px"
                    imageWidth="300px"
                    rotateAmplitude={10}
                    scaleOnHover={1.08}
                    showMobileWarning={false}
                    showTooltip={true}
                  />
                </div>
                <div className="flex-1 text-center lg:text-left">
                  {activeCategory.items[0].badge && (
                    <span className="mb-3 inline-block rounded-full border border-[#A63D2F]/30 bg-[#A63D2F]/20 px-3 py-1 text-xs font-medium uppercase tracking-wider text-[#E8724A]">
                      {activeCategory.items[0].badge[lang]}
                    </span>
                  )}
                  <h3 className="mb-3 font-heading text-2xl tracking-[-0.02em] text-[#F5E6D0] sm:text-3xl">
                    {activeCategory.items[0].name[lang]}
                  </h3>
                  <p className="mb-4 max-w-lg font-body leading-relaxed text-[#B89B75]">
                    {activeCategory.items[0].description[lang]}
                  </p>
                  <span className="font-heading text-2xl text-[#C8842D]">
                    {activeCategory.items[0].price}
                  </span>
                </div>
              </div>
            </AnimatedContent>
          )}

          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
            {activeCategory?.items
              .slice(activeTab === "platters" ? 1 : 0)
              .map((item, index) => (
                <AnimatedContent
                  key={`${activeTab}-${index}`}
                  distance={60}
                  duration={0.7}
                  threshold={0.1}
                  delay={index * 0.08}
                >
                  <div className="group flex gap-4 rounded-2xl border border-[#4A3828]/40 bg-[#1A1209] p-4 shadow-[0_8px_28px_rgba(0,0,0,0.18)] transition-[border-color,box-shadow,filter,transform] duration-300 hover:border-[#C8842D]/35 hover:shadow-[0_16px_45px_rgba(0,0,0,0.26)] hover:drop-shadow-[0_0_18px_rgba(200,132,45,0.08)] sm:gap-5 sm:p-5">
                    {item.image && (
                      <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl sm:h-28 sm:w-28">
                        <Image
                          src={item.image}
                          alt={item.name[lang]}
                          width={128}
                          height={128}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex items-start justify-between gap-3">
                        <h3 className="font-heading text-lg leading-tight tracking-[-0.01em] text-[#F5E6D0] sm:text-xl">
                          {item.name[lang]}
                        </h3>
                        <span className="flex-shrink-0 font-heading text-base whitespace-nowrap text-[#C8842D]">
                          {item.price}
                        </span>
                      </div>
                      {item.badge && (
                        <span className="mb-2 inline-block rounded-full border border-[#A63D2F]/30 bg-[#A63D2F]/20 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[#E8724A]">
                          {item.badge[lang]}
                        </span>
                      )}
                      <p className="line-clamp-3 font-body text-sm leading-relaxed text-[#B89B75]/85">
                        {item.description[lang]}
                      </p>
                    </div>
                  </div>
                </AnimatedContent>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
