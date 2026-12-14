import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Phone } from "lucide-react";
import Container from "@/components/Container";
import CTA from "@/components/CTA";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Цены на ремонт ТНВД и форсунок",
  description:
    "Стоимость диагностики и ремонта ТНВД, дизельных форсунок и систем Common Rail в Нефтеюганске. Точная цена — после диагностики, без скрытых доплат.",
  alternates: { canonical: "/prices" },
  openGraph: {
    title: "Цены на ремонт ТНВД и форсунок — Дизель Сервис Капиталка86",
    description:
      "Прозрачные цены на диагностику и ремонт дизельной топливной аппаратуры в Нефтеюганске.",
    url: "/prices",
  },
};

const factors = [
  "Марка и модель автомобиля, тип топливной системы",
  "Степень износа ТНВД или форсунок",
  "Необходимость замены распылителей, клапанов и уплотнений",
  "Сложность доступа к узлу и объём разборо-сборочных работ",
  "Наличие и стоимость оригинальных запчастей",
];

const included = [
  "Первичная диагностика и дефектовка узла",
  "Согласование объёма работ и стоимости до начала ремонта",
  "Стендовая проверка после восстановления",
  "Гарантия на выполненные работы",
];

export default function PricesPage() {
  return (
    <div className="bg-[#0B1220] text-white min-h-screen">

      <section className="py-20 border-b border-white/10">
        <Container>
          <h1 className="text-4xl md:text-6xl font-bold">Цены</h1>
          <p className="text-gray-400 mt-4 max-w-2xl leading-relaxed">
            Стоимость ремонта ТНВД и форсунок зависит от состояния узла и объёма работ.
            Мы называем точную цену после диагностики и согласовываем её с вами до начала ремонта.
          </p>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="grid lg:grid-cols-2 gap-8">

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8">
              <h2 className="text-2xl font-bold">Что влияет на стоимость</h2>
              <ul className="mt-6 space-y-3">
                {factors.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-300">
                    <CheckCircle2 size={18} className="mt-1 shrink-0 text-red-500" aria-hidden="true" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8">
              <h2 className="text-2xl font-bold">Что входит в работу</h2>
              <ul className="mt-6 space-y-3">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-300">
                    <CheckCircle2 size={18} className="mt-1 shrink-0 text-red-500" aria-hidden="true" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-xl border border-white/10 bg-black/20 p-5">
                <p className="text-sm text-gray-400 leading-relaxed">
                  Чтобы узнать предварительную стоимость, позвоните нам или отправьте заявку —
                  уточним детали и сориентируем по цене ещё до визита.
                </p>
                <a
                  href={`tel:${site.phones[0]}`}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 font-medium hover:bg-red-700 transition"
                >
                  <Phone size={18} aria-hidden="true" />
                  {site.phoneDisplay[0]}
                </a>
              </div>
            </div>

          </div>

          <p className="mt-10 text-sm text-gray-500 leading-relaxed max-w-3xl">
            Информация на странице не является публичной офертой. Итоговая стоимость определяется
            после диагностики узла и согласовывается с клиентом.{" "}
            <Link href="/privacy" className="text-red-400 underline hover:text-red-300">
              Политика конфиденциальности
            </Link>
            .
          </p>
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
              { name: "Цены", path: "/prices" },
            ])
          ),
        }}
      />
    </div>
  );
}
