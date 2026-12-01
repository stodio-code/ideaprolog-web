import type { Metadata } from "next";
import { ButtonIcon, ButtonLink } from "@/components/ui/button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { PageIntro } from "@/components/ui/page-intro";
import { mainNav } from "@/data/site";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan",
  robots: { index: false },
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <PageIntro
      kicker="Kesalahan 404"
      title="Halaman yang Anda cari tidak ditemukan"
      lead="Tautan mungkin sudah berubah atau halaman telah dipindahkan. Lanjutkan dari salah satu halaman berikut."
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <ButtonLink href="/" variant="light" size="lg">
          Kembali ke Beranda
          <ButtonIcon>
            <ArrowRightIcon />
          </ButtonIcon>
        </ButtonLink>
        {mainNav.slice(1).map((item) => (
          <ButtonLink key={item.href} href={item.href} variant="ghost-dark" size="lg">
            {item.label}
          </ButtonLink>
        ))}
      </div>
    </PageIntro>
  );
}
