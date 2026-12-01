/**
 * Klien & mitra yang pernah kami dampingi. Logo di `public/images/klien/`
 * sudah dinormalisasi (latar transparan, tinggi 120px). Asli: `_migration_assets/klien-original/`.
 */

export type Client = {
  name: string;
  logo: string;
  width: number;
  height: number;
};

export const clients: Client[] = [
  { name: "Bank Indonesia", logo: "/images/klien/bank-indonesia.png", width: 120, height: 120 },
  { name: "PT Pertamina Gas", logo: "/images/klien/pertamina-gas.png", width: 630, height: 120 },
  { name: "PT Kereta Api Indonesia (Persero)", logo: "/images/klien/kereta-api-indonesia.png", width: 186, height: 120 },
  { name: "PAM Jaya", logo: "/images/klien/pam-jaya.png", width: 184, height: 120 },
  { name: "PT Angkasa Pura Aviasi", logo: "/images/klien/angkasa-pura-ii.png", width: 354, height: 120 },
  { name: "Perumda Pasar Jaya", logo: "/images/klien/pasar-jaya.png", width: 218, height: 120 },
  { name: "PT Astra International Tbk", logo: "/images/klien/astra-international.png", width: 340, height: 120 },
  { name: "Bank Aceh Syariah", logo: "/images/klien/bank-aceh-syariah.png", width: 816, height: 120 },
  { name: "Perumda Tirta Pakuan Kota Bogor", logo: "/images/klien/pdam-tirta-pakuan.png", width: 96, height: 120 },
  { name: "PT Perusahaan Gas Negara Tbk", logo: "/images/klien/pgn.png", width: 88, height: 120 },
];
