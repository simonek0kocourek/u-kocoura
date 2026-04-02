"use client";

import { useEffect, useMemo, useState } from "react";
import { useI18n } from "@/lib/i18n";
import FadeContent from "@/components/react-bits/FadeContent";
import AnimatedContent from "@/components/react-bits/AnimatedContent";
import Carousel from "@/components/react-bits/Carousel";
import SpotlightCard from "@/components/react-bits/SpotlightCard";

interface Review {
  name: string;
  stars: number;
  text: { en: string; cz: string };
}

const reviews: Review[] = [
  {
    name: "J.J.",
    stars: 5,
    text: {
      en: "Cozy atmosphere, authentic Czech food at great prices. The smoked platter for two was incredible - and it comes with two free beers! Can't beat that. Will definitely come back every time I visit Prague.",
      cz: "Utulna atmosfera, autenticka ceska kuchyne za skvele ceny. Uzena misa pro dva byla neuveritelna - a v cene jsou dve piva zdarma. To se neda prekonat. Rozhodne se vratim pokazde, kdyz budu v Praze.",
    },
  },
  {
    name: "Hong Nhung Pham",
    stars: 5,
    text: {
      en: "Our must visit restaurant in Praha. Love the atmosphere and the food is so authentic and incredible. Food, service, atmosphere - all 5/5.",
      cz: "Nas povinny podnik v Praze. Milujeme atmosferu a jidlo je tak autenticke a neuveritelne. Jidlo, obsluha i atmosfera - vse 5/5.",
    },
  },
  {
    name: "Lucie Bartoskova",
    stars: 5,
    text: {
      en: "An absolute gem in the very heart of Prague. The food is high quality, the portions are huge, and the beer is perfectly chilled. You can eat well here for 200-300 Kc per person.",
      cz: "Absolutni klenot v samem srdci Prahy. Jidlo je vysoce kvalitni, porce jsou obrovske a pivo je dokonale vychlazene. Najite se tu skvele za 200-300 Kc na osobu.",
    },
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(count)].map((_, i) => (
        <svg key={i} className="h-4 w-4 text-[#C8842D]" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 0 0-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 0 0 .951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  const { lang, t } = useI18n();
  const [carouselWidth, setCarouselWidth] = useState(320);

  useEffect(() => {
    const updateCarouselWidth = () => {
      setCarouselWidth(Math.min(window.innerWidth - 40, 360));
    };

    updateCarouselWidth();
    window.addEventListener("resize", updateCarouselWidth);

    return () => window.removeEventListener("resize", updateCarouselWidth);
  }, []);

  const carouselItems = useMemo(
    () =>
      reviews.map((review, index) => ({
        id: index + 1,
        title: review.name,
        description: review.text[lang],
        icon: (
          <svg className="h-[14px] w-[14px] text-[#F6D08D]" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983ZM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0Z" />
          </svg>
        ),
      })),
    [lang]
  );

  return (
    <section
      id="reviews"
      className="ambient-transition relative isolate bg-[radial-gradient(circle_at_top,rgba(200,132,45,0.08),transparent_34%),#1A1209] py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimatedContent distance={60} duration={0.8} threshold={0.2}>
          <h2 className="mb-4 text-center font-heading text-3xl tracking-[-0.02em] text-[#F5E6D0] sm:text-4xl md:text-5xl">
            {t("reviews.title")}
          </h2>
          <div className="mb-12 flex items-center justify-center gap-2 text-center font-body text-[#B89B75] sm:mb-16">
            <span>{t("reviews.googleRating")}</span>
            <span aria-hidden="true">-</span>
            <svg className="h-4 w-4 text-[#C8842D]" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 0 0-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 0 0 .951-.69l1.07-3.292z" />
            </svg>
            <span>4.5/5</span>
          </div>
        </AnimatedContent>

        <div className="flex justify-center md:hidden">
          <AnimatedContent distance={50} duration={0.75} threshold={0.2}>
            <div className="relative h-[340px] w-full rounded-[2rem] border border-[#4A3828]/50 bg-[linear-gradient(180deg,rgba(42,31,20,0.92),rgba(26,18,9,0.98))] p-3 shadow-[0_16px_50px_rgba(0,0,0,0.28)]">
              <Carousel
                items={carouselItems}
                baseWidth={carouselWidth}
                autoplay={true}
                autoplayDelay={3500}
                pauseOnHover={true}
                loop={true}
                round={false}
              />
            </div>
          </AnimatedContent>
        </div>

        <div className="hidden grid-cols-1 gap-6 sm:gap-8 md:grid md:grid-cols-3">
          {reviews.map((review, index) => (
            <FadeContent
              key={review.name}
              blur={true}
              duration={800}
              delay={index * 200}
              threshold={0.2}
            >
              <SpotlightCard
                spotlightColor="rgba(200, 132, 45, 0.18)"
                className="flex h-full flex-col rounded-[1.5rem] border border-[#4A3828]/55 bg-[linear-gradient(180deg,rgba(42,31,20,0.96),rgba(29,21,14,0.98))] p-6 shadow-[0_12px_40px_rgba(0,0,0,0.22)] transition-[box-shadow,filter,transform] duration-300 hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)] hover:drop-shadow-[0_0_22px_rgba(200,132,45,0.08)] sm:p-8"
              >
                <svg className="mb-4 h-8 w-8 flex-shrink-0 text-[#C8842D]/34" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
                </svg>

                <StarRating count={review.stars} />

                <p className="mt-4 flex-1 font-body text-sm leading-relaxed text-[#F5E6D0]/90 sm:text-base">
                  &ldquo;{review.text[lang]}&rdquo;
                </p>

                <div className="mt-6 flex items-center gap-3 border-t border-[#4A3828]/50 pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C8842D]/20 shadow-[0_0_18px_rgba(200,132,45,0.1)]">
                    <span className="font-heading text-sm text-[#C8842D]">
                      {review.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#F5E6D0]">{review.name}</p>
                    <p className="text-xs text-[#B89B75]/60">Google Maps</p>
                  </div>
                </div>
              </SpotlightCard>
            </FadeContent>
          ))}
        </div>
      </div>
    </section>
  );
}
