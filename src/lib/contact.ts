/**
 * Skema & validasi form Hubungi Kami (PRD FR-04).
 * Dipakai bersama oleh form (client) dan API route (server) agar aturannya identik.
 */

import { servicePackages } from "@/data/services";
import { formatOptions, trainingPrograms, type TrainingFormat } from "@/data/trainings";

export type ContactKind = "rfp" | "training";

export const organizationTypes = [
  { value: "kementerian-lembaga", label: "Kementerian / Lembaga" },
  { value: "pemda", label: "Pemerintah daerah" },
  { value: "bumn", label: "BUMN / anak perusahaan" },
  { value: "bumd", label: "BUMD / BLU / BLUD" },
  { value: "swasta", label: "Korporasi swasta" },
  { value: "lainnya", label: "Lainnya" },
] as const;

export const serviceChoices = [
  ...servicePackages.map((s) => ({ value: s.slug, label: s.shortTitle })),
  { value: "lainnya", label: "Lainnya / belum yakin" },
];

export const programChoices = [
  ...trainingPrograms.map((p) => ({ value: p.slug, label: p.title })),
  { value: "lainnya", label: "Program lain / custom" },
];

export const LIMITS = {
  short: 120,
  long: 3000,
  participantsMax: 5000,
  /** Form yang terkirim lebih cepat dari ini dianggap bot. */
  minFillMs: 2500,
} as const;

export type FieldErrors = Partial<Record<string, string>>;

export type RfpPayload = {
  kind: "rfp";
  name: string;
  title: string;
  organization: string;
  organizationType: string;
  email: string;
  whatsapp: string;
  service: string;
  needs: string;
};

export type TrainingPayload = {
  kind: "training";
  name: string;
  organization: string;
  email: string;
  whatsapp: string;
  format: TrainingFormat | "";
  program: string;
  participants: string;
  notes: string;
};

export type ContactPayload = RfpPayload | TrainingPayload;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Rapikan teks: buang karakter kontrol, rapatkan spasi, potong panjang. */
export function clean(value: unknown, max: number = LIMITS.short): string {
  if (typeof value !== "string") return "";
  const stripped = value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
  const normalized = max > LIMITS.short ? stripped.replace(/\r\n?/g, "\n") : stripped.replace(/\s+/g, " ");
  return normalized.trim().slice(0, max);
}

/** Normalisasi nomor WhatsApp Indonesia ke format 62xxxxxxxxxx; "" bila tidak valid. */
export function normalizeWhatsapp(value: string): string {
  let digits = value.replace(/\D/g, "");
  if (digits.startsWith("0")) digits = `62${digits.slice(1)}`;
  else if (digits.startsWith("8")) digits = `62${digits}`;
  return /^62\d{8,13}$/.test(digits) ? digits : "";
}

const inList = (value: string, list: readonly { value: string }[]) => list.some((o) => o.value === value);

function common(p: { name: string; organization: string; email: string; whatsapp: string }, errors: FieldErrors) {
  if (p.name.length < 2) errors.name = "Isi nama lengkap Anda.";
  if (p.organization.length < 2) errors.organization = "Isi nama instansi atau perusahaan.";
  if (!EMAIL_RE.test(p.email)) errors.email = "Gunakan alamat email yang valid, mis. nama@instansi.go.id.";
  if (!normalizeWhatsapp(p.whatsapp)) errors.whatsapp = "Gunakan nomor WhatsApp aktif, mis. 0812 3456 7890.";
}

export function validateRfp(p: RfpPayload): FieldErrors {
  const errors: FieldErrors = {};
  common(p, errors);
  if (p.organizationType && !inList(p.organizationType, organizationTypes)) errors.organizationType = "Pilih jenis instansi.";
  if (p.service && !inList(p.service, serviceChoices)) errors.service = "Pilih layanan dari daftar.";
  if (p.needs.length < 20) errors.needs = "Ceritakan kebutuhan proyek Anda minimal 20 karakter.";
  return errors;
}

export function validateTraining(p: TrainingPayload): FieldErrors {
  const errors: FieldErrors = {};
  common(p, errors);
  if (p.format && !inList(p.format, formatOptions)) errors.format = "Pilih format pelatihan.";
  if (p.program && !inList(p.program, programChoices)) errors.program = "Pilih program dari daftar.";
  if (p.participants) {
    const n = Number(p.participants);
    if (!Number.isInteger(n) || n < 1 || n > LIMITS.participantsMax) errors.participants = "Isi perkiraan jumlah peserta dalam angka.";
  }
  return errors;
}

/** Bangun payload bersih dari objek mentah (FormData/JSON). */
export function toPayload(raw: Record<string, unknown>): ContactPayload | null {
  if (raw.kind === "rfp") {
    return {
      kind: "rfp",
      name: clean(raw.name),
      title: clean(raw.title),
      organization: clean(raw.organization),
      organizationType: clean(raw.organizationType),
      email: clean(raw.email).toLowerCase(),
      whatsapp: clean(raw.whatsapp, 32),
      service: clean(raw.service),
      needs: clean(raw.needs, LIMITS.long),
    };
  }
  if (raw.kind === "training") {
    return {
      kind: "training",
      name: clean(raw.name),
      organization: clean(raw.organization),
      email: clean(raw.email).toLowerCase(),
      whatsapp: clean(raw.whatsapp, 32),
      format: clean(raw.format) as TrainingFormat | "",
      program: clean(raw.program),
      participants: clean(raw.participants, 8),
      notes: clean(raw.notes, LIMITS.long),
    };
  }
  return null;
}

export function validate(p: ContactPayload): FieldErrors {
  return p.kind === "rfp" ? validateRfp(p) : validateTraining(p);
}

export const labelFor = {
  organizationType: (v: string) => organizationTypes.find((o) => o.value === v)?.label ?? "",
  service: (v: string) => serviceChoices.find((o) => o.value === v)?.label ?? "",
  program: (v: string) => programChoices.find((o) => o.value === v)?.label ?? "",
  format: (v: string) => formatOptions.find((o) => o.value === v)?.label ?? "",
};
