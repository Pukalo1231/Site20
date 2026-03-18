import type { LeadPayload } from "@/lib/lead-schema"

type SubmitResult = { ok: true } | { ok: false; error: string }

function getWebhookUrl(): string | null {
  const url = process.env.NEXT_PUBLIC_LEADS_WEBHOOK_URL
  if (!url) return null
  if (!/^https?:\/\//i.test(url)) return null
  return url
}

export async function submitLead(payload: LeadPayload): Promise<SubmitResult> {
  const webhook = getWebhookUrl()
  if (!webhook) {
    return { ok: false, error: "Форма не налаштована (немає адреси для збереження заявки)." }
  }

  try {
    // Apps Script web apps don't send CORS headers by default.
    // Use a "simple" request with no custom headers to avoid preflight,
    // and `no-cors` to allow the browser to send the POST.
    await fetch(webhook, {
      method: "POST",
      body: JSON.stringify(payload),
      mode: "no-cors",
    })
    return { ok: true }
  } catch {
    return { ok: false, error: "Помилка мережі" }
  }
}

