import type { Metadata } from "next";
import { ButtonIcon, ButtonLink, ctaAttention } from "@/components/ui/button";
import { ClosingCta } from "@/components/ui/closing-cta";
import { Container } from "@/components/ui/container";
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon } from "@/components/ui/icons";
import { PageIntro } from "@/components/ui/page-intro";
import { PdfDownloadButton } from "@/components/ui/pdf-download-button";
import { servicePackages } from "@/data/services";
import { documents } from "@/data/site";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Layanan Konsultansi",
  description:
    "Empat layanan konsultansi pengadaan: pedoman & SOP pengadaan BUMN/BUMD, probity advisory proyek strategis, manajemen risiko hukum & BJR, serta review kontrak dan pendampingan sengketa.",
  path: "/layanan-konsultansi",
});

export default function LayananKonsultansiPage() {
  return (
    <>
      <PageIntro
        kicker="Layanan Konsultansi"
        title="Pendampingan pengadaan dari aturan main hingga penyelesaian sengketa"
        lead="Pilih layanan yang paling sesuai dengan tantangan organisasi Anda. Setiap layanan dapat dijalankan terpisah atau digabungkan dalam satu penugasan."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/hubungi-kami?tab=rfp" variant="light" size="lg" className={ctaAttention}>
            Minta Proposal
            <ButtonIcon>
              <ArrowRightIcon />
            </ButtonIcon>
          </ButtonLink>
          <PdfDownloadButton {...documents.companyProfile} category="company_profile" variant="ghost-dark" size="lg" />
        </div>
      </PageIntro>

      <nav aria-label="Daftar layanan" className="border-b border-slate-200/70 bg-white">
        <Container>
          <ul className="-mx-1 flex gap-2 overflow-x-auto py-4 [scrollbar-width:none]">
            {servicePackages.map((s) => (
              <li key={s.slug} className="shrink-0">
                <a
                  href={`#${s.slug}`}
                  className="inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium whitespace-nowrap text-ink-muted ring-1 ring-inset ring-slate-200 transition-colors hover:bg-surface-muted hover:text-navy-900"
                >
                  {s.shortTitle}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      {servicePackages.map((s, i) => (
        <section
          key={s.slug}
          id={s.slug}
          aria-labelledby={`${s.slug}-title`}
          className={cn("scroll-mt-24 py-20 sm:py-24", i % 2 ? "bg-surface-muted" : "bg-white")}
        >
          <Container>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <p className="text-sm font-semibold text-teal-700">Untuk {s.audience}</p>
                <h2
                  id={`${s.slug}-title`}
                  className="mt-3 text-[clamp(1.75rem,1.2rem+2vw,2.5rem)] leading-[1.1] font-bold tracking-[-0.03em] text-balance text-navy-900"
                >
                  {s.title}
                </h2>
                <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-ink">{s.summary}</p>
                <div className="mt-6 rounded-2xl border-l-4 border-teal-600 bg-teal-50/60 px-5 py-4">
                  <p className="text-sm font-semibold text-teal-800">Tantangan yang kami jawab</p>
                  <p className="mt-1 leading-relaxed text-ink">{s.problem}</p>
                </div>
                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <ButtonLink href={`/hubungi-kami?tab=rfp&service=${s.slug}`} variant="primary" size="lg" className={ctaAttention}>
                    Minta Proposal Layanan Ini
                    <ButtonIcon>
                      <ArrowRightIcon />
                    </ButtonIcon>
                  </ButtonLink>
                  {s.synergy && (
                    <a
                      href={s.synergy.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-teal-700 underline decoration-teal-300 underline-offset-4 hover:decoration-teal-600"
                    >
                      {s.synergy.label}
                      <ArrowUpRightIcon className="size-4" />
                      <span className="sr-only"> (membuka tab baru)</span>
                    </a>
                  )}
                </div>
              </div>

              <div className="grid gap-4 self-start sm:grid-cols-2 lg:col-span-6 lg:grid-cols-1">
                <div className="rounded-3xl bg-white p-6 ring-1 ring-slate-200/80 sm:p-8">
                  <h3 className="font-bold text-navy-900">Ruang lingkup</h3>
                  <ul className="mt-5 space-y-3">
                    {s.scope.map((item) => (
                      <li key={item} className="flex gap-3 leading-relaxed text-ink">
                        <CheckIcon className="mt-1 size-4 shrink-0 text-teal-600" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-3xl bg-navy-900 p-6 sm:p-8">
                  <h3 className="font-bold text-white">Hasil kerja</h3>
                  <ul className="mt-5 space-y-3">
                    {s.deliverables.map((item) => (
                      <li key={item} className="flex gap-3 leading-relaxed text-navy-100">
                        <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-teal-300" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Container>
        </section>
      ))}

      <section aria-labelledby="training-link-title" className="bg-white pt-20 sm:pt-28">
        <Container>
          <div className="flex flex-col gap-6 rounded-[2rem] bg-teal-50 p-8 ring-1 ring-teal-100 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 id="training-link-title" className="text-2xl font-bold tracking-tight text-navy-900">
                Perlu memperkuat kompetensi tim pengadaan juga?
              </h2>
              <p className="mt-2 leading-relaxed text-ink-muted">
                Idea Training Center menyelenggarakan public training, in-house training, dan persiapan sertifikasi
                BNSP & AAPM.
              </p>
            </div>
            <ButtonLink href="/training-center" variant="accent" size="lg" className="self-start lg:self-auto">
              Lihat Program Pelatihan
              <ButtonIcon>
                <ArrowRightIcon />
              </ButtonIcon>
            </ButtonLink>
          </div>
        </Container>
      </section>

      <ClosingCta title="Ceritakan proyek atau tantangan pengadaan Anda" />
    </>
  );
}
