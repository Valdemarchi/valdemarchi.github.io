import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0B1220] text-white flex items-center justify-center px-6">
      <div className="text-center max-w-lg">
        <p className="text-red-500 font-semibold tracking-widest">404</p>

        <h1 className="mt-3 text-3xl md:text-4xl font-bold">
          Страница не найдена
        </h1>

        <p className="mt-4 text-gray-400 leading-relaxed">
          Возможно, страница была удалена или адрес введён с ошибкой.
          Вернитесь на главную или посмотрите наши услуги.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="rounded-xl bg-red-600 px-6 py-3 font-medium hover:bg-red-700 transition"
          >
            На главную
          </Link>
          <Link
            href="/services"
            className="rounded-xl border border-white/20 px-6 py-3 font-medium hover:bg-white/5 transition"
          >
            Услуги
          </Link>
        </div>
      </div>
    </div>
  );
}
