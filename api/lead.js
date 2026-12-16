import { choices } from "../shared/types.js";

export default async function lead(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).end();
  }
  if (!/^application\/json(?:;|$)/i.test(req.headers["content-type"] || ""))
    return res.status(415).end();
  const data = req.body;
  if (!data || typeof data !== "object") return res.status(400).end();
  if (data.website) return res.status(200).json({ ok: true });
  const name = typeof data.name === "string" ? data.name.trim() : "";
  if (
    !name ||
    name.length > 80 ||
    /[\r\n]/.test(name) ||
    typeof data.phone !== "string" ||
    !/^\+7\d{10}$/.test(data.phone) ||
    !choices.includes(data.type) ||
    data.consent !== true
  )
    return res.status(400).end();
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return res.status(503).end();
  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(8000),
        body: JSON.stringify({
          chat_id: chat,
          text: `Заявка на расчёт навеса\nИмя: ${name}\nТелефон: ${data.phone}\nТип: ${data.type}\nСогласие на обработку данных получено.`,
        }),
      },
    );
    if (!response.ok || !(await response.json()).ok)
      return res.status(502).end();
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).end();
  }
}
