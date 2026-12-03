"use client";

import { useMemo } from "react";
import { ButtonIcon, buttonStyles, ctaAttention } from "@/components/ui/button";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/icons";
import { PdfDownloadLink } from "@/components/ui/pdf-download-link";
import { TrackedLink } from "@/components/ui/tracked-link";
import {
  type TrainingFormat,
  type TrainingMethod,
  type TrainingProgram,
  type TrainingSession,
  type TrainingTopic,
  formatOptions,
  labelOf,
  methodOptions,
  topicOptions,
  trainingPrograms,
} from "@/data/trainings";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { replaceSearch, useLocationSearch } from "@/lib/use-location-search";

type Filters = { topic: TrainingTopic | ""; format: TrainingFormat | ""; method: TrainingMethod | "" };
const EMPTY: Filters = { topic: "", format: "", method: "" };

/** Nama parameter URL untuk setiap filter. */
const PARAM = { topic: "topik", format: "format", method: "metode" } as const;

const dateFmt = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function formatDates(s: TrainingSession): string {
  if (!s.start) return "Jadwal sesuai permintaan";
  const start = new Date(`${s.start}T00:00:00Z`);
  const end = new Date(`${s.end ?? s.start}T00:00:00Z`);
  return dateFmt.formatRange(start, end);
}

function matches(program: TrainingProgram, f: Filters): TrainingSession[] {
  if (f.topic && program.topic !== f.topic) return [];
  return program.sessions.filter((s) => (!f.format || s.format === f.format) && (!f.method || s.method === f.method));
}

function countResults(f: Filters): number {
  return trainingPrograms.reduce((sum, p) => sum + matches(p, f).length, 0);
}

function pick<T extends string>(value: string | null, options: { value: T }[]): T | "" {
  return options.some((o) => o.value === value) ? (value as T) : "";
}

/** Filter bersumber dari URL (?topik, ?format, ?metode). */
export function TrainingCatalogFromUrl({ silabusAvailable }: { silabusAvailable: Record<string, boolean> }) {
  const params = useLocationSearch();
  const filters: Filters = {
    topic: pick(params.get(PARAM.topic), topicOptions),
    format: pick(params.get(PARAM.format), formatOptions),
    method: pick(params.get(PARAM.method), methodOptions),
  };
  const onChange = (next: Filters) =>
    replaceSearch((search) => {
      (Object.keys(PARAM) as (keyof Filters)[]).forEach((key) => {
        if (next[key]) search.set(PARAM[key], next[key]);
        else search.delete(PARAM[key]);
      });
    });
  return <TrainingCatalog filters={filters} onChange={onChange} silabusAvailable={silabusAvailable} />;
}

export function TrainingCatalog({
  filters = EMPTY,
  onChange,
  silabusAvailable,
}: {
  filters?: Filters;
  onChange?: (next: Filters) => void;
  silabusAvailable: Record<string, boolean>;
}) {
  const results = useMemo(
    () =>
      trainingPrograms
        .map((program) => ({ program, sessions: matches(program, filters) }))
        .filter((r) => r.sessions.length > 0),
    [filters],
  );
  const total = results.reduce((sum, r) => sum + r.sessions.length, 0);
  const active = Boolean(filters.topic || filters.format || filters.method);

  function apply(next: Filters, change: { type: string; value: string }) {
    onChange?.(next);
    trackEvent("training_filter_used", {
      filter_type: change.type,
      filter_value: change.value || "semua",
      results_count: countResults(next),
    });
  }

  const groups = [
    { key: "topic" as const, legend: "Topik", options: topicOptions },
    { key: "format" as const, legend: "Format", options: formatOptions },
    { key: "method" as const, legend: "Metode", options: methodOptions },
  ];

  return (
    <div>
      <div className="rounded-3xl bg-white p-5 ring-1 ring-slate-200/80 sm:p-6">
        <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr_1fr]">
          {groups.map((group) => (
            <fieldset key={group.key} className="min-w-0">
              <legend className="text-sm font-semibold text-navy-900">{group.legend}</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {[{ value: "", label: "Semua" }, ...group.options].map((opt) => {
                  const checked = filters[group.key] === opt.value;
                  return (
                    <label
                      key={opt.value || "semua"}
                      className={cn(
                        "inline-flex min-h-10 cursor-pointer items-center rounded-full px-3.5 text-sm font-medium ring-1 ring-inset transition-colors duration-200",
                        "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-teal-500",
                        checked
                          ? "bg-navy-900 text-white ring-navy-900"
                          : "bg-white text-ink-muted ring-slate-200 hover:bg-surface-muted hover:text-navy-900",
                      )}
                    >
                      <input
                        type="radio"
                        name={`filter-${group.key}`}
                        value={opt.value}
                        checked={checked}
                        onChange={() =>
                          apply({ ...filters, [group.key]: opt.value } as Filters, {
                            type: PARAM[group.key],
                            value: opt.value,
                          })
                        }
                        className="sr-only"
                      />
                      {opt.label}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>
        <div className="mt-5 flex flex-col gap-3 border-t border-slate-200/80 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p aria-live="polite" className="text-sm text-ink-muted">
            Menampilkan <span className="font-semibold text-navy-900 tabular-nums">{total}</span> jadwal dari{" "}
            <span className="font-semibold text-navy-900 tabular-nums">{results.length}</span> program
          </p>
          <button
            type="button"
            onClick={() => apply(EMPTY, { type: "reset", value: "semua" })}
            disabled={!active}
            className="inline-flex min-h-10 items-center self-start rounded-full px-4 text-sm font-semibold text-teal-700 ring-1 ring-inset ring-teal-200 transition-colors hover:bg-teal-50 disabled:cursor-not-allowed disabled:opacity-40 sm:self-auto"
          >
            Reset Filter
          </button>
        </div>
      </div>

      {results.length === 0 ? (
        <div className="mt-8 rounded-3xl bg-white p-8 text-center ring-1 ring-slate-200/80 sm:p-12">
          <h3 className="text-xl font-bold tracking-tight text-navy-900">Belum ada jadwal untuk kombinasi ini</h3>
          <p className="mx-auto mt-2 max-w-[52ch] leading-relaxed text-ink-muted">
            Kami dapat menyelenggarakan program ini sebagai in-house training sesuai waktu dan lokasi pilihan Anda.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <TrackedLink
              href={`/hubungi-kami?tab=training&format=in-house${filters.topic ? `&program=${trainingPrograms.find((p) => p.topic === filters.topic)?.slug ?? ""}` : ""}`}
              event="training_card_cta_click"
              params={{ program_name: "Permintaan in-house (empty state)", program_format: "in-house" }}
              className={buttonStyles("primary", "lg", ctaAttention)}
            >
              Minta In-House Training
              <ButtonIcon>
                <ArrowRightIcon />
              </ButtonIcon>
            </TrackedLink>
            <button type="button" onClick={() => apply(EMPTY, { type: "reset", value: "semua" })} className={buttonStyles("secondary", "lg")}>
              Reset Filter
            </button>
          </div>
        </div>
      ) : (
        <ul className="mt-8 grid gap-6 lg:grid-cols-2">
          {results.map(({ program, sessions }) => (
            <li key={program.slug} className="min-w-0">
              <TrainingCard program={program} sessions={sessions} silabusAvailable={silabusAvailable[program.slug] ?? false} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function TrainingCard({
  program,
  sessions,
  silabusAvailable,
}: {
  program: TrainingProgram;
  sessions: TrainingSession[];
  silabusAvailable: boolean;
}) {
  return (
    <article
      id={program.slug}
      aria-labelledby={`${program.slug}-title`}
      className="flex h-full scroll-mt-28 flex-col rounded-3xl bg-white p-6 ring-1 ring-slate-200/80 sm:p-8"
    >
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 ring-1 ring-inset ring-teal-200">
          {labelOf(topicOptions, program.topic)}
        </span>
        <span className="text-ink-muted">{program.duration}</span>
      </div>
      <h3 id={`${program.slug}-title`} className="mt-4 text-xl leading-snug font-bold tracking-tight text-pretty text-navy-900">
        {program.title}
      </h3>
      <p className="mt-3 leading-relaxed text-ink-muted">{program.summary}</p>
      <ul className="mt-5 space-y-2 text-[0.9375rem]">
        {program.outcomes.map((o) => (
          <li key={o} className="flex gap-2.5 text-ink">
            <CheckIcon className="mt-1 size-4 shrink-0 text-teal-600" />
            {o}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-ink-muted">Peserta: {program.audience}</p>

      <h4 className="mt-7 text-sm font-semibold text-navy-900">Jadwal</h4>
      <ul className="mt-3 divide-y divide-slate-200/80 rounded-2xl bg-surface-muted ring-1 ring-slate-200/80">
        {sessions.map((s) => {
          const inHouse = s.format === "in-house";
          return (
            <li key={s.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="font-semibold text-navy-900">{formatDates(s)}</p>
                <p className="mt-0.5 text-sm text-ink-muted">
                  {labelOf(formatOptions, s.format)}, {labelOf(methodOptions, s.method).toLowerCase()}, {s.location}
                </p>
              </div>
              <TrackedLink
                href={`/hubungi-kami?tab=training&program=${program.slug}&format=${s.format}`}
                event="training_card_cta_click"
                params={{ program_name: program.title, program_format: s.format }}
                className={buttonStyles(inHouse ? "secondary" : "primary", "md", "shrink-0 self-start sm:self-auto")}
              >
                {inHouse ? "Minta Jadwal" : "Daftar"}
                <span className="sr-only"> {program.title}</span>
              </TrackedLink>
            </li>
          );
        })}
      </ul>

      <div className="mt-auto flex flex-col gap-3 pt-7 sm:flex-row">
        <PdfDownloadLink
          href={program.silabus.href}
          fileName={program.silabus.fileName}
          category="silabus"
          label="Download Silabus"
          available={silabusAvailable}
        />
        <TrackedLink
          href={`/hubungi-kami?tab=training&program=${program.slug}&format=in-house`}
          event="training_card_cta_click"
          params={{ program_name: program.title, program_format: "in-house" }}
          className={buttonStyles("accent", "md")}
        >
          Daftar / Minta Jadwal In-House
        </TrackedLink>
      </div>
    </article>
  );
}
