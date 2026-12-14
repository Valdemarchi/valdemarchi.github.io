import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Gauge, Settings, Wrench, CheckCircle2 } from "lucide-react";
import Hero from "@/components/Hero";
import CTA from "@/components/CTA";
import Reviews from "@/components/Reviews";
import Container from "@/components/Container";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};


const highlights = [
  {
    title: "Диагностика ТНВД",
    desc: "Проверка насоса на стенде, поиск причины неисправности без лишней замены деталей.",
    href: "/services",
    icon: Gauge,
  },
  {
    title: "Ремонт ТНВД",
    desc: "Полный цикл восстановления: дефектовка, замена изношенных элементов, регулировка.",
    href: "/services",
    icon: Settings,
  },
  {
    title: "Ремонт форсунок",
    desc: "Восстановление механических и Common Rail форсунок, ультразвуковая очистка.",
    href: "/services",
    icon: Wrench,
  },
  {
    title: "Common Rail",
    desc: "Диагностика давления, клапанов и электроники систем Common Rail под нагрузкой.",
    href: "/services",
    icon: CheckCircle2,
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* SEO-блок с услугами и внутренними ссылками */}
      <section className="py-20" aria-labelledby="home-services-title">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h2 id="home-services-title" className="text-3xl md:text-4xl font-bold">
              Ремонт дизельных топливных систем в Нефтеюганске
            </h2>
            <p className="mt-4 text-gray-400 leading-relaxed">
              {site.name} выполняет диагностику и ремонт ТНВД, форсунок и систем Common Rail.
              Работаем с оборудованием Bosch, Delphi, Siemens и Denso, даём гарантию на все виды работ.
            </p>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group rounded-2xl border border-white/10 bg-white/5 p-6 hover:border-red-500/40 hover:bg-white/10 transition"
                >
                  <Icon className="text-red-500" size={26} aria-hidden="true" />
                  <h3 className="font-semibold text-lg mt-4">{item.title}</h3>
                  <p className="text-sm text-gray-400 mt-2 leading-relaxed">{item.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm text-red-400">
                    Подробнее
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 font-medium hover:bg-red-700 transition"
            >
              Все услуги
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              href="/contacts"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3 font-medium hover:bg-white/5 transition"
            >
              Контакты и адрес
            </Link>
          </div>
        </Container>
      </section>

      <Reviews />
      <CTA />
    </>
  );
}
