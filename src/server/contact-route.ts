// Server handler retained for a future deployment with a Node.js runtime.
import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

import { CONTACTS } from "@/lib/contacts";

export const runtime = "nodejs";

const interests = {
  dealer: "Дистрибьюторство",
  contract: "Контрактное производство",
  products: "Продукция BALFOR",
  other: "Другое",
} as const;

type Interest = keyof typeof interests;

type ContactRequest = Readonly<{
  name: string;
  phone: string;
  interest: Interest;
}>;

type SmtpError = Error & Readonly<{ code?: unknown }>;

const isDevelopment = process.env.NODE_ENV === "development";
const validNamePattern = /^[\p{L}\p{M} '-]+$/u;

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function getTrimmedString(
  data: Record<string, unknown>,
  key: string,
  maximumLength: number,
) {
  const value = data[key];

  if (typeof value !== "string") {
    return null;
  }

  const trimmedValue = value.trim();
  return trimmedValue.length <= maximumLength ? trimmedValue : null;
}

function normalizeName(value: string) {
  const normalizedValue = value.trim().replace(/\s+/gu, " ");

  return normalizedValue.length >= 2 &&
    normalizedValue.length <= 100 &&
    validNamePattern.test(normalizedValue)
    ? normalizedValue
    : null;
}

function normalizePhone(value: string) {
  const trimmedValue = value.trim();

  if (!/^[\d +()\-]+$/.test(trimmedValue)) {
    return null;
  }

  const hasLeadingPlus = trimmedValue.startsWith("+");
  const plusCount = (trimmedValue.match(/\+/g) ?? []).length;
  const digits = trimmedValue.replace(/\D/g, "");

  if (
    plusCount > 1 ||
    (plusCount === 1 && !hasLeadingPlus) ||
    digits.length < 7 ||
    digits.length > 15 ||
    new Set(digits).size === 1
  ) {
    return null;
  }

  if (digits.length === 11 && (digits.startsWith("7") || digits.startsWith("8"))) {
    return `+7${digits.slice(1)}`;
  }

  return `${hasLeadingPlus ? "+" : ""}${digits}`;
}

function formatPhoneForDisplay(phone: string) {
  if (!/^\+7\d{10}$/.test(phone)) {
    return phone;
  }

  return `+7 (${phone.slice(2, 5)}) ${phone.slice(5, 8)}-${phone.slice(8, 10)}-${phone.slice(10)}`;
}

function getValidContactRequest(body: unknown): ContactRequest | null {
  const data = asRecord(body);

  if (!data || data.consentData !== true || data.consentPrivacy !== true) {
    return null;
  }

  const name = getTrimmedString(data, "name", 100);
  const phone = getTrimmedString(data, "phone", 40);
  const interest = data.interest;
  const normalizedName = name ? normalizeName(name) : null;
  const normalizedPhone = phone ? normalizePhone(phone) : null;

  if (
    !normalizedName ||
    !normalizedPhone ||
    typeof interest !== "string" ||
    !Object.prototype.hasOwnProperty.call(interests, interest)
  ) {
    return null;
  }

  return {
    name: normalizedName,
    phone: normalizedPhone,
    interest: interest as Interest,
  };
}

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "'": "&#39;",
      '"': "&quot;",
    };

    return entities[character] ?? character;
  });
}

function getTelephoneHref(phone: string) {
  const digits = phone.replace(/\D/g, "");
  const hasLeadingPlus = phone.trim().startsWith("+");

  return `tel:${hasLeadingPlus ? "+" : ""}${digits}`;
}

function hasHoneypotValue(body: unknown) {
  const data = asRecord(body);
  return typeof data?.website === "string" && data.website.trim().length > 0;
}

function getSmtpConfig() {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const password = process.env.SMTP_PASSWORD;
  const from = process.env.SMTP_FROM?.trim() || user;
  const port = Number(process.env.SMTP_PORT ?? "465");

  if (!host || !user || !password || !from || !Number.isInteger(port) || port < 1) {
    return null;
  }

  return { host, user, password, from, port };
}

function logSmtpConfigurationDiagnostic() {
  if (!isDevelopment) {
    return;
  }

  const port = Number(process.env.SMTP_PORT ?? "465");

  console.info("Contact form SMTP diagnostics", {
    hostPresent: Boolean(process.env.SMTP_HOST?.trim()),
    userPresent: Boolean(process.env.SMTP_USER?.trim()),
    passwordPresent: Boolean(process.env.SMTP_PASSWORD),
    port: Number.isFinite(port) ? port : null,
    secure: port === 465,
  });
}

function logSmtpErrorDiagnostic(error: unknown) {
  if (!isDevelopment) {
    console.error("Contact form email delivery failed");
    return;
  }

  const smtpError = error instanceof Error ? (error as SmtpError) : null;

  console.error("Contact form SMTP delivery failed", {
    code: typeof smtpError?.code === "string" ? smtpError.code : undefined,
    name: smtpError?.name ?? "UnknownError",
    message: smtpError?.message ?? "Unknown SMTP error",
  });
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  if (hasHoneypotValue(body)) {
    return NextResponse.json({ ok: true });
  }

  const contactRequest = getValidContactRequest(body);

  if (!contactRequest) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const smtp = getSmtpConfig();

  logSmtpConfigurationDiagnostic();

  if (!smtp) {
    console.error("Contact form SMTP configuration is unavailable");
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  const submittedAt = new Intl.DateTimeFormat("ru-RU", {
    dateStyle: "medium",
    timeStyle: "medium",
    timeZone: "Europe/Moscow",
  }).format(new Date());
  const name = escapeHtml(contactRequest.name);
  const phoneDisplay = formatPhoneForDisplay(contactRequest.phone);
  const phone = escapeHtml(phoneDisplay);
  const phoneHref = getTelephoneHref(contactRequest.phone);
  const interest = escapeHtml(interests[contactRequest.interest]);

  try {
    const transporter = nodemailer.createTransport({
      host: smtp.host,
      port: smtp.port,
      secure: smtp.port === 465,
      auth: {
        user: smtp.user,
        pass: smtp.password,
      },
    });

    if (isDevelopment) {
      await transporter.verify();
    }

    await transporter.sendMail({
      from: smtp.from,
      to: CONTACTS.email,
      subject: "Новая заявка с сайта BALFOR",
      text: [
        "Новая заявка с сайта BALFOR",
        `Имя: ${contactRequest.name}`,
        `Телефон: ${phoneDisplay}`,
        `Тип обращения: ${interests[contactRequest.interest]}`,
        `Получено: ${submittedAt}`,
      ].join("\n"),
      html: `<html><body style="margin:0;padding:0;background-color:#f3f7f9;color:#101820;font-family:Arial,Helvetica,sans-serif;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:collapse;background-color:#f3f7f9;"><tr><td align="center" style="padding:32px 16px;"><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;border-collapse:collapse;background-color:#ffffff;"><tr><td style="padding:26px 32px;background-color:#075e83;color:#ffffff;"><div style="font-size:26px;font-weight:700;letter-spacing:0.08em;line-height:1.1;">BALFOR</div><div style="margin-top:7px;color:#d9edf6;font-size:13px;line-height:1.4;">Новая заявка с сайта</div></td></tr><tr><td style="padding:34px 32px 30px;"><h1 style="margin:0;color:#101820;font-size:28px;font-weight:700;line-height:1.2;">Новая заявка</h1><p style="margin:10px 0 28px;color:#66737d;font-size:16px;line-height:1.5;">Получена новая заявка через форму на сайте BALFOR.</p><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:collapse;"><tr><td style="padding:0 0 18px;border-bottom:1px solid #d8e0e4;"><div style="color:#66737d;font-size:12px;font-weight:700;letter-spacing:0.08em;line-height:1.4;text-transform:uppercase;">Имя</div><div style="margin-top:6px;color:#101820;font-size:16px;font-weight:600;line-height:1.45;">${name}</div></td></tr><tr><td style="padding:18px 0;border-bottom:1px solid #d8e0e4;"><div style="color:#66737d;font-size:12px;font-weight:700;letter-spacing:0.08em;line-height:1.4;text-transform:uppercase;">Телефон</div><a href="${phoneHref}" style="display:inline-block;margin-top:6px;color:#075e83;font-size:23px;font-weight:700;line-height:1.25;text-decoration:none;">${phone}</a></td></tr><tr><td style="padding:18px 0;border-bottom:1px solid #d8e0e4;"><div style="color:#66737d;font-size:12px;font-weight:700;letter-spacing:0.08em;line-height:1.4;text-transform:uppercase;">Тип обращения</div><div style="margin-top:6px;color:#101820;font-size:16px;font-weight:600;line-height:1.45;">${interest}</div></td></tr><tr><td style="padding:18px 0 0;"><div style="color:#66737d;font-size:12px;font-weight:700;letter-spacing:0.08em;line-height:1.4;text-transform:uppercase;">Получено</div><div style="margin-top:6px;color:#101820;font-size:16px;font-weight:600;line-height:1.45;">${submittedAt}</div></td></tr></table><table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:30px;border-collapse:collapse;"><tr><td bgcolor="#075e83" style="border-radius:4px;background-color:#075e83;"><a href="${phoneHref}" style="display:inline-block;padding:13px 20px;color:#ffffff;font-size:15px;font-weight:700;line-height:1.2;text-decoration:none;">Позвонить клиенту</a></td></tr></table></td></tr><tr><td style="padding:20px 32px 26px;border-top:1px solid #d8e0e4;"><div style="color:#66737d;font-size:12px;line-height:1.5;">Заявка отправлена с сайта BALFOR</div><div style="margin-top:8px;color:#101820;font-size:13px;line-height:1.55;"><a href="${CONTACTS.phoneHref}" style="color:#101820;text-decoration:none;">${CONTACTS.phone}</a><br /><a href="${CONTACTS.emailHref}" style="color:#075e83;text-decoration:none;">${CONTACTS.email}</a></div></td></tr></table></td></tr></table></body></html>`,
    });
  } catch (error) {
    logSmtpErrorDiagnostic(error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
