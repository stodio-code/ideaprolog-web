"use client";

import { type FormEvent, type KeyboardEvent, type ReactNode, useEffect, useId, useRef, useState } from "react";
import { ButtonIcon, buttonStyles, ctaAttention } from "@/components/ui/button";
import { ArrowRightIcon, CheckIcon, WhatsAppIcon } from "@/components/ui/icons";
import { TrackedAnchor } from "@/components/ui/tracked-link";
import { formatOptions } from "@/data/trainings";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import {
  type ContactKind,
  type ContactPayload,
  type FieldErrors,
  LIMITS,
  labelFor,
  organizationTypes,
  programChoices,
  serviceChoices,
  toPayload,
  validate,
} from "@/lib/contact";
import { replaceSearch, useLocationSearch } from "@/lib/use-location-search";
import { whatsappUrl } from "@/lib/whatsapp";

type Prefill = { tab: ContactKind; service: string; program: string; format: string };
const DEFAULT_PREFILL: Prefill = { tab: "rfp", service: "", program: "", format: "" };

const valid = (value: string | null, list: readonly { value: string }[]) =>
  value && list.some((o) => o.value === value) ? value : "";

/** Membaca ?tab, ?service, ?program, ?format dari URL. */
export function ContactFormsFromUrl() {
  const params = useLocationSearch();
  const prefill: Prefill = {
    tab: params.get("tab") === "training" ? "training" : "rfp",
    service: valid(params.get("service"), serviceChoices),
    program: valid(params.get("program"), programChoices),
    format: valid(params.get("format"), formatOptions),
  };
  return <ContactForms prefill={prefill} />;
}

const TABS: { id: ContactKind; label: string; hint: string }[] = [
  { id: "rfp", label: "Permintaan Proposal (RFP)", hint: "Layanan konsultansi" },
  { id: "training", label: "Pendaftaran / Jadwal Training", hint: "Public, in-house, sertifikasi" },
];

export function ContactForms({ prefill = DEFAULT_PREFILL }: { prefill?: Prefill }) {
  // Tab bersumber dari URL (?tab=), diperbarui lewat replaceSearch().
  const tab = prefill.tab;
  const tabRefs = useRef<Record<ContactKind, HTMLButtonElement | null>>({ rfp: null, training: null });
  const baseId = useId();

  function select(next: ContactKind, focus = false) {
    replaceSearch((search) => search.set("tab", next));
    if (focus) requestAnimationFrame(() => tabRefs.current[next]?.focus());
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft" || e.key === "Home" || e.key === "End") {
      e.preventDefault();
      const i = TABS.findIndex((t) => t.id === tab);
      const next =
        e.key === "Home" ? 0 : e.key === "End" ? TABS.length - 1 : (i + (e.key === "ArrowRight" ? 1 : -1) + TABS.length) % TABS.length;
      select(TABS[next].id, true);
    }
  }

  return (
    <div className="rounded-[2rem] bg-white ring-1 ring-slate-200/80">
      <div role="tablist" aria-label="Jenis formulir" className="grid grid-cols-2 gap-1 border-b border-slate-200/80 p-2" onKeyDown={onKeyDown}>
        {TABS.map((t) => {
          const selected = tab === t.id;
          return (
            <button
              key={t.id}
              ref={(el) => {
                tabRefs.current[t.id] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${t.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${t.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(t.id)}
              className={cn(
                "min-h-14 rounded-[1.4rem] px-3 py-2 text-left transition-colors duration-200 sm:px-5",
                selected ? "bg-navy-900 text-white" : "text-ink-muted hover:bg-surface-muted hover:text-navy-900",
              )}
            >
              <span className="block text-sm font-semibold sm:text-[0.9375rem]">{t.label}</span>
              <span className={cn("hidden text-xs sm:block", selected ? "text-navy-200" : "text-ink-muted")}>{t.hint}</span>
            </button>
          );
        })}
      </div>

      {TABS.map((t) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`${baseId}-panel-${t.id}`}
          aria-labelledby={`${baseId}-tab-${t.id}`}
          hidden={tab !== t.id}
          className="p-5 sm:p-8"
        >
          <LeadForm kind={t.id} prefill={prefill} />
        </div>
      ))}
    </div>
  );
}

type Status = { state: "idle" } | { state: "submitting" } | { state: "error"; message: string } | { state: "success"; payload: ContactPayload };

function LeadForm({ kind, prefill }: { kind: ContactKind; prefill: Prefill }) {
  const formRef = useRef<HTMLFormElement>(null);
  const startedAt = useRef<number>(0);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [dirty, setDirty] = useState(false);
  const id = useId();

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  // Isi otomatis dari URL (?service, ?program, ?format) setelah hidrasi; tidak menimpa pilihan pengguna.
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const entries: [string, string][] = [
      ["service", prefill.service],
      ["program", prefill.program],
      ["format", prefill.format],
    ];
    for (const [name, value] of entries) {
      const el = form.elements.namedItem(name);
      if (value && el instanceof HTMLSelectElement && !el.value) el.value = value;
    }
  }, [prefill.service, prefill.program, prefill.format]);

  // Peringatkan bila meninggalkan halaman dengan isian yang belum terkirim.
  useEffect(() => {
    if (!dirty || status.state === "success") return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty, status.state]);

  function focusFirstError(errs: FieldErrors) {
    const first = Object.keys(errs)[0];
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const raw = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, unknown>;
    const payload = toPayload({ ...raw, kind });
    if (!payload) return;
    const errs = validate(payload);
    setErrors(errs);
    if (Object.keys(errs).length) {
      setStatus({ state: "idle" });
      focusFirstError(errs);
      return;
    }

    setStatus({ state: "submitting" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...raw, kind, startedAt: startedAt.current }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: FieldErrors };
      if (!res.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
          focusFirstError(data.errors);
        }
        setStatus({ state: "error", message: data.message ?? "Pesan belum terkirim. Coba lagi beberapa saat lagi." });
        return;
      }
      if (payload.kind === "rfp") {
        trackEvent("generate_lead_rfp", {
          service_category: payload.service || "tidak_dipilih",
          organization_type: payload.organizationType || "tidak_dipilih",
        });
      } else {
        trackEvent("generate_lead_training", {
          program_name: labelFor.program(payload.program) || "tidak_dipilih",
          training_format: payload.format || "tidak_dipilih",
          participant_count: Number(payload.participants) || 0,
        });
      }
      setDirty(false);
      setStatus({ state: "success", payload });
    } catch {
      setStatus({ state: "error", message: "Koneksi terputus. Periksa jaringan Anda lalu coba lagi." });
    }
  }

  if (status.state === "success") {
    return (
      <SuccessPanel
        payload={status.payload}
        onReset={() => {
          setErrors({});
          setStatus({ state: "idle" });
          startedAt.current = Date.now();
        }}
      />
    );
  }

  const submitting = status.state === "submitting";
  const f = (name: string) => ({ name, id: `${id}-${name}`, error: errors[name] });

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} onInput={() => setDirty(true)} className="space-y-6">
      {/* Honeypot: tersembunyi dari manusia, sering diisi bot. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Nama lengkap" required {...f("name")}>
          {(p) => <input {...p} type="text" autoComplete="name" maxLength={LIMITS.short} placeholder="Nama Anda…" />}
        </Field>
        {kind === "rfp" ? (
          <Field label="Jabatan" {...f("title")}>
            {(p) => <input {...p} type="text" autoComplete="organization-title" maxLength={LIMITS.short} placeholder="mis. Kepala UKPBJ…" />}
          </Field>
        ) : (
          <Field label="Nama instansi / perusahaan" required {...f("organization")}>
            {(p) => <input {...p} type="text" autoComplete="organization" maxLength={LIMITS.short} placeholder="Nama instansi…" />}
          </Field>
        )}
      </div>

      {kind === "rfp" && (
        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="Nama instansi / perusahaan" required {...f("organization")}>
            {(p) => <input {...p} type="text" autoComplete="organization" maxLength={LIMITS.short} placeholder="Nama instansi…" />}
          </Field>
          <Field label="Jenis instansi" {...f("organizationType")}>
            {(p) => (
              <select {...p} defaultValue="">
                <option value="">Pilih jenis instansi</option>
                {organizationTypes.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            )}
          </Field>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label={kind === "rfp" ? "Email bisnis" : "Email"} required {...f("email")}>
          {(p) => (
            <input {...p} type="email" inputMode="email" autoComplete="email" spellCheck={false} maxLength={LIMITS.short} placeholder="nama@instansi.go.id…" />
          )}
        </Field>
        <Field label="Nomor WhatsApp" required hint="Kami hubungi melalui nomor ini." {...f("whatsapp")}>
          {(p) => <input {...p} type="tel" inputMode="tel" autoComplete="tel" maxLength={32} placeholder="0812 3456 7890…" />}
        </Field>
      </div>

      {kind === "rfp" ? (
        <>
          <Field label="Layanan konsultansi" {...f("service")}>
            {(p) => (
              <select {...p} defaultValue="">
                <option value="">Pilih layanan</option>
                {serviceChoices.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            )}
          </Field>
          <Field label="Ringkasan kebutuhan proyek" required hint="Tujuan, ruang lingkup, nilai atau tenggat bila ada." {...f("needs")}>
            {(p) => <textarea {...p} rows={5} maxLength={LIMITS.long} placeholder="Ceritakan proyek atau tantangan pengadaan Anda…" />}
          </Field>
        </>
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2">
            <Field label="Format" {...f("format")}>
              {(p) => (
                <select {...p} defaultValue="">
                  <option value="">Pilih format</option>
                  {formatOptions.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              )}
            </Field>
            <Field label="Perkiraan jumlah peserta" {...f("participants")}>
              {(p) => <input {...p} type="number" inputMode="numeric" min={1} max={LIMITS.participantsMax} placeholder="mis. 25…" />}
            </Field>
          </div>
          <Field label="Program pelatihan" {...f("program")}>
            {(p) => (
              <select {...p} defaultValue="">
                <option value="">Pilih program</option>
                {programChoices.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            )}
          </Field>
          <Field label="Catatan / rencana jadwal" {...f("notes")}>
            {(p) => <textarea {...p} rows={4} maxLength={LIMITS.long} placeholder="Tanggal yang diinginkan, lokasi, atau kebutuhan khusus…" />}
          </Field>
        </>
      )}

      <div aria-live="polite" className="empty:hidden">
        {status.state === "error" && (
          <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-800 ring-1 ring-red-200">{status.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink-muted">
          <span aria-hidden className="text-red-700">*</span> wajib diisi
        </p>
        <button type="submit" disabled={submitting} className={buttonStyles("primary", "lg", ctaAttention)}>
          {submitting ? (
            <>
              <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Mengirim…
            </>
          ) : (
            <>
              {kind === "rfp" ? "Kirim Permintaan Proposal" : "Kirim Pendaftaran"}
              <ButtonIcon>
                <ArrowRightIcon />
              </ButtonIcon>
            </>
          )}
        </button>
      </div>
    </form>
  );
}

type FieldControlProps = {
  id: string;
  name: string;
  required?: boolean;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
  className: string;
};

function Field({
  label,
  name,
  id,
  required,
  hint,
  error,
  children,
}: {
  label: string;
  name: string;
  id: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: (props: FieldControlProps) => ReactNode;
}) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-navy-900">
        {label}
        {required && (
          <span aria-hidden className="text-red-700">
            {" "}
            *
          </span>
        )}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-sm text-ink-muted">
          {hint}
        </p>
      )}
      <div className="mt-2">
        {children({
          id,
          name,
          required,
          "aria-invalid": error ? true : undefined,
          "aria-describedby": describedBy,
          className: cn(
            "block w-full min-h-12 rounded-2xl bg-white px-4 py-3 text-base text-ink ring-1 ring-inset transition-shadow duration-200 placeholder:text-slate-400",
            "focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-teal-500",
            error ? "ring-red-400" : "ring-slate-300 hover:ring-slate-400",
          ),
        })}
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

function SuccessPanel({ payload, onReset }: { payload: ContactPayload; onReset: () => void }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => headingRef.current?.focus(), []);

  const topic =
    payload.kind === "rfp"
      ? labelFor.service(payload.service) || "layanan konsultansi"
      : labelFor.program(payload.program) || "program pelatihan";
  const message =
    payload.kind === "rfp"
      ? `Halo PT Ideaprolog Indonesia, saya ${payload.name} dari ${payload.organization}. Saya baru mengirim permintaan proposal untuk "${topic}" melalui website. Mohon konfirmasinya.`
      : `Halo PT Ideaprolog Indonesia, saya ${payload.name} dari ${payload.organization}. Saya baru mendaftar / meminta jadwal "${topic}" melalui website. Mohon konfirmasinya.`;

  return (
    <div className="py-4 text-center sm:py-8">
      <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-teal-50 text-teal-600 ring-1 ring-teal-200">
        <CheckIcon className="size-7" />
      </span>
      <h3 ref={headingRef} tabIndex={-1} className="mt-6 text-2xl font-bold tracking-tight text-navy-900 outline-none">
        Terima kasih, {payload.name}. Permintaan Anda sudah terkirim.
      </h3>
      <p className="mx-auto mt-3 max-w-[54ch] leading-relaxed text-ink-muted">
        Tim kami akan menghubungi Anda melalui email atau WhatsApp terkait {topic}. Untuk tindak lanjut lebih cepat,
        lanjutkan konfirmasi melalui WhatsApp.
      </p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <TrackedAnchor
          href={whatsappUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          event="click_whatsapp"
          params={{ button_location: "form_success", page_path: "auto" }}
          className={buttonStyles("primary", "lg")}
        >
          <WhatsAppIcon className="size-4 text-[#25D366]" />
          Lanjutkan Konfirmasi via WhatsApp
        </TrackedAnchor>
        <button type="button" onClick={onReset} className={buttonStyles("secondary", "lg")}>
          Kirim Permintaan Lain
        </button>
      </div>
    </div>
  );
}
