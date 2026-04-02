"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type Lang = "en" | "cz";

interface I18nContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
}

const storageKey = "u-kocoura-lang";

const translations: Record<string, Record<Lang, string>> = {
  "nav.about": { en: "About", cz: "O nás" },
  "nav.menu": { en: "Menu", cz: "Jídelní lístek" },
  "nav.reviews": { en: "Reviews", cz: "Recenze" },
  "nav.findUs": { en: "Find Us", cz: "Kde nás najdete" },

  "hero.tagline": {
    en: "Traditional Czech Cuisine in the Heart of Prague",
    cz: "Tradiční česká kuchyně v srdci Prahy",
  },
  "hero.viewMenu": { en: "View Menu", cz: "Jídelní lístek" },
  "hero.findUs": { en: "Find Us", cz: "Kde nás najdete" },

  "about.title": { en: "About Us", cz: "O nás" },
  "about.description": {
    en: "U Kocoura is a beloved traditional Czech pub nestled in the very heart of Prague. We serve authentic Czech cuisine - smoked meats, hearty dumplings, local cheeses, and perfectly chilled Czech beer. Step inside and experience the warmth of a real Prague pub, where every dish is made with care and every guest feels like family.",
    cz: "U Kocoura je oblíbená tradiční česká hospoda v samém srdci Prahy. Podáváme autentickou českou kuchyni - uzená masa, vydatné knedlíky, místní sýry a dokonale vychlazené české pivo. Vstupte dovnitř a zažijte atmosféru pravé pražské hospody, kde je každé jídlo připraveno s péčí a každý host se cítí jako doma.",
  },
  "about.rating": { en: "Google Rating", cz: "Hodnocení Google" },
  "about.reviews": { en: "Reviews", cz: "Recenzí" },
  "about.tradition": { en: "Traditional Czech Pub", cz: "Tradiční česká hospoda" },
  "about.highlightAlt": {
    en: "Signature platter with smoked meats and dumplings",
    cz: "Domácí mísa s uzeným masem a knedlíky",
  },
  "about.highlightEyebrow": { en: "From the Kitchen", cz: "Z naší kuchyně" },
  "about.highlightTitle": { en: "The Platter Everyone Remembers", cz: "Mísa, na kterou se vzpomíná" },
  "about.highlightNote": {
    en: "Smoked meats, dumplings, cabbage, and cold Czech beer served the old Prague way.",
    cz: "Uzená masa, knedlíky, zelí a studené české pivo podávané po staropražsku.",
  },
  "about.highlightBadge": { en: "House Favorite", cz: "Oblíbené v podniku" },

  "menu.title": { en: "Our Menu", cz: "Náš jídelní lístek" },
  "menu.platters": { en: "Platters", cz: "Teplé mísy" },
  "menu.mains": { en: "Main Courses", cz: "Hlavní jídla" },
  "menu.cheese": { en: "Cheese", cz: "Sýry" },
  "menu.appetizers": { en: "Appetizers", cz: "Chuťovky" },
  "menu.drinks": { en: "Drinks", cz: "Nápoje" },

  "reviews.title": { en: "What Our Guests Say", cz: "Co říkají naši hosté" },
  "reviews.googleRating": { en: "Google Maps Rating", cz: "Hodnocení na Google Maps" },

  "contact.title": { en: "Find Us", cz: "Kde nás najdete" },
  "contact.address": { en: "Address", cz: "Adresa" },
  "contact.hours": { en: "Opening Hours", cz: "Otevírací doba" },
  "contact.hoursValue": { en: "Mon-Sun: 11:00 - 23:00", cz: "Po-Ne: 11:00 - 23:00" },
  "contact.phone": { en: "Phone", cz: "Telefon" },
  "contact.getDirections": { en: "Get Directions", cz: "Navigovat" },
  "contact.openInMaps": { en: "Open in Google Maps", cz: "Otevřít v Google Maps" },

  "footer.madeWith": { en: "Made with love in Prague", cz: "Vytvořeno s láskou v Praze" },
  "footer.rights": { en: "All rights reserved.", cz: "Všechna práva vyhrazena." },
};

const I18nContext = createContext<I18nContextType | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === "undefined") {
      return "en";
    }

    const savedLang = window.localStorage.getItem(storageKey);
    return savedLang === "en" || savedLang === "cz" ? savedLang : "en";
  });

  const setLang = (nextLang: Lang) => {
    setLangState(nextLang);
    window.localStorage.setItem(storageKey, nextLang);
  };

  const t = (key: string): string => {
    return translations[key]?.[lang] ?? key;
  };

  return <I18nContext.Provider value={{ lang, setLang, t }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within I18nProvider");
  }
  return context;
}
