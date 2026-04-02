"use client";

import { useI18n } from "@/lib/i18n";

export default function Footer() {
  const { t } = useI18n();

  const navLinks = [
    { href: "#about", label: t("nav.about") },
    { href: "#menu", label: t("nav.menu") },
    { href: "#reviews", label: t("nav.reviews") },
    { href: "#contact", label: t("nav.findUs") },
  ];

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative border-t border-[#4A3828]/30 bg-[#1A1209] py-12 sm:py-16">
      <div className="absolute inset-x-[12%] top-0 h-20 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(200,132,45,0.12),transparent_72%)] blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <a
            href="#"
            onClick={(e) => handleClick(e, "#")}
            className="mb-6 font-heading text-2xl tracking-[-0.02em] text-[#F5E6D0] transition-[filter,opacity] duration-300 hover:opacity-100 hover:drop-shadow-[0_0_18px_rgba(200,132,45,0.16)] sm:text-3xl"
          >
            U Kocoura
          </a>

          <div className="mb-8 flex flex-wrap justify-center gap-6 sm:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className="text-sm text-[#D8BE99]/82 transition-[filter,opacity] duration-300 hover:opacity-100 hover:drop-shadow-[0_0_14px_rgba(200,132,45,0.14)]"
              >
                {link.label}
              </a>
            ))}
          </div>

          <p className="mb-2 font-body text-sm text-[#B89B75]/60">
            Nerudova 205/2, 118 00 Praha 1 - Mala Strana
          </p>

          <p className="mb-6 font-body text-xs text-[#B89B75]/40">{t("footer.madeWith")}</p>

          <div className="mb-6 h-px w-full max-w-xs bg-gradient-to-r from-transparent via-[#4A3828] to-transparent" />

          <p className="font-body text-xs text-[#B89B75]/40">
            &copy; {new Date().getFullYear()} U Kocoura. {t("footer.rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
