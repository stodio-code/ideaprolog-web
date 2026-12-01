import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon, MailIcon, MapPinIcon, WhatsAppIcon } from "@/components/ui/icons";
import { TrackedAnchor } from "@/components/ui/tracked-link";
import { contactInfo, ecosystemLinks, mainNav, site } from "@/data/site";
import { WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/whatsapp";

const linkStyle =
  "rounded-sm text-navy-200 underline decoration-transparent underline-offset-4 transition-[color,text-decoration-color] duration-200 hover:text-white hover:decoration-teal-300";

export function SiteFooter() {
  return (
    <footer className="bg-navy-950 text-sm text-navy-200">
      <div className="mx-auto w-full max-w-7xl px-5 pt-16 pb-[calc(6rem+env(safe-area-inset-bottom))] sm:px-8 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Image src={site.logo.white} alt={site.name} width={264} height={72} className="h-10 w-auto" />
            <p className="mt-6 max-w-sm leading-relaxed text-pretty">
              Konsultan tata kelola pengadaan, manajemen risiko proyek, dan penyelenggara Idea Training Center
              untuk instansi pemerintah, BUMN, BUMD, dan korporasi.
            </p>
          </div>

          <nav aria-labelledby="footer-nav" className="lg:col-span-2">
            <h2 id="footer-nav" className="font-semibold text-white">
              Navigasi
            </h2>
            <ul className="mt-5 space-y-3">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkStyle}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="font-semibold text-white">Kontak bisnis</h2>
            <ul className="mt-5 space-y-3">
              {contactInfo.emails.map((email) => (
                <li key={email.address} className="flex items-start gap-3">
                  <MailIcon className="mt-0.5 size-4 shrink-0 text-teal-300" />
                  <a href={`mailto:${email.address}`} className={`${linkStyle} break-all`} translate="no">
                    {email.address}
                  </a>
                </li>
              ))}
              <li className="flex items-start gap-3">
                <WhatsAppIcon className="mt-0.5 size-4 shrink-0 text-teal-300" />
                <TrackedAnchor
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkStyle}
                  event="click_whatsapp"
                  params={{ button_location: "footer", page_path: "auto" }}
                >
                  WhatsApp {WHATSAPP_DISPLAY}
                </TrackedAnchor>
              </li>
              <li className="flex items-start gap-3">
                <MapPinIcon className="mt-0.5 size-4 shrink-0 text-teal-300" />
                <address className="not-italic leading-relaxed">
                  <span className="text-white">{contactInfo.office.name}</span>
                  <span className="block">{contactInfo.office.street}</span>
                  <span className="block">{contactInfo.office.district}</span>
                </address>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-semibold text-white">Ekosistem terkait</h2>
            <ul className="mt-5 space-y-3">
              {ecosystemLinks.map((link) => (
                <li key={link.domain}>
                  <TrackedAnchor
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    event="ecosystem_link_click"
                    params={{ destination_domain: link.domain, link_location: "footer" }}
                    className="group flex items-start justify-between gap-4 rounded-2xl p-4 ring-1 ring-inset ring-white/10 transition-[background-color,box-shadow] duration-200 hover:bg-white/5 hover:ring-white/20"
                  >
                    <span className="min-w-0">
                      <span className="block font-semibold text-white" translate="no">
                        {link.domain}
                      </span>
                      <span className="mt-1 block text-navy-300">{link.description}</span>
                    </span>
                    <ArrowUpRightIcon className="mt-0.5 size-4 shrink-0 text-teal-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    <span className="sr-only"> (membuka tab baru)</span>
                  </TrackedAnchor>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-8 text-navy-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.copyrightYear} {site.name}. Hak cipta dilindungi.
          </p>
          <a href={contactInfo.mapsUrl} target="_blank" rel="noopener noreferrer" className={linkStyle}>
            Lihat lokasi Grha Ideaprolog
          </a>
        </div>
      </div>
    </footer>
  );
}
