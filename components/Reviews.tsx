import { site } from "@/lib/site";

export default function Reviews() {
  return (
    <section className="w-full py-16" aria-labelledby="reviews-title">
      <div className="flex flex-col items-center px-4">

        <h2 id="reviews-title" className="text-3xl md:text-4xl font-bold text-center">
          Отзывы клиентов
        </h2>

        <p className="mt-3 mb-10 text-gray-400 text-center max-w-2xl">
          Реальные отзывы о ремонте ТНВД и Common Rail в Нефтеюганске — на Яндекс Картах.
        </p>

        <div
          className="relative"
          style={{
            width: "520px",
            maxWidth: "100%",
            borderRadius: "14px",
            border: "1px solid rgba(255,255,255,0.12)",
            background: "rgba(255,255,255,0.03)",
            overflow: "hidden",
          }}
        >

          <iframe
            title="Отзывы о Дизель Сервис Капиталка86 на Яндекс Картах"
            style={{
              width: "100%",
              height: "720px",
              border: "none",
              display: "block",
            }}
            src={site.yandexWidget}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />

          <a
            href={site.yandexMaps}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              position: "absolute",
              bottom: "6px",
              left: 0,
              width: "100%",
              textAlign: "center",
              fontSize: "10px",
              color: "#9ca3af",
              textDecoration: "none",
              fontFamily: "sans-serif",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              padding: "0 10px",
            }}
          >
            Ремонт ТНВД и Common Rail — Яндекс Карты
          </a>

        </div>

      </div>
    </section>
  );
}
