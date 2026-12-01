import { contactInfo, ecosystemLinks, site } from "@/data/site";
import { trainingPrograms } from "@/data/trainings";
import { jsonLdString } from "@/lib/seo";
import { WHATSAPP_NUMBER } from "@/lib/whatsapp";

function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(data) }} />;
}

const organizationId = `${site.url}/#organization`;

/** Schema Organization (PRD FR-06), dipasang di layout. */
export function OrganizationJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": ["Organization", "ProfessionalService"],
        "@id": organizationId,
        name: site.name,
        alternateName: "Ideaprolog",
        url: site.url,
        logo: `${site.url}${site.logo.color}`,
        description: site.description,
        foundingDate: "2017",
        email: contactInfo.emails[0].address,
        telephone: `+${WHATSAPP_NUMBER}`,
        address: {
          "@type": "PostalAddress",
          streetAddress: `${contactInfo.office.name}, ${contactInfo.office.street}`,
          addressLocality: "Kota Bogor",
          addressRegion: "Jawa Barat",
          addressCountry: "ID",
        },
        areaServed: { "@type": "Country", name: "Indonesia" },
        founder: { "@type": "Person", name: "Dr. Ir. Nandang Sutisna, S.H., M.B.A.", url: "https://www.nandangsutisna.com" },
        sameAs: ecosystemLinks.map((l) => l.href),
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            email: contactInfo.emails[0].address,
            telephone: `+${WHATSAPP_NUMBER}`,
            availableLanguage: ["id"],
          },
        ],
      }}
    />
  );
}

/** Schema Course untuk katalog Idea Training Center (PRD FR-06). */
export function CourseListJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Kelas unggulan Idea Training Center",
        itemListElement: trainingPrograms.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Course",
            name: p.title,
            description: p.summary,
            url: `${site.url}/training-center#${p.slug}`,
            inLanguage: "id",
            provider: { "@id": organizationId, "@type": "Organization", name: site.name, sameAs: site.url },
            // TODO(sebelum live): tambahkan hasCourseInstance (courseMode, startDate, location) dari jadwal resmi.
          },
        })),
      }}
    />
  );
}
