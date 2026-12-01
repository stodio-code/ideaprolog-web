import type { Metadata } from "next";
import Image from "next/image";
import { ButtonIcon, ButtonLink } from "@/components/ui/button";
import { ClosingCta } from "@/components/ui/closing-cta";
import { ArrowRightIcon, CheckIcon, ShieldCheckIcon } from "@/components/ui/icons";
import { PageIntro } from "@/components/ui/page-intro";
import { PdfDownloadButton } from "@/components/ui/pdf-download-button";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { clients } from "@/data/clients";
import { caseStudies, clientTotalNote, sectors } from "@/data/portfolio";
import { documents } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Portofolio & Klien",
  description:
    "Rekam jejak PT Ideaprolog Indonesia mendampingi klien di sektor energi, infrastruktur, perbankan, BUMN/BUMD, kementerian, pemerintah daerah, dan korporasi.",
  path: "/portofolio",
});

export default function PortofolioPage() {
  return (
    <>
      <PageIntro
        kicker="Portofolio & Klien"
        title="Rekam jejak di berbagai sektor strategis"
        lead={`Kami mendampingi BUMN, BUMD, perbankan, kementerian, pemerintah daerah, dan korporasi. ${clientTotalNote}`}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <PdfDownloadButton {...documents.companyProfile} category="company_profile" variant="light" size="lg" />
          <ButtonLink href="/hubungi-kami?tab=rfp" variant="ghost-dark" size="lg">
            Minta Proposal
          </ButtonLink>
        </div>
      </PageIntro>

      <Section id="klien" labelledBy="klien-title">
        <SectionHeading id="klien-title" title="Sebagian klien yang telah kami dampingi" />
        <ul className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-slate-200 ring-1 ring-slate-200 md:grid-cols-5">
          {clients.map((c) => {
            const ratio = c.width / c.height;
            return (
              <li key={c.name} className="flex h-28 items-center justify-center bg-white px-6 sm:h-32">
                <Image
                  src={c.logo}
                  alt={c.name}
                  width={c.width}
                  height={c.height}
                  sizes="200px"
                  className={
                    ratio >= 4 ? "h-7 w-auto max-w-full object-contain" : ratio >= 1.8 ? "h-10 w-auto max-w-full object-contain" : "h-14 w-auto object-contain"
                  }
                />
              </li>
            );
          })}
        </ul>
      </Section>

      <Section id="sektor" tone="muted" labelledBy="sektor-title">
        <SectionHeading
          id="sektor-title"
          title="Sektor dan lingkup pendampingan"
          description="Ringkasan jenis pekerjaan yang kami tangani di setiap sektor."
        />
        <div className="mt-14 space-y-4">
          {sectors.map((sector) => (
            <article
              key={sector.slug}
              id={sector.slug}
              aria-labelledby={`${sector.slug}-title`}
              className="grid scroll-mt-28 gap-8 rounded-3xl bg-white p-6 ring-1 ring-slate-200/80 sm:p-8 lg:grid-cols-12 lg:gap-10"
            >
              <div className="lg:col-span-4">
                <h3 id={`${sector.slug}-title`} className="text-2xl font-bold tracking-tight text-navy-900">
                  {sector.name}
                </h3>
                <p className="mt-2 leading-relaxed text-ink-muted">{sector.description}</p>
              </div>
              <div className="lg:col-span-4">
                <p className="text-sm font-semibold text-teal-700">Klien</p>
                <ul className="mt-3 space-y-1.5 text-ink">
                  {sector.clients.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-4">
                <p className="text-sm font-semibold text-teal-700">Lingkup pendampingan</p>
                <ul className="mt-3 space-y-2.5">
                  {sector.scope.map((s) => (
                    <li key={s} className="flex gap-2.5 leading-relaxed text-ink">
                      <CheckIcon className="mt-1 size-4 shrink-0 text-teal-600" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <div className="flex flex-col gap-5 rounded-3xl bg-teal-50 p-6 ring-1 ring-teal-100 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex gap-4">
              <ShieldCheckIcon className="mt-0.5 size-6 shrink-0 text-teal-600" />
              <div>
                <h3 className="font-bold text-navy-900">Kerahasiaan klien kami jaga</h3>
                <p className="mt-1 max-w-[62ch] leading-relaxed text-ink-muted">
                  Rincian pekerjaan, nilai proyek, dan dokumen klien hanya kami sampaikan atas persetujuan klien yang
                  bersangkutan.
                </p>
              </div>
            </div>
            <ButtonLink href="/layanan-konsultansi" variant="secondary" className="self-start sm:self-auto">
              Lihat Layanan
              <ButtonIcon>
                <ArrowRightIcon />
              </ButtonIcon>
            </ButtonLink>
          </div>
        </div>
      </Section>

      <Section id="studi-kasus" labelledBy="studi-kasus-title">
        <SectionHeading
          id="studi-kasus-title"
          title="Studi kasus pendampingan"
          description="Ringkasan penugasan dengan identitas klien disamarkan."
        />
        <ul className="mt-14 grid gap-6 lg:grid-cols-2">
          {caseStudies.map((c) => (
            <li key={c.slug}>
              <article
                aria-labelledby={`${c.slug}-title`}
                className="flex h-full flex-col rounded-3xl bg-white p-6 ring-1 ring-slate-200/80 sm:p-8"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 ring-1 ring-inset ring-teal-200">
                    {c.sector}
                  </span>
                  <span className="text-sm text-ink-muted">{c.client}</span>
                </div>
                <h3 id={`${c.slug}-title`} className="mt-5 text-xl leading-snug font-bold tracking-tight text-navy-900">
                  {c.title}
                </h3>
                <dl className="mt-6 space-y-5 text-[0.9375rem] leading-relaxed">
                  <div>
                    <dt className="font-semibold text-navy-900">Tantangan</dt>
                    <dd className="mt-1 text-ink-muted">{c.challenge}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-navy-900">Pendekatan</dt>
                    <dd className="mt-2">
                      <ul className="space-y-2">
                        {c.approach.map((a) => (
                          <li key={a} className="flex gap-2.5 text-ink">
                            <CheckIcon className="mt-1 size-4 shrink-0 text-teal-600" />
                            {a}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                  <div className="rounded-2xl bg-navy-900 p-5">
                    <dt className="font-semibold text-teal-300">Hasil</dt>
                    <dd className="mt-1 text-navy-100">{c.outcome}</dd>
                  </div>
                </dl>
                <p className="mt-auto pt-6 text-sm text-ink-muted">Layanan: {c.services.join(", ")}</p>
              </article>
            </li>
          ))}
        </ul>
      </Section>

      <ClosingCta />
    </>
  );
}
