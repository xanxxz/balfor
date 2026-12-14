import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

import { CONTACTS } from "@/lib/contacts";

import {
  contactInterests,
  isContactInterest,
  normalizeContactName,
  normalizeContactPhone,
  type ContactInterest,
} from "@/lib/contact-form";

type ContactRequest = Readonly<{
  name: string;
  phone: string;
  interest: ContactInterest;
}>;

type SmtpError = Error & Readonly<{ code?: unknown; responseCode?: unknown }>;

const isDevelopment = process.env.NODE_ENV === "development";
const maxBodyBytes = 4096;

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
  const normalizedName = name ? normalizeContactName(name) : null;
  const normalizedPhone = phone ? normalizeContactPhone(phone) : null;

  if (
    !normalizedName ||
    !normalizedPhone ||
    !isContactInterest(interest)
  ) {
    return null;
  }

  return {
    name: normalizedName,
    phone: normalizedPhone,
    interest,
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
  const to = process.env.SMTP_TO?.trim() || CONTACTS.email;

  if (!host || !user || !password || !from || !Number.isInteger(port) || port < 1 || port > 65535) {
    return null;
  }

  return { host, user, password, from, to, port };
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
  const smtpError = error instanceof Error ? (error as SmtpError) : null;

  console.error("Contact form SMTP delivery failed", {
    code: typeof smtpError?.code === "string" ? smtpError.code : undefined,
    responseCode: typeof smtpError?.responseCode === "number" ? smtpError.responseCode : undefined,
  });
}

function respond(ok: boolean, status = 200) {
  return NextResponse.json({ ok }, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

async function parseRequestBody(request: Request): Promise<unknown> {
  const reader = request.body?.getReader();
  if (!reader) throw new SyntaxError("Missing request body");

  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let text = "";

  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) return JSON.parse(text + decoder.decode());
      bytes += value.byteLength;
      if (bytes > maxBodyBytes) {
        await reader.cancel();
        throw new RangeError("Contact request too large");
      }
      text += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") return respond(false, 403);
  const mediaType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (mediaType !== "application/json") return respond(false, 415);
  if (Number(request.headers.get("content-length")) > maxBodyBytes) return respond(false, 413);

  let body: unknown;

  try {
    body = await parseRequestBody(request);
  } catch (error) {
    return respond(false, error instanceof RangeError ? 413 : 400);
  }

  if (hasHoneypotValue(body)) {
    return respond(true);
  }

  const contactRequest = getValidContactRequest(body);

  if (!contactRequest) {
    return respond(false, 400);
  }

  const smtp = getSmtpConfig();

  logSmtpConfigurationDiagnostic();

  if (!smtp) {
    console.error("Contact form SMTP configuration is unavailable");
    return respond(false, 503);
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
  const interest = escapeHtml(contactInterests[contactRequest.interest]);

  try {
    const transporter = nodemailer.createTransport({
      host: smtp.host,
      port: smtp.port,
      secure: smtp.port === 465,
      requireTLS: smtp.port !== 465,
      dnsTimeout: 5000,
      connectionTimeout: 6000,
      greetingTimeout: 6000,
      socketTimeout: 9000,
      auth: {
        user: smtp.user,
        pass: smtp.password,
      },
    });

    if (isDevelopment) {
      await transporter.verify();
    }

    const delivery = await transporter.sendMail({
      from: smtp.from,
      to: smtp.to,
      subject: "Новая заявка с сайта BALFOR",
      text: [
        "Новая заявка с сайта BALFOR",
        `Имя: ${contactRequest.name}`,
        `Телефон: ${phoneDisplay}`,
        `Тип обращения: ${contactInterests[contactRequest.interest]}`,
        `Получено: ${submittedAt}`,
      ].join("\n"),
      html: `<html><body style="margin:0;padding:0;background-color:#f3f7f9;color:#101820;font-family:Arial,Helvetica,sans-serif;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:collapse;background-color:#f3f7f9;"><tr><td align="center" style="padding:32px 16px;"><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;border-collapse:collapse;background-color:#ffffff;"><tr><td style="padding:26px 32px;background-color:#075e83;color:#ffffff;"><div style="font-size:26px;font-weight:700;letter-spacing:0.08em;line-height:1.1;">BALFOR</div><div style="margin-top:7px;color:#d9edf6;font-size:13px;line-height:1.4;">Новая заявка с сайта</div></td></tr><tr><td style="padding:34px 32px 30px;"><h1 style="margin:0;color:#101820;font-size:28px;font-weight:700;line-height:1.2;">Новая заявка</h1><p style="margin:10px 0 28px;color:#66737d;font-size:16px;line-height:1.5;">Получена новая заявка через форму на сайте BALFOR.</p><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:collapse;"><tr><td style="padding:0 0 18px;border-bottom:1px solid #d8e0e4;"><div style="color:#66737d;font-size:12px;font-weight:700;letter-spacing:0.08em;line-height:1.4;text-transform:uppercase;">Имя</div><div style="margin-top:6px;color:#101820;font-size:16px;font-weight:600;line-height:1.45;">${name}</div></td></tr><tr><td style="padding:18px 0;border-bottom:1px solid #d8e0e4;"><div style="color:#66737d;font-size:12px;font-weight:700;letter-spacing:0.08em;line-height:1.4;text-transform:uppercase;">Телефон</div><a href="${phoneHref}" style="display:inline-block;margin-top:6px;color:#075e83;font-size:23px;font-weight:700;line-height:1.25;text-decoration:none;">${phone}</a></td></tr><tr><td style="padding:18px 0;border-bottom:1px solid #d8e0e4;"><div style="color:#66737d;font-size:12px;font-weight:700;letter-spacing:0.08em;line-height:1.4;text-transform:uppercase;">Тип обращения</div><div style="margin-top:6px;color:#101820;font-size:16px;font-weight:600;line-height:1.45;">${interest}</div></td></tr><tr><td style="padding:18px 0 0;"><div style="color:#66737d;font-size:12px;font-weight:700;letter-spacing:0.08em;line-height:1.4;text-transform:uppercase;">Получено</div><div style="margin-top:6px;color:#101820;font-size:16px;font-weight:600;line-height:1.45;">${submittedAt}</div></td></tr></table><table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:30px;border-collapse:collapse;"><tr><td bgcolor="#075e83" style="border-radius:4px;background-color:#075e83;"><a href="${phoneHref}" style="display:inline-block;padding:13px 20px;color:#ffffff;font-size:15px;font-weight:700;line-height:1.2;text-decoration:none;">Позвонить клиенту</a></td></tr></table></td></tr><tr><td style="padding:20px 32px 26px;border-top:1px solid #d8e0e4;"><div style="color:#66737d;font-size:12px;line-height:1.5;">Заявка отправлена с сайта BALFOR</div><div style="margin-top:8px;color:#101820;font-size:13px;line-height:1.55;"><a href="${CONTACTS.phoneHref}" style="color:#101820;text-decoration:none;">${CONTACTS.phone}</a><br /><a href="${CONTACTS.emailHref}" style="color:#075e83;text-decoration:none;">${CONTACTS.email}</a></div></td></tr></table></td></tr></table></body></html>`,
    });

    if (!delivery.accepted.length) return respond(false, 502);
  } catch (error) {
    logSmtpErrorDiagnostic(error);
    return respond(false, 502);
  }

  return respond(true);
}
