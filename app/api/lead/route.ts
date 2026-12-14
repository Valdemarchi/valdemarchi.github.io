import { NextResponse } from "next/server";

type LeadPayload = {
  name?: unknown;
  phone?: unknown;
  message?: unknown;
  consent?: unknown;
  company?: unknown;
};

function clean(value: unknown, maxLength: number) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as LeadPayload;

    const name = clean(body.name, 80);
    const phone = clean(body.phone, 30);
    const message = clean(body.message, 1000);
    const company = clean(body.company, 200);

    // Honeypot: реальные пользователи это поле не видят и не заполняют.
    if (company) {
      return NextResponse.json({ ok: true });
    }

    if (!body.consent) {
      return NextResponse.json(
        { ok: false, error: "Consent is required" },
        { status: 400 }
      );
    }

    if (name.length < 2 || phone.replace(/\D/g, "").length < 10) {
      return NextResponse.json(
        { ok: false, error: "Invalid name or phone" },
        { status: 400 }
      );
    }

    const leadId = crypto.randomUUID();

    // -------------------------
    // 1. SUPABASE (не блокирует API)
    // -------------------------
    if (
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.SUPABASE_SERVICE_ROLE_KEY
    ) {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/leads`,
          {
            method: "POST",
            headers: {
              apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
              Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
              "Content-Type": "application/json",
              Prefer: "return=minimal",
            },
            body: JSON.stringify({
              id: leadId,
              name,
              phone,
              message,
              status: "new",
            }),
          }
        );

        if (!res.ok) {
          console.error("Supabase insert failed:", res.status, await res.text());
        }
      } catch (e) {
        console.log("Supabase error (ignored):", e);
      }
    }

    // -------------------------
    // 2. TELEGRAM (fire & forget + no crash)
    // -------------------------
    if (process.env.TG_BOT_TOKEN && process.env.TG_CHAT_ID) {
      const sendTelegram = async (text: string) => {
        try {
          const res = await fetch(
            `https://api.telegram.org/bot${process.env.TG_BOT_TOKEN}/sendMessage`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                chat_id: process.env.TG_CHAT_ID,
                parse_mode: "HTML",
                text,
              }),
            }
          );

          if (!res.ok) {
            console.error("Telegram send failed:", res.status);
          }
        } catch (e) {
          console.log("Telegram failed (ignored):", e);
        }
      };

      // Не блокируем ответ клиенту
      void sendTelegram(`
🚨 <b>Новая заявка</b>

🆔 <code>${leadId}</code>

👤 ${escapeHtml(name)}
📞 <code>${escapeHtml(phone)}</code>
💬 ${escapeHtml(message) || "—"}

🕒 ${new Date().toLocaleString("ru-RU")}
      `);
    }

    return NextResponse.json({ ok: true, id: leadId });
  } catch (e) {
    console.error("API error:", e);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
