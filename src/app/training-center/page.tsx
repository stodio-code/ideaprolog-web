import type { Metadata } from "next";
import { CourseListJsonLd } from "@/components/seo/json-ld";
import { TrainingCatalogFromUrl } from "@/components/training/training-catalog";
import { ButtonIcon, ButtonLink } from "@/components/ui/button";
import { ClosingCta } from "@/components/ui/closing-cta";
import { ArrowRightIcon } from "@/components/ui/icons";
import { PageIntro } from "@/components/ui/page-intro";
import { pdfExists } from "@/components/ui/pdf-download-button";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { trainingPrograms, trainingServices } from "@/data/trainings";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Idea Training Center",
  description:
    "Jadwal public training, in-house training, dan persiapan sertifikasi BNSP & AAPM: risiko hukum pengadaan, penyusunan HPS, manajemen kontrak, dan tata kelola BUMN & BJR.",
  path: "/training-center",
});

export default function TrainingCenterPage() {
  const silabusAvailable = Object.fromEntries(trainingPrograms.map((p) => [p.slug, pdfExists(p.silabus.href)]));

  return (
    <>
      <CourseListJsonLd />
      <PageIntro
        kicker="Idea Training Center"
        title="Pelatihan pengadaan yang diajar langsung oleh para praktisi"
        lead="Public training, in-house training, dan persiapan sertifikasi BNSP & AAPM bagi pengelola pengadaan instansi pemerintah, BUMN, BUMD, dan korporasi."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="#jadwal" variant="light" size="lg">
            Lihat Jadwal Pelatihan
            <ButtonIcon>
              <ArrowRightIcon />
            </ButtonIcon>
          </ButtonLink>
          <ButtonLink href="/hubungi-kami?tab=training&format=in-house" variant="ghost-dark" size="lg">
            Minta In-House Training
          </ButtonLink>
        </div>
      </PageIntro>

      <section aria-labelledby="layanan-pelatihan-title" className="border-b border-slate-200/70 bg-white py-14 sm:py-16">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <h2 id="layanan-pelatihan-title" className="sr-only">
            Layanan pelatihan
          </h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trainingServices.map((s) => (
              <li key={s.title} className="border-t-2 border-teal-600 pt-5">
                <p className="font-bold text-navy-900">{s.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section id="jadwal" tone="muted" labelledBy="jadwal-title">
        <SectionHeading
          id="jadwal-title"
          title="Jadwal dan katalog kelas unggulan"
          description="Saring berdasarkan topik, format, dan metode. Setiap kelas juga dapat diselenggarakan sebagai in-house training."
        />
        <div className="mt-10">
          <TrainingCatalogFromUrl silabusAvailable={silabusAvailable} />
        </div>
      </Section>

      <ClosingCta
        title="Rancang in-house training sesuai kebutuhan tim Anda"
        lead="Materi, waktu, dan lokasi kami sesuaikan dengan organisasi Anda, termasuk persiapan sertifikasi BNSP & AAPM."
      />
    </>
  );
}
