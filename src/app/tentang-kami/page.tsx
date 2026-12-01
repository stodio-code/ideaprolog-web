import type { Metadata } from "next";
import Image from "next/image";
import { ButtonIcon, ButtonLink } from "@/components/ui/button";
import { ClosingCta } from "@/components/ui/closing-cta";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/ui/icons";
import { PageIntro } from "@/components/ui/page-intro";
import { PdfDownloadButton } from "@/components/ui/pdf-download-button";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { TrackedAnchor } from "@/components/ui/tracked-link";
import { ecosystemRoles, history, methodology, mission, teamOrder, values, vision } from "@/data/about";
import { activities, team } from "@/data/company";
import { documents } from "@/data/site";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Tentang Kami",
  description:
    "Profil PT Ideaprolog Indonesia: sejarah, visi dan misi, nilai kejujuran dan integritas, metodologi kerja berbasis mitigasi risiko, serta pimpinan dan tim ahli kami.",
  path: "/tentang-kami",
});

const members = teamOrder
  .map((slug) => team.find((m) => m.slug === slug))
  .filter((m): m is (typeof team)[number] => Boolean(m));
const [founder, ...experts] = members;

export default function TentangKamiPage() {
  return (
    <>
      <PageIntro
        kicker="Tentang Kami"
        title="Mitra pengadaan yang handal bagi instansi dan korporasi"
        lead="PT Ideaprolog Indonesia berdiri pada 2017 untuk menjawab kebutuhan BUMN, BUMD, dan lembaga pemerintah akan pendamping pengadaan yang memahami regulasi sekaligus praktik di lapangan."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <PdfDownloadButton {...documents.companyProfile} category="company_profile" variant="light" size="lg" />
          <ButtonLink href="/hubungi-kami?tab=rfp" variant="ghost-dark" size="lg">
            Minta Proposal
          </ButtonLink>
        </div>
      </PageIntro>

      {/* Profil & mandat komersial */}
      <Section id="profil" labelledBy="profil-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading id="profil-title" title="Pintu komersial resmi dalam ekosistem Dr. Nandang Sutisna" />
            <div className="mt-6 max-w-[62ch] space-y-4 text-lg leading-relaxed text-ink-muted">
              <p>
                Kami adalah entitas komersial B2B dan B2G yang melayani pendampingan teknis tata kelola pengadaan,
                manajemen risiko proyek, penyusunan HPS, audit kontrak, dan pelatihan melalui Idea Training Center.
              </p>
              <p>
                Bersama PT Idea Konsultindo Pratama dan PT Idea Training Center, kami tumbuh menjadi Ideaprolog
                Group: kompeten dengan pelatihan, cerdas dengan konsultasi, dan efisien dengan teknologi.
              </p>
            </div>
          </div>
          <ul className="grid gap-4 lg:col-span-6">
            {ecosystemRoles.map((item) => {
              const self = !item.href;
              const body = (
                <>
                  <span className="min-w-0">
                    <span className={cn("block text-sm font-semibold", self ? "text-teal-200" : "text-teal-700")}>
                      {item.role}
                    </span>
                    <span
                      className={cn("mt-1 block text-lg font-bold tracking-tight", self ? "text-white" : "text-navy-900")}
                      translate="no"
                    >
                      {item.name}
                    </span>
                    <span className={cn("mt-1 block", self ? "text-navy-200" : "text-ink-muted")}>{item.text}</span>
                  </span>
                  {!self && (
                    <ArrowUpRightIcon className="size-5 shrink-0 text-teal-600 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  )}
                </>
              );
              return (
                <li key={item.name}>
                  {item.href ? (
                    <TrackedAnchor
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      event="ecosystem_link_click"
                      params={{ destination_domain: item.name, link_location: "page" }}
                      className="group flex items-start justify-between gap-6 rounded-3xl bg-white p-6 ring-1 ring-slate-200/80 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(15,35,66,0.35)]"
                    >
                      {body}
                      <span className="sr-only"> (membuka tab baru)</span>
                    </TrackedAnchor>
                  ) : (
                    <div className="flex items-start justify-between gap-6 rounded-3xl bg-navy-900 p-6">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </Section>

      {/* Sejarah */}
      <Section id="sejarah" tone="muted" labelledBy="sejarah-title">
        <SectionHeading
          id="sejarah-title"
          title="Berawal dari pengalaman menyusun regulasi pengadaan"
          description="Ideaprolog lahir dari kebutuhan nyata yang kami temui saat mendampingi BUMN dan BUMD."
        />
        <ol className="relative mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <span aria-hidden className="absolute top-[1.375rem] right-0 left-0 hidden h-px bg-slate-300 lg:block" />
          {history.map((item) => (
            <li key={item.title} className="relative">
              <span className="relative inline-flex min-h-11 items-center rounded-full bg-white px-4 text-sm font-bold text-teal-700 ring-1 ring-slate-200">
                {item.period}
              </span>
              <h3 className="mt-5 text-lg font-bold tracking-tight text-navy-900">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-muted">{item.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Visi, misi, nilai */}
      <Section id="visi-misi" labelledBy="visi-title">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] bg-navy-900 p-8 sm:p-10">
            <h2 id="visi-title" className="text-sm font-semibold text-teal-300">
              Visi
            </h2>
            <p className="mt-4 text-xl leading-relaxed font-semibold tracking-tight text-pretty text-white sm:text-2xl">
              {vision}
            </p>
          </div>
          <div className="rounded-[2rem] bg-surface-muted p-8 ring-1 ring-slate-200/80 sm:p-10">
            <h2 className="text-sm font-semibold text-teal-700">Misi</h2>
            <p className="mt-4 text-xl leading-relaxed font-semibold tracking-tight text-pretty text-navy-900 sm:text-2xl">
              {mission}
            </p>
          </div>
        </div>
        <h3 className="mt-16 text-2xl font-bold tracking-tight text-navy-900">Nilai yang kami pegang</h3>
        <ul className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <li key={v.title} className="border-t-2 border-teal-600 pt-5">
              <p className="font-bold text-navy-900">{v.title}</p>
              <p className="mt-2 leading-relaxed text-ink-muted">{v.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Metodologi */}
      <Section id="metodologi" tone="navy" labelledBy="metodologi-title">
        <SectionHeading
          id="metodologi-title"
          tone="dark"
          title="Metodologi kerja praktis berbasis mitigasi risiko"
          description="Setiap penugasan kami jalankan dalam empat langkah, dengan catatan risiko yang terdokumentasi di setiap tahap."
        />
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {methodology.map((step, i) => (
            <li key={step.title} className="rounded-3xl bg-white/[0.04] p-6 ring-1 ring-inset ring-white/10 sm:p-7">
              <span className="text-sm font-semibold text-teal-300 tabular-nums">Langkah {i + 1}</span>
              <h3 className="mt-3 text-xl font-bold tracking-tight text-white">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-navy-200">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Pimpinan */}
      {founder && (
        <Section id={founder.slug} labelledBy="pimpinan-title">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-[2rem] bg-surface-muted ring-1 ring-slate-200/80">
                <Image
                  src={founder.photo}
                  alt={`Foto ${founder.name}`}
                  width={520}
                  height={570}
                  sizes="(min-width: 1024px) 24rem, 100vw"
                  className="h-auto w-full"
                />
              </div>
            </div>
            <div className="lg:col-span-8">
              <p className="text-sm font-semibold text-teal-700">Pimpinan</p>
              <h2 id="pimpinan-title" className="mt-2 text-[clamp(1.75rem,1.2rem+2vw,2.5rem)] leading-tight font-bold tracking-[-0.03em] text-balance text-navy-900">
                {founder.name}
              </h2>
              <p className="mt-1 text-lg text-ink-muted">Founder & Direktur Utama</p>
              <div className="mt-8 max-w-[65ch] space-y-4 leading-relaxed text-ink-muted">
                {founder.bio.slice(0, 3).map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <TrackedAnchor
                  href="https://www.nandangsutisna.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  event="ecosystem_link_click"
                  params={{ destination_domain: "nandangsutisna.com", link_location: "page" }}
                  className="inline-flex min-h-11 items-center gap-2 font-semibold text-teal-700 underline decoration-teal-300 underline-offset-4 transition-colors hover:text-teal-800 hover:decoration-teal-600"
                >
                  Profil lengkap di nandangsutisna.com
                  <ArrowUpRightIcon className="size-4" />
                  <span className="sr-only"> (membuka tab baru)</span>
                </TrackedAnchor>
              </div>
            </div>
          </div>
        </Section>
      )}

      {/* Tim ahli */}
      <Section id="tim" tone="muted" labelledBy="tim-title">
        <SectionHeading
          id="tim-title"
          title="Tim ahli kami"
          description="Konsultan BUMN dan BUMD, pengembang e-procurement, serta pengelola pelatihan dan sertifikasi."
        />
        <ul className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-6">
          {experts.map((m) => (
            <li key={m.slug} id={m.slug} className="scroll-mt-28">
              <div className="overflow-hidden rounded-3xl bg-white ring-1 ring-slate-200/80">
                <Image
                  src={m.photo}
                  alt={`Foto ${m.name}`}
                  width={520}
                  height={570}
                  sizes="(min-width: 1024px) 13rem, (min-width: 768px) 33vw, 50vw"
                  className="h-auto w-full"
                />
              </div>
              <p className="mt-4 leading-snug font-bold text-navy-900">{m.name}</p>
              <p className="mt-1 text-sm leading-snug text-ink-muted">{m.role.replace("e-P", "e\u2011P")}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Dokumentasi kegiatan */}
      <Section id="kegiatan" labelledBy="kegiatan-title">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading id="kegiatan-title" title="Hadir langsung bersama klien dan peserta" />
          <ButtonLink href="/portofolio" variant="secondary" className="self-start sm:self-auto">
            Lihat Portofolio
            <ButtonIcon>
              <ArrowRightIcon />
            </ButtonIcon>
          </ButtonLink>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {activities.slice(0, 5).map((a, i) => (
            <li
              key={a.src}
              className={cn(
                "relative overflow-hidden rounded-3xl bg-surface-sunken",
                i === 0 ? "aspect-[4/3] sm:col-span-2 lg:row-span-2 lg:aspect-auto" : "aspect-[4/3]",
              )}
            >
              <Image
                src={a.src}
                alt={a.alt}
                fill
                sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                className="object-cover"
              />
            </li>
          ))}
        </ul>
      </Section>

      <ClosingCta />
    </>
  );
}
