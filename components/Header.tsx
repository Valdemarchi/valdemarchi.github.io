"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X, Phone, Send } from "lucide-react";
import Container from "@/components/Container";
import { navItems, site } from "@/lib/site";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#0B1220]/90 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <Container>
        <div className="flex h-28 items-center justify-between gap-6">

          {/* LOGO */}
          <Link href="/" className="flex items-center shrink-0" aria-label={`${site.name} — на главную`}>
            <Image
              src="/logo-new2.png"
              alt={`${site.name} — ремонт ТНВД и Common Rail`}
              width={500}
              height={150}
              priority
              className="w-[200px] sm:w-[240px] md:w-[280px] lg:w-[320px] h-auto object-contain"
            />
          </Link>

          {/* DESKTOP MENU */}
          <nav aria-label="Основная навигация" className="hidden lg:flex items-center gap-5 xl:gap-6 flex-1 justify-center whitespace-nowrap">
            {navItems.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="text-sm font-medium text-gray-200 hover:text-red-500 transition"
              >
                {item.title}
              </Link>
            ))}
          </nav>

          {/* ACTIONS */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">

            <a
              href={`tel:${site.phones[0]}`}
              className="flex items-center gap-2 text-sm hover:text-red-500 transition whitespace-nowrap"
            >
              <Phone size={18} aria-hidden="true" />
              Позвонить
            </a>

            <a
              href={site.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 font-medium hover:bg-red-700 transition"
            >
              <Send size={18} aria-hidden="true" />
              Telegram
            </a>

          </div>

          {/* HIDDEN ADMIN LINK */}
          <Link
            href="/admin"
            aria-label="Перейти в админ-панель"
            className="fixed top-2 right-2 w-3 h-3 opacity-0 hover:opacity-100 focus:opacity-100 bg-red-500 rounded-full transition"
          />

          {/* MOBILE BUTTON */}
          <button
            type="button"
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="lg:hidden shrink-0"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={30} aria-hidden="true" /> : <Menu size={30} aria-hidden="true" />}
          </button>

        </div>
      </Container>

      {/* MOBILE MENU */}
      <div
        id="mobile-menu"
        className={`overflow-hidden transition-all duration-300 lg:hidden ${
          menuOpen ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <div className="border-t border-white/10 bg-[#101827]">
          <Container>
            <nav aria-label="Мобильная навигация" className="flex flex-col gap-5 py-6">

              {navItems.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-lg hover:text-red-500 transition"
                >
                  {item.title}
                </Link>
              ))}

              <a href={`tel:${site.phones[0]}`} className="flex items-center gap-2">
                <Phone size={18} aria-hidden="true" />
                {site.phoneDisplay[0]}
              </a>

              <a
                href={site.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-red-600 py-3 hover:bg-red-700 transition"
              >
                <Send size={18} aria-hidden="true" />
                Telegram
              </a>

            </nav>
          </Container>
        </div>
      </div>
    </header>
  );
}
