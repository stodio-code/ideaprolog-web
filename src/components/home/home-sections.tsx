import Image from "next/image";
import Link from "next/link";
import { ButtonIcon, ButtonLink } from "@/components/ui/button";
import { ArrowRightIcon, LeaderIcon, ScaleIcon, ShieldCheckIcon } from "@/components/ui/icons";
import { PdfDownloadButton } from "@/components/ui/pdf-download-button";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { capabilityMetrics, founderQuote, whyUs } from "@/data/about";
import { clientTotalNote, sectors } from "@/data/portfolio";
import { pillars } from "@/data/services";
import { PillarExplorer } from "./pillar-explorer";
import { documents } from "@/data/site";
import { cn } from "@/lib/cn";

/** Beranda blok 3: Grid 3 Pilar Layanan. */
export function PillarsSection() {
  return (
    <Section id="pilar-layanan" labelledBy="pilar-title">
      <SectionHeading
        id="pilar-title"
        title="Tiga pilar layanan untuk pengadaan yang efisien dan akuntabel"
        description="Dari aturan main, pengendalian risiko proyek, hingga kompetensi tim pengadaan. Ketiganya saling menguatkan."
      />
      <PillarExplorer pillars={pillars} />
    </Section>
  );
}

const whyIcons = [ShieldCheckIcon, LeaderIcon, ScaleIcon];

/** Beranda blok 4: Mengapa Ideaprolog + Corporate Metrics (PRD blok 2). */
export function WhyUsSection() {
  return (
    <Section id="mengapa-ideaprolog" tone="muted" labelledBy="mengapa-title">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-surface-sunken sm:aspect-square lg:aspect-[4/5]">
            <Image
              src="/images/kegiatan/direktur-ppi-2026-11.jpg"
              alt="Potret Dr. Ir. Nandang Sutisna, S.H., M.B.A."
              fill
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-cover object-[50%_30%]"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <SectionHeading
            id="mengapa-title"
        title="Mengapa instansi dan korporasi memilih PT Ideaprolog Indonesia"
          />
          <ul className="mt-10 space-y-8">
            {whyUs.map((item, i) => {
              const Icon = whyIcons[i];
              return (
                <li key={item.title} className="flex gap-5">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-white text-teal-600 ring-1 ring-slate-200">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold tracking-tight text-navy-900">{item.title}</h3>
                    <p className="mt-1.5 max-w-[58ch] leading-relaxed text-ink-muted">{item.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>

          <figure className="mt-10 rounded-3xl bg-white p-6 ring-1 ring-slate-200/80 sm:p-8">
            <blockquote className="text-lg leading-relaxed text-pretty text-navy-900">“{founderQuote.text}”</blockquote>
            <figcaption className="mt-5 text-sm">
              <span className="font-semibold text-navy-900">{founderQuote.author}</span>
              <span className="block text-ink-muted">{founderQuote.role}</span>
            </figcaption>
          </figure>
        </div>
      </div>

      <dl className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-slate-200 ring-1 ring-slate-200 sm:grid-cols-2 lg:grid-cols-4">
        {capabilityMetrics.map((m) => (
          <div key={m.label} className="flex flex-col bg-white p-6 sm:p-7">
            <dt className="order-2 mt-1 text-sm font-semibold text-navy-900">{m.label}</dt>
            <dd className="order-1 text-2xl font-bold tracking-tight text-teal-700 sm:text-[1.75rem]">{m.value}</dd>
            <dd className="order-3 mt-3 text-sm leading-relaxed text-ink-muted">{m.detail}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

/** Beranda blok 5: Highlight Portofolio & Sektor + Unduh Company Profile. */
export function PortfolioHighlight() {
  return (
    <Section id="portofolio-sektor" tone="navy" labelledBy="portofolio-title">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          tone="dark"
          id="portofolio-title"
        title="Rekam jejak di berbagai sektor strategis"
          description={`Kami mendampingi BUMN, BUMD, perbankan, dan instansi pemerintah. ${clientTotalNote}`}
        />
        <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
          <ButtonLink href="/portofolio" variant="light" size="lg">
            Lihat Portofolio
            <ButtonIcon>
              <ArrowRightIcon />
            </ButtonIcon>
          </ButtonLink>
          <PdfDownloadButton
            {...documents.companyProfile}
            category="company_profile"
            variant="ghost-dark"
            size="lg"
          />
        </div>
      </div>

      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {sectors.map((sector, i) => {
          const shown = sector.clients.slice(0, 3);
          const more = sector.clients.length - shown.length;
          return (
            <li key={sector.slug} className={cn(i === sectors.length - 1 && "sm:col-span-2 lg:col-span-1")}>
              <Link
                href={`/portofolio#${sector.slug}`}
                className="group flex h-full flex-col rounded-3xl bg-white/[0.04] p-6 ring-1 ring-inset ring-white/10 transition-[background-color,box-shadow,transform] duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/[0.07] hover:ring-white/20"
              >
                <h3 className="text-lg font-bold tracking-tight text-white">{sector.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-300">{sector.description}</p>
                <ul className="mt-6 space-y-1.5 border-t border-white/10 pt-5 text-sm text-navy-100">
                  {shown.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                  {more > 0 && <li className="text-teal-300">+{more} klien lainnya</li>}
                </ul>
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
