import type { Metadata } from "next";
import { Phone, MapPin, Clock, Wrench, Shield, Gauge } from "lucide-react";
import Image from "next/image";
import CTA from "@/components/CTA";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "О нас — дизельный сервис в Нефтеюганске",
  description:
    "Дизель Сервис Капиталка86 — более 10 лет ремонта ТНВД, форсунок и систем Common Rail в Нефтеюганске. Точная диагностика, прозрачный процесс и гарантия на работы.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "О нас — Дизель Сервис Капиталка86",
    description:
      "Более 10 лет ремонта дизельных топливных систем в Нефтеюганске. Диагностика, ремонт и гарантия.",
    url: "/about",
  },
};

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-[#0B1220] text-white">

            <div className="max-w-6xl mx-auto px-6 py-16">

                {/* TITLE + BUSINESS CARD */}
                <div className="grid md:grid-cols-2 gap-8 items-center">

                    <div>
                        <h1 className="text-4xl font-bold">О нас</h1>

                        <p className="text-gray-400 mt-3 max-w-2xl">
                            Мы занимаемся ремонтом дизельных систем Common Rail и ТНВД.
                            Профессиональная диагностика, ремонт и гарантия на все работы.
                        </p>
                    </div>

                    <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                        <Image
                            src="/content.png"
                            alt={`${site.name} — визитная карточка сервиса`}
                            width={600}
                            height={370}
                            className="w-full h-auto object-cover"
                            sizes="(max-width: 768px) 100vw, 600px"
                        />
                    </div>

                </div>

                {/* ABOUT BLOCK */}
                <div className="mt-10 grid md:grid-cols-3 gap-6">

                    <div className="p-6 rounded-2xl border border-white/10 bg-white/5">
                        <Wrench className="text-red-500" aria-hidden="true" />
                        <h2 className="font-semibold mt-3 text-lg">Ремонт</h2>
                        <p className="text-sm text-gray-400 mt-2">
                            Полный ремонт ТНВД и Common Rail систем любой сложности.
                        </p>
                    </div>

                    <div className="p-6 rounded-2xl border border-white/10 bg-white/5">
                        <Gauge className="text-red-500" aria-hidden="true" />
                        <h2 className="font-semibold mt-3 text-lg">Диагностика</h2>
                        <p className="text-sm text-gray-400 mt-2">
                            Точная компьютерная диагностика дизельных систем.
                        </p>
                    </div>

                    <div className="p-6 rounded-2xl border border-white/10 bg-white/5">
                        <Shield className="text-red-500" aria-hidden="true" />
                        <h2 className="font-semibold mt-3 text-lg">Гарантия</h2>
                        <p className="text-sm text-gray-400 mt-2">
                            Даём гарантию на все выполненные работы.
                        </p>
                    </div>

                </div>

                {/* TEXT BLOCK */}
                <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6">
                    <h2 className="text-xl font-semibold mb-3">О компании</h2>

                    <p className="text-gray-300 leading-relaxed">
                        Мы работаем с дизельными топливными системами более 10 лет.
                        За это время выстроили точный и прозрачный процесс ремонта,
                        который позволяет быстро находить неисправности и устранять их без лишних замен деталей.
                    </p>

                    <p className="text-gray-300 mt-4 leading-relaxed">
                        Наша задача — не просто “починить”, а вернуть системе заводскую эффективность
                        с максимальной точностью и ресурсом работы.
                    </p>
                </div>

                {/* MAP */}
                <div className="mt-10 rounded-2xl overflow-hidden border border-white/10">
                    <iframe
                        title={`${site.name} на карте — ${site.address.full}`}
                        src={site.yandexMapEmbed}
                        className="w-full h-[450px] md:h-[650px]"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>

                {/* CONTACTS */}
                <div id="contacts" className="mt-6 grid md:grid-cols-3 gap-6 scroll-mt-32">

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                        <MapPin className="text-red-500" aria-hidden="true" />
                        <h2 className="font-semibold mt-3 text-lg">Адрес</h2>
                        <p className="text-sm text-gray-400 mt-2">
                            {site.address.full}
                        </p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                        <Phone className="text-red-500" aria-hidden="true" />
                        <h2 className="font-semibold mt-3 text-lg">Телефон</h2>
                        {site.phones.map((phone, index) => (
                            <a
                                key={phone}
                                href={`tel:${phone}`}
                                className="block text-sm text-gray-400 mt-2 hover:text-white transition"
                            >
                                {site.phoneDisplay[index]}
                            </a>
                        ))}
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                        <Clock className="text-red-500" aria-hidden="true" />
                        <h2 className="font-semibold mt-3 text-lg">Время работы</h2>

                        <div className="text-sm text-gray-400 mt-2 space-y-1">
                            <p>Пн–Пт: 9:00 – 19:00</p>
                            <p>Сб–Вс: 10:00 – 18:00</p>
                        </div>
                    </div>

                </div>

                {/* CTA */}
                <div className="mt-12">
                    <CTA />
                </div>

            </div>
        </div>
    );
}
