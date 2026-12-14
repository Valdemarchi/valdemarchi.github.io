import type { Metadata } from "next";
import { Phone, Send, MapPin, Clock } from "lucide-react";
import Container from "@/components/Container";
import CTA from "@/components/CTA";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Контакты — дизельный сервис в Нефтеюганске",
  description:
    "Адрес, телефоны и режим работы Дизель Сервис Капиталка86 в Нефтеюганске: Парковая улица, 26. Позвоните или напишите в Telegram, чтобы записаться на диагностику.",
  alternates: { canonical: "/contacts" },
  openGraph: {
    title: "Контакты — Дизель Сервис Капиталка86, Нефтеюганск",
    description:
      "Парковая улица, 26, Нефтеюганск. Телефоны, Telegram и режим работы сервиса.",
    url: "/contacts",
  },
};

export default function ContactsPage() {
  return (
    <div className="bg-[#0B1220] text-white min-h-screen">

      <section className="py-20 border-b border-white/10">
        <Container>
          <h1 className="text-4xl md:text-6xl font-bold">Контакты</h1>
          <p className="text-gray-400 mt-4 max-w-2xl leading-relaxed">
            Приезжайте на диагностику или свяжитесь с нами удобным способом —
            подскажем по стоимости и запишем на удобное время.
          </p>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="grid md:grid-cols-3 gap-6">

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <MapPin className="text-red-500" aria-hidden="true" />
              <h2 className="font-semibold mt-3 text-lg">Адрес</h2>
              <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                {site.address.full}
              </p>
              <a
                href={site.yandexMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm text-red-400 underline hover:text-red-300"
              >
                Открыть на Яндекс Картах
              </a>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <Phone className="text-red-500" aria-hidden="true" />
              <h2 className="font-semibold mt-3 text-lg">Телефоны</h2>
              <div className="mt-2 space-y-2">
                {site.phones.map((phone, index) => (
                  <a
                    key={phone}
                    href={`tel:${phone}`}
                    className="block text-sm text-gray-400 hover:text-white transition"
                  >
                    {site.phoneDisplay[index]}
                  </a>
                ))}
              </div>

              <a
                href={site.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm text-red-400 underline hover:text-red-300"
              >
                <Send size={16} aria-hidden="true" />
                Написать в Telegram
              </a>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <Clock className="text-red-500" aria-hidden="true" />
              <h2 className="font-semibold mt-3 text-lg">Режим работы</h2>
              <div className="text-sm text-gray-400 mt-2 space-y-1">
                <p>Пн–Пт: 9:00 – 19:00</p>
                <p>Сб–Вс: 10:00 – 18:00</p>
              </div>
              <p className="mt-4 text-sm text-gray-500">
                Работаем ежедневно, без выходных.
              </p>
            </div>

          </div>

          <div className="mt-10 rounded-2xl overflow-hidden border border-white/10">
            <iframe
              title={`${site.name} на карте — ${site.address.full}`}
              src={site.yandexMapEmbed}
              className="w-full h-[450px] md:h-[550px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Container>
      </section>

      <section className="border-t border-white/10">
        <CTA />
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Главная", path: "/" },
              { name: "Контакты", path: "/contacts" },
            ])
          ),
        }}
      />
    </div>
  );
}
