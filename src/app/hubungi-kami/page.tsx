import type { Metadata } from "next";
import { ContactFormsFromUrl } from "@/components/contact/contact-forms";
import { buttonStyles } from "@/components/ui/button";
import { ArrowUpRightIcon, MailIcon, MapPinIcon, WhatsAppIcon } from "@/components/ui/icons";
import { PageIntro } from "@/components/ui/page-intro";
import { Section } from "@/components/ui/section";
import { TrackedAnchor } from "@/components/ui/tracked-link";
import { contactInfo } from "@/data/site";
import { WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/whatsapp";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Hubungi Kami",
  description:
    "Ajukan permintaan proposal (RFP) layanan konsultansi pengadaan atau daftar dan minta jadwal in-house training di Idea Training Center.",
  path: "/hubungi-kami",
});

export default function HubungiKamiPage() {
  return (
    <>
      <PageIntro
        kicker="Hubungi Kami"
        title="Minta proposal atau jadwal pelatihan"
        lead="Isi formulir di bawah ini. Tim kami akan menindaklanjuti melalui email atau WhatsApp yang Anda cantumkan."
      />

      <Section tone="muted" className="!pt-12 sm:!pt-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-8">
            <ContactFormsFromUrl />
          </div>

          <aside aria-labelledby="kontak-langsung-title" className="min-w-0 space-y-4 lg:col-span-4">
            <div className="rounded-[2rem] bg-navy-900 p-6 sm:p-8">
              <h2 id="kontak-langsung-title" className="text-xl font-bold tracking-tight text-white">
                Lebih suka bicara langsung?
              </h2>
              <p className="mt-2 leading-relaxed text-navy-200">Hubungi tim kami melalui WhatsApp pada jam kerja.</p>
              <TrackedAnchor
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                event="click_whatsapp"
                params={{ button_location: "contact_page", page_path: "auto" }}
                className={buttonStyles("light", "lg", "mt-6 w-full")}
              >
                <WhatsAppIcon className="size-4 text-[#25D366]" />
                WhatsApp {WHATSAPP_DISPLAY}
              </TrackedAnchor>
            </div>

            <div className="rounded-[2rem] bg-white p-6 ring-1 ring-slate-200/80 sm:p-8">
              <h2 className="font-bold text-navy-900">Email</h2>
              <ul className="mt-4 space-y-4">
                {contactInfo.emails.map((e) => (
                  <li key={e.address} className="flex gap-3">
                    <MailIcon className="mt-0.5 size-5 shrink-0 text-teal-600" />
                    <span className="min-w-0">
                      <span className="block text-sm text-ink-muted">{e.label}</span>
                      <a
                        href={`mailto:${e.address}`}
                        translate="no"
                        className="font-semibold break-all text-navy-900 underline decoration-transparent underline-offset-4 transition-colors hover:decoration-teal-500"
                      >
                        {e.address}
                      </a>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[2rem] bg-white p-6 ring-1 ring-slate-200/80 sm:p-8">
              <h2 className="font-bold text-navy-900">Kantor</h2>
              <div className="mt-4 flex gap-3">
                <MapPinIcon className="mt-0.5 size-5 shrink-0 text-teal-600" />
                <address className="leading-relaxed not-italic text-ink">
                  <span className="font-semibold text-navy-900">{contactInfo.office.name}</span>
                  <span className="block">{contactInfo.office.street}</span>
                  <span className="block">{contactInfo.office.district}</span>
                </address>
              </div>
              <a
                href={contactInfo.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-teal-700 underline decoration-teal-300 underline-offset-4 hover:decoration-teal-600"
              >
                Buka di Google Maps
                <ArrowUpRightIcon className="size-4" />
                <span className="sr-only"> (membuka tab baru)</span>
              </a>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
