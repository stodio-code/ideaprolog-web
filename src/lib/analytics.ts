/**
 * Helper analitik (PRD §6).
 *
 * `trackEvent` selalu mendorong event ke `window.dataLayer`. Selama GTM/GA4
 * belum dipasang (Fase 6), dataLayer hanya menampung event tanpa efek apa pun,
 * jadi aman dipanggil dari komponen mana pun sejak fase development.
 * Setelah `NEXT_PUBLIC_GTM_ID` diisi, GTM membaca antrean yang sama.
 */

export type AnalyticsEvents = {
  cta_header_click: { cta_label: string; page_path: string };
  ecosystem_link_click: { destination_domain: string; link_location: "footer" | "page" };
  training_filter_used: { filter_type: string; filter_value: string; results_count: number };
  training_card_cta_click: { program_name: string; program_format: string };
  file_download_pdf: {
    file_name: string;
    file_category: "company_profile" | "silabus";
    source_page: string;
  };
  generate_lead_rfp: { service_category: string; organization_type: string };
  generate_lead_training: { program_name: string; training_format: string; participant_count: number };
  click_whatsapp: {
    button_location: "floating" | "contact_page" | "form_success" | "training_card" | "header" | "footer";
    page_path: string;
  };
};

export type AnalyticsEventName = keyof AnalyticsEvents;

type DataLayerEntry = Record<string, unknown>;

declare global {
  interface Window {
    dataLayer?: DataLayerEntry[];
  }
}

export const analyticsIds = {
  gtm: process.env.NEXT_PUBLIC_GTM_ID ?? "",
  ga4: process.env.NEXT_PUBLIC_GA_ID ?? "",
} as const;

export function trackEvent<E extends AnalyticsEventName>(event: E, params: AnalyticsEvents[E]): void {
  if (typeof window === "undefined") return;
  try {
    window.dataLayer = window.dataLayer ?? [];
    window.dataLayer.push({ event, ...params });
    if (process.env.NODE_ENV === "development") {
      console.debug("[analytics]", event, params);
    }
  } catch {
    // Analitik tidak boleh mengganggu interaksi pengguna.
  }
}

/** Path halaman saat ini, untuk parameter `page_path` / `source_page`. */
export function currentPath(): string {
  return typeof window === "undefined" ? "" : window.location.pathname;
}
