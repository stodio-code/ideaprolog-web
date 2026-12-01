import nodemailer from "nodemailer";
import { type ContactPayload, LIMITS, labelFor, normalizeWhatsapp, toPayload, validate } from "@/lib/contact";

/**
 * POST /api/contact — Form RFP & Pendaftaran Training (PRD FR-04).
 *
 * Pengiriman email lewat Gmail SMTP (nodemailer).
 * Env (hanya di .env.local / Vercel Env Vars, jangan di-commit):
 *   GMAIL_USER          akun Gmail pengirim, mis. ideaprolog@gmail.com
 *   GMAIL_APP_PASSWORD  App Password 16 karakter (Akun Google > Keamanan > Verifikasi 2 Langkah > Sandi aplikasi)
 *   CONTACT_TO_EMAIL    penerima notifikasi, default ideaprolog@gmail.com
 */

const TO = process.env.CONTACT_TO_EMAIL || "ideaprolog@gmail.com";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function rows(p: ContactPayload): [string, string][] {
  const wa = normalizeWhatsapp(p.whatsapp);
  const base: [string, string][] = [
    ["Nama", p.name],
    ["Instansi / perusahaan", p.organization],
    ["Email", p.email],
    ["WhatsApp", wa ? `+${wa}` : p.whatsapp],
  ];
  if (p.kind === "rfp") {
    return [
      ...base.slice(0, 1),
      ["Jabatan", p.title || "-"],
      ...base.slice(1, 2),
      ["Jenis instansi", labelFor.organizationType(p.organizationType) || "-"],
      ...base.slice(2),
      ["Layanan", labelFor.service(p.service) || "-"],
      ["Ringkasan kebutuhan", p.needs],
    ];
  }
  return [
    ...base,
    ["Format", labelFor.format(p.format) || "-"],
    ["Program", labelFor.program(p.program) || "-"],
    ["Perkiraan peserta", p.participants || "-"],
    ["Catatan / rencana jadwal", p.notes || "-"],
  ];
}

function subjectOf(p: ContactPayload): string {
  if (p.kind === "rfp") {
    return `[RFP] ${p.organization} — ${labelFor.service(p.service) || "Konsultansi"}`;
  }
  return `[Training] ${labelFor.program(p.program) || "Program pelatihan"} — ${p.organization}`;
}

function renderEmail(p: ContactPayload) {
  const list = rows(p);
  const html = `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#0f172a">
<h2 style="color:#0f2342;margin:0 0 16px">${escapeHtml(p.kind === "rfp" ? "Permintaan Proposal (RFP)" : "Pendaftaran / Jadwal Training")}</h2>
<table cellpadding="8" style="border-collapse:collapse;font-size:14px">
${list
  .map(
    ([k, v]) =>
      `<tr><td style="vertical-align:top;color:#475569;border-bottom:1px solid #e2e8f0;white-space:nowrap">${escapeHtml(k)}</td><td style="border-bottom:1px solid #e2e8f0;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
  )
  .join("\n")}
</table>
<p style="font-size:12px;color:#94a3b8;margin-top:24px">Dikirim dari formulir www.ideaprolog.com</p>
</body></html>`;
  const text = list.map(([k, v]) => `${k}: ${v}`).join("\n");
  return { html, text };
}

const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  let raw: Record<string, unknown>;
  try {
    raw = await request.json();
  } catch {
    return json({ ok: false, message: "Format permintaan tidak valid." }, 400);
  }

  // Honeypot & jebakan waktu: bot mendapat respons sukses palsu agar tidak mencoba lagi.
  const startedAt = Number(raw.startedAt);
  const tooFast = !Number.isFinite(startedAt) || Date.now() - startedAt < LIMITS.minFillMs;
  if ((typeof raw.website === "string" && raw.website.trim() !== "") || tooFast) {
    return json({ ok: true, delivered: false });
  }

  const payload = toPayload(raw);
  if (!payload) return json({ ok: false, message: "Jenis formulir tidak dikenal." }, 400);

  const errors = validate(payload);
  if (Object.keys(errors).length > 0) {
    return json({ ok: false, message: "Periksa kembali isian yang ditandai.", errors }, 422);
  }

  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  const { html, text } = renderEmail(payload);

  if (!user || !pass) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[contact] GMAIL_USER / GMAIL_APP_PASSWORD kosong — email tidak dikirim.\n${subjectOf(payload)}\n${text}`);
      return json({ ok: true, delivered: false });
    }
    console.error("[contact] GMAIL_USER / GMAIL_APP_PASSWORD belum diatur di produksi.");
    return json(
      { ok: false, message: "Formulir sedang tidak dapat mengirim email. Silakan hubungi kami melalui WhatsApp." },
      503,
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user, pass },
    });
    await transporter.sendMail({
      from: { name: "Website Ideaprolog", address: user },
      to: TO,
      replyTo: { name: payload.name, address: payload.email },
      subject: subjectOf(payload),
      html,
      text,
    });
  } catch (error) {
    console.error("[contact] Gmail SMTP gagal:", error instanceof Error ? error.message : error);
    return json({ ok: false, message: "Pesan belum terkirim. Coba lagi atau hubungi kami melalui WhatsApp." }, 502);
  }

  return json({ ok: true, delivered: true });
}
