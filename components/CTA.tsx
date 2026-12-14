"use client";

import { Phone, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { site } from "@/lib/site";
import { isValidRussianPhone, updatePhoneMask } from "@/lib/phone";

export default function CTA() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
    consent: false,
    company: "", // honeypot
  });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (loading) return;

    if (!formData.consent) {
      setError("Отметьте согласие на обработку персональных данных.");
      return;
    }

    if (!isValidRussianPhone(formData.phone)) {
      setError("Введите номер телефона полностью: +7 (___) ___-__-__.");
      return;
    }

    setLoading(true);
    setSuccess(false);
    setError("");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      setLoading(false);

      if (!res.ok) {
        setError("Не удалось отправить заявку. Позвоните нам по телефону.");
        return;
      }

      setSuccess(true);

      setFormData({
        name: "",
        phone: "",
        message: "",
        consent: false,
        company: "",
      });

      setTimeout(() => setSuccess(false), 6000);
    } catch (err) {
      console.error("CTA error:", err);
      setLoading(false);
      setError("Ошибка сети. Попробуйте ещё раз или позвоните нам.");
    }
  }

  return (
    <section className="py-20 text-white">
      <div className="max-w-4xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8 md:p-10 text-center shadow-lg"
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            Ремонт дизельной системы
          </h2>

          <p className="mt-3 text-gray-400">
            Оставьте заявку — мы перезвоним и скажем стоимость
          </p>

          <form onSubmit={onSubmit} className="mt-8 space-y-4 max-w-md mx-auto text-left">

            <div>
              <label htmlFor="cta-name" className="sr-only">Имя</label>
              <input
                id="cta-name"
                name="name"
                autoComplete="name"
                placeholder="Имя"
                maxLength={80}
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full p-3 rounded-lg bg-black/30 border border-white/10 focus:border-red-500 outline-none"
                required
              />
            </div>

            <div>
              <label htmlFor="cta-phone" className="sr-only">Телефон</label>
              <input
                id="cta-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+7 (___) ___-__-__"
                maxLength={30}
                value={formData.phone}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    phone: updatePhoneMask(formData.phone, e.target.value),
                  })
                }
                className="w-full p-3 rounded-lg bg-black/30 border border-white/10 focus:border-red-500 outline-none"
                required
              />
            </div>

            <div>
              <label htmlFor="cta-message" className="sr-only">Комментарий</label>
              <textarea
                id="cta-message"
                name="message"
                placeholder="Комментарий (необязательно)"
                maxLength={1000}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="w-full p-3 rounded-lg bg-black/30 border border-white/10 focus:border-red-500 outline-none"
              />
            </div>

            {/* Honeypot для ботов — скрыт от пользователей */}
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={formData.company}
              onChange={(e) =>
                setFormData({ ...formData, company: e.target.value })
              }
              className="hidden"
            />

            <div className="flex items-start gap-3">
              <input
                id="cta-consent"
                name="consent"
                type="checkbox"
                required
                checked={formData.consent}
                onChange={(e) =>
                  setFormData({ ...formData, consent: e.target.checked })
                }
                className="mt-1 h-4 w-4 shrink-0 accent-red-600"
              />
              <label htmlFor="cta-consent" className="text-sm text-gray-400 leading-relaxed">
                Я согласен на обработку персональных данных в соответствии с{" "}
                <Link
                  href="/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-red-400 underline hover:text-red-300"
                >
                  политикой конфиденциальности
                </Link>
                .
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-red-600 hover:bg-red-700 transition px-6 py-3 rounded-xl font-medium disabled:opacity-60"
            >
              {loading ? "Отправка..." : "Оставить заявку"}
            </button>

            <div aria-live="polite" className="text-sm">
              {success && (
                <p className="text-green-400">
                  Заявка отправлена ✔ Мы свяжемся с вами в рабочее время.
                </p>
              )}
              {error && <p className="text-red-400">{error}</p>}
            </div>
          </form>

          {/* BUTTONS */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">

            <a
              href={`tel:${site.phones[0]}`}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 transition"
            >
              <Phone size={18} aria-hidden="true" />
              Позвонить
            </a>

            <a
              href={site.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-white/20 hover:bg-white/5 transition"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Telegram
            </a>

          </div>

          <p className="mt-6 text-sm text-gray-500">
            Работаем ежедневно • Быстрая диагностика • Гарантия
          </p>

        </motion.div>

      </div>
    </section>
  );
}
