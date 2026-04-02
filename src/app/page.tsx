"use client";
import { I18nProvider } from "@/lib/i18n";
import LenisProvider from "@/components/LenisProvider";
import Navigation from "@/components/sections/Navigation";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Menu from "@/components/sections/Menu";
import Reviews from "@/components/sections/Reviews";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <I18nProvider>
      <LenisProvider>
        <Navigation />
        <main className="overflow-hidden">
          <Hero />
          <About />
          <Menu />
          <Reviews />
          <Contact />
        </main>
        <Footer />
      </LenisProvider>
    </I18nProvider>
  );
}
