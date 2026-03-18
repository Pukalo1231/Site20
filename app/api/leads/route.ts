import { NextResponse } from "next/server"
import { leadSchema } from "@/lib/lead-schema"
import { createTransport, getMailFrom, getMailTo } from "@/lib/mail"

export const runtime = "nodejs"

export async function POST(req: Request) {
  try {
    const json = await req.json()
    const payload = leadSchema.parse(json)

    const transport = createTransport()
    const to = getMailTo()
    const from = getMailFrom()

    const subject = `Нова заявка${payload.source ? ` (${payload.source})` : ""}`
    const text = [
      "Нова заявка з сайту NOA",
      "",
      `Ім'я: ${payload.name}`,
      `Телефон: ${payload.phone}`,
      payload.source ? `Джерело: ${payload.source}` : undefined,
      payload.message ? `Повідомлення: ${payload.message}` : undefined,
      "",
      `Час: ${new Date().toISOString()}`,
    ]
      .filter(Boolean)
      .join("\n")

    await transport.sendMail({
      from,
      to,
      subject,
      text,
      replyTo: from,
    })

    return NextResponse.json({ ok: true })
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error"
    return NextResponse.json({ ok: false, error: message }, { status: 400 })
  }
}

