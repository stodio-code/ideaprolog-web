import { ButtonIcon, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ArrowRightIcon } from "@/components/ui/icons";
import { HeroVisual } from "./hero-visual";
import type { FlowStage } from "./procurement-flow";

const stages: FlowStage[] = [
  { title: "Perencanaan", detail: "Pedoman & SOP pengadaan" },
  { title: "Penyusunan HPS", detail: "Owner's estimate akuntabel" },
  { title: "Pemilihan penyedia", detail: "Probity advisory" },
  { title: "Kontrak", detail: "Manajemen risiko & BJR" },
  { title: "Audit", detail: "Tahan uji audit" },
];

/** Hero Beranda (PRD §5, Beranda blok 1). */
export function HomeHero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-navy-950 pt-[calc(7.5rem+env(safe-area-inset-top))] sm:pt-36 lg:pt-40"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(13,110,110,0.28),transparent_70%),radial-gradient(40%_40%_at_85%_20%,rgba(61,86,131,0.35),transparent_70%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-40 [background-image:radial-gradient(rgba(148,166,198,0.35)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(70%_60%_at_50%_20%,black,transparent)]"
      />

      <Container className="text-center">
        <div className="animate-enter">
          <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-white/6 px-2.5 py-1 font-semibold text-teal-200 ring-1 ring-white/15 ring-inset sm:gap-2 sm:px-3">
            <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-current" />
            <span className="text-[clamp(0.625rem,2.7vw,0.75rem)] min-[360px]:whitespace-nowrap">
              Partner BUMN, BUMD &amp; instansi pemerintah sejak 2017
            </span>
          </span>
        </div>

        <h1
          id="hero-title"
          className="mx-auto mt-7 max-w-[21ch] pb-[0.12em] animate-enter bg-gradient-to-b from-white from-35% to-navy-200 bg-clip-text text-[clamp(2.125rem,1.1rem+4vw,4.125rem)] leading-[1.04] font-bold tracking-[-0.035em] text-balance text-transparent [animation-delay:80ms]"
        >
          Mengamankan Eksekusi Proyek Strategis dengan Tata Kelola yang Efisien dan Tahan Uji Audit
        </h1>

        <p className="mx-auto mt-6 max-w-[60ch] animate-enter text-base leading-relaxed text-pretty text-navy-200 [animation-delay:180ms] sm:text-lg">
          Kami mendampingi instansi pemerintah, BUMN, BUMD, dan korporasi melalui tiga pilar: tata kelola dan
          pedoman pengadaan; manajemen risiko proyek, HPS, dan audit kontrak; serta pelatihan profesional di Idea
          Training Center.
        </p>

        <div className="mt-9 flex animate-enter flex-col items-stretch justify-center gap-3 [animation-delay:280ms] sm:flex-row sm:items-center">
          <ButtonLink href="/layanan-konsultansi" variant="light" size="lg">
            Jelajahi Layanan Konsultansi
            <ButtonIcon>
              <ArrowRightIcon />
            </ButtonIcon>
          </ButtonLink>
          <ButtonLink href="/training-center" variant="ghost-dark" size="lg">
            Program Idea Training Center
          </ButtonLink>
        </div>
      </Container>

      <div className="mx-auto mt-6 w-full max-w-[90rem] animate-enter-visual [animation-delay:380ms] sm:mt-8">
        <HeroVisual stages={stages} />
      </div>
    </section>
  );
}
