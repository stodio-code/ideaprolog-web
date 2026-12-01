/** Generator tautan WhatsApp PT Ideaprolog Indonesia (PRD FR-05). */

export const WHATSAPP_NUMBER = "628111185577";
export const WHATSAPP_DISPLAY = "0811-1185-577";

export const whatsappMessages = {
  general:
    "Halo PT Ideaprolog Indonesia, saya ingin berdiskusi mengenai layanan konsultansi dan pelatihan pengadaan.",
  training: (program: string) =>
    `Halo PT Ideaprolog Indonesia, saya ingin menanyakan jadwal program "${program}" di Idea Training Center.`,
  rfp: (service: string) =>
    `Halo PT Ideaprolog Indonesia, saya ingin meminta proposal untuk layanan "${service}".`,
} as const;

export function whatsappUrl(message: string = whatsappMessages.general): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
