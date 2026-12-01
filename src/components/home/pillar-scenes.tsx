import type { CSSProperties, ReactNode } from "react";

/**
 * Ilustrasi animasi per pilar (Beranda, "Tiga pilar layanan").
 * Mekanisme tab + ilustrasi diadaptasi dari bagian "Bagaimana Kami Bekerja" stodio.id/about;
 * isi ilustrasinya khusus pengadaan. Setiap scene = dua panel SVG yang bertumpuk di ponsel.
 */

const C = {
  navy: "#0f2342",
  navy800: "#162a4b",
  navy100: "#e1e7f1",
  navy200: "#c3cee2",
  ink: "#0f172a",
  muted: "#475569",
  line: "#e2e8f0",
  teal: "#0d6e6e",
  teal700: "#0b5c5d",
  teal300: "#7cd0c9",
  teal100: "#d5f2ef",
  teal50: "#effaf9",
  amber: "#fdecc8",
  red: "#fbdcdc",
};

const d = (ms: number, extra?: Record<string, string>) => ({ "--d": `${ms}ms`, ...extra }) as CSSProperties;

function Panel({ viewBox, label, children }: { viewBox: string; label: string; children: ReactNode }) {
  return (
    <svg viewBox={viewBox} role="img" aria-label={label} className="ps-scene h-auto w-full">
      {children}
    </svg>
  );
}

function Check({ cx, cy, delay }: { cx: number; cy: number; delay: number }) {
  return (
    <g>
      <circle className="ps-pop" style={d(delay)} cx={cx} cy={cy} r={13} fill={C.teal} />
      <path
        className="ps-draw"
        style={d(delay + 180)}
        d={`M${cx - 5.5} ${cy + 0.5} l3.8 3.8 l7 -8`}
        pathLength={1}
        fill="none"
        stroke="white"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

function Card({ x = 20, y = 20, w, h, fill = "white" }: { x?: number; y?: number; w: number; h: number; fill?: string }) {
  return <rect x={x} y={y} width={w} height={h} rx={18} fill={fill} stroke={C.line} />;
}

/* ---------- Pilar 1: Tata kelola & pedoman ---------- */

const chapters = ["Bab I  Ketentuan umum", "Bab II  Kewenangan & delegasi", "Bab III  Metode pemilihan", "Bab IV  Kontrak & serah terima"];
const compliance = ["Proses berjalan terdiagnosis", "Selaras prinsip GCG", "Sesuai regulasi PBJ", "Kewenangan terdokumentasi"];

function GovernanceScene() {
  return (
    <>
      <Panel viewBox="0 0 460 400" label="Draf Peraturan Direksi tentang pedoman pengadaan yang tersusun bab demi bab">
        <Card w={420} h={360} />
        <text x={48} y={60} fontSize={13} fontWeight={600} fill={C.teal700}>
          Peraturan Direksi
        </text>
        <text x={48} y={86} fontSize={19} fontWeight={700} fill={C.navy}>
          Pedoman Pengadaan Barang/Jasa
        </text>
        <line x1={48} x2={412} y1={104} y2={104} stroke={C.line} />
        {chapters.map((title, i) => {
          const y = 132 + i * 60;
          return (
            <g key={title}>
              <text className="ps-fade" style={d(150 + i * 450)} x={48} y={y} fontSize={14} fontWeight={600} fill={C.navy}>
                {title}
              </text>
              <rect className="ps-growX" style={d(250 + i * 450)} x={48} y={y + 12} width={330} height={7} rx={3.5} fill={C.navy100} />
              <rect className="ps-growX" style={d(350 + i * 450)} x={48} y={y + 26} width={230} height={7} rx={3.5} fill={C.navy100} />
            </g>
          );
        })}
      </Panel>
      <Panel viewBox="0 0 400 400" label="Pemeriksaan kepatuhan pedoman: tercentang satu per satu, lalu disahkan">
        <text x={24} y={44} fontSize={16} fontWeight={600} fill={C.navy}>
          Pemeriksaan kepatuhan
        </text>
        {compliance.map((item, i) => {
          const y = 72 + i * 62;
          return (
            <g key={item}>
              <rect x={20} y={y} width={360} height={48} rx={12} fill="white" stroke={C.line} />
              <circle cx={52} cy={y + 24} r={13} fill="none" stroke={C.navy200} strokeDasharray="3 3" />
              <Check cx={52} cy={y + 24} delay={700 + i * 450} />
              <text x={80} y={y + 29} fontSize={14} fill={C.ink}>
                {item}
              </text>
            </g>
          );
        })}
        <g transform="translate(270 352) rotate(-7)">
          <g className="ps-stamp" style={d(2700)}>
            <rect x={-80} y={-22} width={160} height={44} rx={10} fill={C.teal50} stroke={C.teal} strokeWidth={2.5} />
            <text x={0} y={7} textAnchor="middle" fontSize={18} fontWeight={700} letterSpacing={1} fill={C.teal700}>
              Disahkan
            </text>
          </g>
        </g>
      </Panel>
    </>
  );
}

/* ---------- Pilar 2: Risiko, HPS & audit ---------- */

const priceRefs = [
  { label: "Survei", h: 180 },
  { label: "Kontrak", h: 206 },
  { label: "Katalog", h: 168 },
  { label: "Analisis", h: 194 },
];
const cells = [
  // [kolom, baris dari atas, tingkat]
  [0, 0, 1], [1, 0, 2], [2, 0, 2],
  [0, 1, 0], [1, 1, 1], [2, 1, 2],
  [0, 2, 0], [1, 2, 0], [2, 2, 1],
] as const;
const levelFill = [C.teal100, C.amber, C.red];
const CELL = 80;
const GAP = 6;
const GX = 74;
const GY = 66;
const cellCenter = (col: number, row: number) => ({ x: GX + col * (CELL + GAP) + CELL / 2, y: GY + row * (CELL + GAP) + CELL / 2 });
const risks = [
  { from: [2, 0], to: [0, 2], delay: 700 },
  { from: [2, 1], to: [1, 2], delay: 1100 },
  { from: [1, 0], to: [0, 1], delay: 1500 },
] as const;

function RiskScene() {
  return (
    <>
      <Panel viewBox="0 0 460 400" label="Grafik referensi harga yang membentuk HPS dalam rentang harga wajar">
        <Card w={420} h={360} />
        <text x={48} y={60} fontSize={16} fontWeight={600} fill={C.navy}>
          Penyusunan HPS / owner&apos;s estimate
        </text>
        <rect className="ps-fade" style={d(1300)} x={60} y={124} width={344} height={38} rx={6} fill={C.teal100} opacity={0.7} />
        <text className="ps-fade" style={d(1300)} x={64} y={114} fontSize={12} fontWeight={600} fill={C.teal700}>
          Rentang harga wajar
        </text>
        {priceRefs.map((b, i) => {
          const x = 80 + i * 86;
          return (
            <g key={b.label}>
              <rect className="ps-growY" style={d(200 + i * 220)} x={x} y={330 - b.h} width={52} height={b.h} rx={8} fill={C.navy200} />
              <text x={x + 26} y={354} textAnchor="middle" fontSize={12} fill={C.muted}>
                {b.label}
              </text>
            </g>
          );
        })}
        <line x1={60} x2={404} y1={330} y2={330} stroke={C.navy200} />
        <line className="ps-draw" style={d(1600)} x1={60} x2={404} y1={143} y2={143} pathLength={1} stroke={C.teal} strokeWidth={3} strokeLinecap="round" />
        <g className="ps-pop" style={d(2000)}>
          <rect x={352} y={128} width={56} height={30} rx={15} fill={C.teal} />
          <text x={380} y={148} textAnchor="middle" fontSize={13} fontWeight={700} fill="white">
            HPS
          </text>
        </g>
      </Panel>
      <Panel viewBox="0 0 400 400" label="Peta risiko proyek: risiko bergeser dari zona tinggi ke rendah, lalu siap diaudit">
        <text x={24} y={44} fontSize={16} fontWeight={600} fill={C.navy}>
          Peta risiko proyek
        </text>
        {cells.map(([col, row, level]) => (
          <rect
            key={`${col}-${row}`}
            x={GX + col * (CELL + GAP)}
            y={GY + row * (CELL + GAP)}
            width={CELL}
            height={CELL}
            rx={10}
            fill={levelFill[level]}
          />
        ))}
        <text x={0} y={0} fontSize={12} fill={C.muted} transform={`translate(52 ${GY + 1.5 * (CELL + GAP)}) rotate(-90)`} textAnchor="middle">
          Dampak
        </text>
        <text x={GX + 1.5 * (CELL + GAP) - GAP / 2} y={GY + 3 * (CELL + GAP) + 12} fontSize={12} fill={C.muted} textAnchor="middle">
          Kemungkinan
        </text>
        {risks.map((r) => {
          const a = cellCenter(r.from[0], r.from[1]);
          const b = cellCenter(r.to[0], r.to[1]);
          return (
            <circle
              key={r.delay}
              className="ps-move"
              style={d(r.delay, { "--fx": `${a.x - b.x}px`, "--fy": `${a.y - b.y}px` })}
              cx={b.x}
              cy={b.y}
              r={11}
              fill={C.navy}
              stroke="white"
              strokeWidth={3}
            />
          );
        })}
        <g className="ps-pop" style={d(2300)}>
          <rect x={110} y={354} width={180} height={36} rx={18} fill={C.navy} />
          <path d="M136 372 l4 4 l8 -9" fill="none" stroke={C.teal300} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
          <text x={158} y={377} fontSize={14} fontWeight={600} fill="white">
            Siap diaudit
          </text>
        </g>
      </Panel>
    </>
  );
}

/* ---------- Pilar 3: Idea Training Center ---------- */

const modules = ["Modul 1  Jenis kontrak", "Modul 2  Perubahan pekerjaan", "Modul 3  Klaim & denda", "Modul 4  Serah terima"];
const participants = [
  { i: "AR", c: C.navy },
  { i: "SW", c: C.teal },
  { i: "DP", c: C.navy800 },
  { i: "RH", c: C.teal700 },
  { i: "YT", c: C.navy },
  { i: "MF", c: C.teal },
];

function TrainingScene() {
  return (
    <>
      <Panel viewBox="0 0 460 400" label="Kelas pelatihan dengan modul yang diselesaikan berurutan dan peserta yang bergabung">
        <rect x={20} y={20} width={420} height={290} rx={18} fill={C.navy} />
        <text x={48} y={58} fontSize={13} fontWeight={600} fill={C.teal300}>
          Idea Training Center
        </text>
        <text x={48} y={84} fontSize={18} fontWeight={700} fill="white">
          Manajemen Kontrak Pengadaan
        </text>
        {modules.map((m, i) => {
          const y = 120 + i * 46;
          return (
            <g key={m}>
              <text x={48} y={y} fontSize={13} fill="#c3cee2">
                {m}
              </text>
              <rect x={48} y={y + 10} width={364} height={7} rx={3.5} fill="rgba(255,255,255,0.14)" />
              <rect className="ps-growX" style={d(700 + i * 420)} x={48} y={y + 10} width={364} height={7} rx={3.5} fill={C.teal300} />
            </g>
          );
        })}
        {participants.map((p, i) => (
          <g key={p.i} className="ps-pop" style={d(150 + i * 110)}>
            <circle cx={58 + i * 44} cy={350} r={19} fill={p.c} stroke="white" strokeWidth={3} />
            <text x={58 + i * 44} y={355} textAnchor="middle" fontSize={12} fontWeight={700} fill="white">
              {p.i}
            </text>
          </g>
        ))}
        <text className="ps-fade" style={d(900)} x={330} y={355} fontSize={13} fill={C.muted}>
          Peserta hadir
        </text>
      </Panel>
      <Panel viewBox="0 0 400 400" label="Kompetensi peserta meningkat dan sertifikat BNSP dan AAPM diterbitkan">
        <text x={24} y={44} fontSize={16} fontWeight={600} fill={C.navy}>
          Kompetensi peserta
        </text>
        <g transform="translate(122 152) rotate(-90)">
          <circle r={64} fill="none" stroke={C.navy100} strokeWidth={14} />
          <circle className="ps-ring" style={d(900)} r={64} fill="none" stroke={C.teal} strokeWidth={14} strokeLinecap="round" pathLength={100} />
        </g>
        <text x={122} y={148} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.navy}>
          Kompeten
        </text>
        <text x={122} y={168} textAnchor="middle" fontSize={12} fill={C.muted}>
          sesuai standar
        </text>
        {["Pre-test", "Post-test"].map((label, i) => (
          <g key={label}>
            <text x={232} y={118 + i * 52} fontSize={13} fill={C.muted}>
              {label}
            </text>
            <rect x={232} y={128 + i * 52} width={140} height={8} rx={4} fill={C.navy100} />
            <rect className="ps-growX" style={d(1200 + i * 500)} x={232} y={128 + i * 52} width={i ? 128 : 70} height={8} rx={4} fill={i ? C.teal : C.navy200} />
          </g>
        ))}
        <g className="ps-rise" style={d(2300)}>
          <rect x={20} y={258} width={360} height={112} rx={16} fill="white" stroke={C.line} />
          <circle cx={74} cy={314} r={26} fill={C.teal50} stroke={C.teal} strokeWidth={2} />
          <path d="M65 314 l6 6 l12 -13" fill="none" stroke={C.teal} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
          <text x={116} y={306} fontSize={16} fontWeight={700} fill={C.navy}>
            Sertifikat kompetensi
          </text>
          <text x={116} y={330} fontSize={13} fill={C.muted}>
            BNSP &amp; AAPM
          </text>
        </g>
      </Panel>
    </>
  );
}

export function PillarScene({ slug }: { slug: string }) {
  const scene =
    slug === "tata-kelola" ? <GovernanceScene /> : slug === "risiko-hps-audit" ? <RiskScene /> : <TrainingScene />;
  return <div className="grid items-start gap-4 md:grid-cols-[1.15fr_1fr]">{scene}</div>;
}
