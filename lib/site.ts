export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://valdemarchi.github.io";

export const site = {
  name: "Дизель Сервис Капиталка86",
  legalName: "Дизель Сервис Капиталка86",
  url: siteUrl,
  description:
    "Диагностика и ремонт ТНВД, дизельных форсунок и систем Common Rail в Нефтеюганске. Стендовая проверка, гарантия на работы, опыт более 10 лет.",
  shortDescription:
    "Ремонт ТНВД, форсунок и Common Rail в Нефтеюганске с гарантией.",
  phones: ["+79822131272", "+79527107616"],
  phoneDisplay: ["+7 (982) 213-12-72", "+7 (952) 710-76-16"],
  telegram: "https://t.me/RemontTNVD86",
  address: {
    street: "Парковая улица, 26",
    city: "Нефтеюганск",
    region: "Ханты-Мансийский автономный округ — Югра",
    country: "RU",
    postalCode: "628309",
    full: "Парковая улица, 26, Нефтеюганск, Ханты-Мансийский автономный округ — Югра",
    geo: { lat: 61.106028, lng: 72.578485 },
  },
  hours: [
    { days: ["Mo", "Tu", "We", "Th", "Fr"], opens: "09:00", closes: "19:00" },
    { days: ["Sa", "Su"], opens: "10:00", closes: "18:00" },
  ],
  yandexMaps:
    "https://yandex.com/maps/org/remont_tnvd_i_common_rail/73398760255/",
  yandexWidget: "https://yandex.ru/maps-reviews-widget/73398760255?comments",
  yandexMapEmbed:
    "https://yandex.com/map-widget/v1/?ll=72.578485%2C61.106028&mode=search&oid=73398760255&ol=biz&z=17.05",
} as const;

export const navItems = [
  { title: "Услуги", href: "/services" },
  { title: "Цены", href: "/prices" },
  { title: "О нас", href: "/about" },
  { title: "Галерея", href: "/gallery" },
  { title: "Контакты", href: "/contacts" },
] as const;
