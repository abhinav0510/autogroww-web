/**
 * Receives the contact form and emails it to CONTACT_TO, sending through the
 * mailbox configured in SMTP_HOST / SMTP_PORT / SMTP_USER / SMTP_PASS.
 *
 * Without those settings, development logs the enquiry to the terminal so the
 * form can be tried end to end. Production refuses, so a lead is never silently lost.
 */
import nodemailer from "nodemailer";
import { SITE } from "@/lib/site";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const oneLine = (v: string) => v.replace(/[\r\n]+/g, " ");
const escapeHtml = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const lead = {
    name: oneLine(clean(body.name, 120)),
    company: oneLine(clean(body.company, 160)),
    email: oneLine(clean(body.email, 200)),
    need: oneLine(clean(body.need, 80)),
    budget: oneLine(clean(body.budget, 80)),
    timeline: oneLine(clean(body.timeline, 80)),
    message: clean(body.message, 4000),
  };

  if (!lead.name) return Response.json({ ok: false, error: "Please tell us your name." }, { status: 422 });
  if (!EMAIL.test(lead.email)) {
    return Response.json({ ok: false, error: "That email address doesn't look right." }, { status: 422 });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  const to = process.env.CONTACT_TO || SITE.contactEmail;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    if (process.env.NODE_ENV === "production") {
      console.error("[contact] SMTP settings are missing; enquiry was not delivered.");
      return Response.json({ ok: false, error: "We couldn't send that just now." }, { status: 503 });
    }
    console.log(`[contact] enquiry (dev only, SMTP not set, would go to ${to}):`, lead);
    return Response.json({ ok: true });
  }

  const rows: [string, string][] = [
    ["Name", lead.name],
    ["Company", lead.company || "—"],
    ["Email", lead.email],
    ["Needs", lead.need || "—"],
    ["Budget", lead.budget || "—"],
    ["Timeline", lead.timeline || "—"],
    ["Message", lead.message || "—"],
  ];

  const port = Number(SMTP_PORT) || 465;
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  try {
    await transporter.sendMail({
      from: `"${SITE.name} website" <${SMTP_USER}>`,
      to,
      replyTo: `"${lead.name.replace(/"/g, "'")}" <${lead.email}>`,
      subject: `New enquiry from ${lead.name}${lead.company ? ` (${lead.company})` : ""}`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
      html: `<table cellpadding="6" style="font-family:system-ui,sans-serif;font-size:14px;border-collapse:collapse">${rows
        .map(
          ([k, v]) =>
            `<tr><td style="color:#62626e;vertical-align:top;white-space:nowrap">${k}</td><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
        )
        .join("")}</table>`,
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[contact] email failed:", err instanceof Error ? err.message : err);
    return Response.json({ ok: false, error: "We couldn't send that just now." }, { status: 502 });
  }
}
