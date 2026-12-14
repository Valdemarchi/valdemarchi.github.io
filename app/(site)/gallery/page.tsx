import type { Metadata } from "next";
import { createClient } from "@/utils/supabase/server";
import GalleryClient, { type Item } from "./GalleryClient";

export const metadata: Metadata = {
  title: "Галерея работ — ремонт ТНВД и Common Rail",
  description:
    "Фото и видео работ по ремонту ТНВД, форсунок и систем Common Rail в Нефтеюганске: диагностика, разборка, стендовая проверка и результат.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Галерея работ — Дизель Сервис Капиталка86",
    description:
      "Фото и видео ремонта дизельных топливных систем в Нефтеюганске.",
    url: "/gallery",
  },
};

export default async function GalleryPage() {
  let items: Item[] = [];

  if (
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  ) {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("gallery")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Gallery fetch error:", error);
    } else {
      items = (data ?? []) as Item[];
    }
  }

  return (
    <div className="min-h-screen bg-[#0B1220] text-white">
      <div className="max-w-6xl mx-auto px-6 py-16">

        <h1 className="text-4xl font-bold">Галерея</h1>

        <p className="text-gray-400 mt-3 max-w-2xl">
          Фото и видео наших работ по ремонту дизельных систем
        </p>

        {/* CLIENT GRID */}
        <GalleryClient items={items} />

      </div>
    </div>
  );
}
