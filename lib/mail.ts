import nodemailer from "nodemailer"

function requiredEnv(name: string): string {
  const value = process.env[name]
  if (!value) throw new Error(`Missing env var: ${name}`)
  return value
}

export function createTransport() {
  const host = requiredEnv("SMTP_HOST")
  const port = Number(requiredEnv("SMTP_PORT"))
  const user = requiredEnv("SMTP_USER")
  const pass = requiredEnv("SMTP_PASS")

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  })
}

export function getMailFrom(): string {
  return requiredEnv("MAIL_FROM")
}

export function getMailTo(): string {
  return requiredEnv("MAIL_TO")
}

