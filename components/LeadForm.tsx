"use client";

import Link from "next/link";
import { useState } from "react";
import { isValidRussianPhone, updatePhoneMask } from "@/lib/phone";

export default function LeadForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [consent, setConsent] = useState(false);
  const [phone, setPhone] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!consent) {
      setError("Отметьте согласие на обработку персональных данных.");
      return;
    }

    if (!isValidRussianPhone(phone)) {
      setError("Введите номер телефона полностью: +7 (___) ___-__-__.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess(false);

    const formEl = e.currentTarget;
    const form = new FormData(formEl);

    const data = {
      name: form.get("name"),
      phone: form.get("phone"),
      message: form.get("message"),
      consent,
      company: form.get("company"),
    };

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setSuccess(true);
        formEl.reset();
        setPhone("");
        setConsent(false);
      } else {
        setError("Не удалось отправить заявку. Позвоните нам по телефону.");
      }
    } catch {
      setError("Ошибка сети. Попробуйте ещё раз или позвоните нам.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">

      <div>
        <label htmlFor="lead-name" className="sr-only">Имя</label>
        <input
          id="lead-name"
          name="name"
          autoComplete="name"
          maxLength={80}
          placeholder="Имя"
          className="w-full p-3 rounded bg-black/30 border border-white/10"
          required
        />
      </div>

      <div>
        <label htmlFor="lead-phone" className="sr-only">Телефон</label>
        <input
          id="lead-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          maxLength={30}
          placeholder="+7 (___) ___-__-__"
          value={phone}
          onChange={(e) => setPhone(updatePhoneMask(phone, e.target.value))}
          className="w-full p-3 rounded bg-black/30 border border-white/10"
          required
        />
      </div>

      <div>
        <label htmlFor="lead-message" className="sr-only">Описание проблемы</label>
        <textarea
          id="lead-message"
          name="message"
          maxLength={1000}
          placeholder="Описание проблемы"
          className="w-full p-3 rounded bg-black/30 border border-white/10"
        />
      </div>

      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="flex items-start gap-3">
        <input
          id="lead-consent"
          name="consent"
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-4 w-4 shrink-0 accent-red-600"
        />
        <label htmlFor="lead-consent" className="text-sm text-gray-400 leading-relaxed">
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
        className="w-full p-3 bg-red-600 rounded disabled:opacity-60"
      >
        {loading ? "Отправка..." : "Отправить заявку"}
      </button>

      <div aria-live="polite" className="text-sm">
        {success && (
          <p className="text-green-400">
            Заявка отправлена ✔
          </p>
        )}
        {error && <p className="text-red-400">{error}</p>}
      </div>

    </form>
  );
}
