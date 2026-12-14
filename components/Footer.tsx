import Container from "@/components/Container";
import Link from "next/link";
import { Phone, Send, MapPin, Clock } from "lucide-react";
import { navItems, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080B12]">
      <Container>
        <div className="py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Логотип */}
          <div>
            <h2 className="text-2xl font-bold text-white">
              {site.name}
            </h2>

            <p className="mt-4 text-gray-400 leading-7">
              Профессиональный ремонт ТНВД, форсунок и систем
              Common Rail с гарантией качества.
            </p>
          </div>

          {/* Навигация */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Навигация
            </h3>

            <nav aria-label="Навигация в подвале" className="flex flex-col gap-3 text-gray-400">

              <Link href="/" className="hover:text-white transition">
                Главная
              </Link>

              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hover:text-white transition"
                >
                  {item.title}
                </Link>
              ))}

            </nav>
          </div>

          {/* Контакты */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Контакты
            </h3>

            <div className="space-y-4 text-gray-400">

              {site.phones.map((phone, index) => (
                <a
                  key={phone}
                  href={`tel:${phone}`}
                  className="flex items-center gap-3 hover:text-white transition"
                >
                  <Phone size={18} className="text-red-500" aria-hidden="true" />
                  {site.phoneDisplay[index]}
                </a>
              ))}

              <a
                href={site.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-white transition"
              >
                <Send size={18} className="text-red-500" aria-hidden="true" />
                Telegram
              </a>

              <Link
                href="/contacts"
                className="flex items-start gap-3 hover:text-white transition"
              >
                <MapPin size={18} className="mt-1 shrink-0 text-red-500" aria-hidden="true" />
                {site.address.full}
              </Link>

            </div>
          </div>

          {/* Режим работы */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Режим работы
            </h3>

            <div className="flex items-start gap-3 text-gray-400">

              <Clock size={18} className="mt-1 text-red-500" aria-hidden="true" />

              <div>
                <p>Пн – Пт: 09:00 – 19:00</p>
                <p>Сб – Вс: 10:00 – 18:00</p>
              </div>

            </div>

            <a
              href={`tel:${site.phones[0]}`}
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-red-600 px-6 py-3 font-medium hover:bg-red-700 transition"
            >
              Записаться
            </a>

          </div>

        </div>

        <div className="border-t border-white/10 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-gray-500">

          <p>
            © {new Date().getFullYear()} {site.name}. Все права защищены.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <Link href="/privacy" className="hover:text-gray-300 transition">
              Политика конфиденциальности
            </Link>
            <span aria-hidden="true">•</span>
            <p>Ремонт ТНВД • Common Rail • Форсунки</p>
          </div>

        </div>
      </Container>
    </footer>
  );
}
