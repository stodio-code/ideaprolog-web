import { ButtonIcon, ButtonLink, ctaAttention } from "./button";
import { Container } from "./container";
import { ArrowRightIcon } from "./icons";

/** CTA penutup halaman (PRD Beranda blok 6, dipakai ulang di halaman lain). */
export function ClosingCta({
  title = "Diskusikan pendampingan proyek atau in-house training untuk tim Anda",
  lead = "Ceritakan kebutuhan organisasi Anda. Tim kami akan menyiapkan proposal atau jadwal pelatihan yang sesuai.",
}: {
  title?: string;
  lead?: string;
}) {
  return (
    <section aria-labelledby="closing-cta-title" className="bg-white py-20 sm:py-28">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-navy-900 px-6 py-14 sm:px-12 sm:py-16 lg:flex lg:items-end lg:justify-between lg:gap-16 lg:px-16">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[radial-gradient(50%_90%_at_100%_0%,rgba(13,110,110,0.55),transparent_70%)]"
          />
          <div className="max-w-2xl">
            <h2
              id="closing-cta-title"
              className="text-[clamp(1.75rem,1.2rem+2vw,2.75rem)] leading-[1.1] font-bold tracking-[-0.03em] text-balance text-white"
            >
              {title}
            </h2>
            <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-pretty text-navy-200">{lead}</p>
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0 lg:flex-col">
            <ButtonLink href="/hubungi-kami?tab=rfp" variant="light" size="lg" className={ctaAttention}>
              Minta Proposal
              <ButtonIcon>
                <ArrowRightIcon />
              </ButtonIcon>
            </ButtonLink>
            <ButtonLink href="/hubungi-kami?tab=training" variant="ghost-dark" size="lg">
              Jadwalkan In-House Training
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
