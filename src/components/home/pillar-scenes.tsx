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

/* ---------- Pilar 3: Idea Training Center (peningkatan kompetensi SDM) ---------- */

const RC = { x: 230, y: 222, r: 108 };
const axes = ["Perencanaan", "HPS", "Pemilihan", "Kontrak", "Hukum & BJR"];
const before = [0.46, 0.34, 0.5, 0.4, 0.3];
const after = [0.9, 0.84, 0.92, 0.86, 0.8];
const angle = (i: number) => (-90 + i * 72) * (Math.PI / 180);
const pt = (i: number, v: number) => ({ x: RC.x + Math.cos(angle(i)) * RC.r * v, y: RC.y + Math.sin(angle(i)) * RC.r * v });
const poly = (values: number[]) =>
  values
    .map((v, i) => pt(i, v))
    .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ");
const labelAnchor = (i: number) => (i === 0 ? "middle" : i < 3 ? "start" : "end");

const path = [
  { title: "Asesmen kebutuhan", text: "Pemetaan kesenjangan kompetensi" },
  { title: "In-house training", text: "Materi sesuai proses organisasi" },
  { title: "Uji kompetensi", text: "Pre-test, post-test, studi kasus" },
  { title: "Sertifikasi", text: "BNSP & AAPM" },
];
const team = [C.teal300, "#4bb4ad", C.teal, C.teal100, C.navy200];

function TrainingScene() {
  return (
    <>
      <Panel viewBox="0 0 460 400" label="Peta kompetensi tim pengadaan sebelum dan sesudah pelatihan, meningkat di lima bidang">
        <Card w={420} h={360} />
        <text x={48} y={58} fontSize={16} fontWeight={600} fill={C.navy}>
          Peta kompetensi tim pengadaan
        </text>
        {[1, 0.66, 0.33].map((v) => (
          <polygon key={v} points={poly(axes.map(() => v))} fill="none" stroke={C.line} />
        ))}
        {axes.map((label, i) => {
          const end = pt(i, 1);
          const l = pt(i, 1.2);
          return (
            <g key={label}>
              <line x1={RC.x} y1={RC.y} x2={end.x} y2={end.y} stroke={C.line} />
              <text x={l.x} y={l.y + 4} textAnchor={labelAnchor(i)} fontSize={12.5} fill={C.muted}>
                {label}
              </text>
            </g>
          );
        })}
        <polygon className="ps-fade" style={d(150)} points={poly(before)} fill={C.navy200} fillOpacity={0.45} stroke={C.navy200} strokeWidth={2} />
        <polygon
          className="ps-expand"
          style={{ ...d(700), transformOrigin: `${RC.x}px ${RC.y}px` }}
          points={poly(after)}
          fill={C.teal}
          fillOpacity={0.18}
          stroke={C.teal}
          strokeWidth={2.5}
          strokeLinejoin="round"
        />
        {after.map((v, i) => {
          const p = pt(i, v);
          return <circle key={i} className="ps-pop" style={d(1700 + i * 90)} cx={p.x} cy={p.y} r={5} fill={C.teal} stroke="white" strokeWidth={2} />;
        })}
        <g fontSize={12} fill={C.muted}>
          <rect x={48} y={358} width={14} height={8} rx={4} fill={C.navy200} />
          <text x={68} y={366}>
            Sebelum
          </text>
          <rect x={140} y={358} width={14} height={8} rx={4} fill={C.teal} />
          <text x={160} y={366}>
            Sesudah pelatihan
          </text>
        </g>
      </Panel>
      <Panel viewBox="0 0 400 400" label="Jalur pengembangan SDM: asesmen, in-house training, uji kompetensi, hingga sertifikasi">
        <text x={24} y={44} fontSize={16} fontWeight={600} fill={C.navy}>
          Jalur pengembangan SDM
        </text>
        {path.map((step, i) => {
          const y = 84 + i * 64;
          return (
            <g key={step.title}>
              {i < path.length - 1 && (
                <>
                  <line x1={44} x2={44} y1={y + 14} y2={y + 50} stroke={C.line} strokeWidth={2} />
                  <line className="ps-draw" style={d(700 + i * 450)} x1={44} x2={44} y1={y + 14} y2={y + 50} pathLength={1} stroke={C.teal} strokeWidth={2} />
                </>
              )}
              <circle cx={44} cy={y} r={13} fill="white" stroke={C.navy200} strokeDasharray="3 3" />
              <Check cx={44} cy={y} delay={400 + i * 450} />
              <text x={72} y={y - 2} fontSize={14.5} fontWeight={600} fill={C.navy}>
                {step.title}
              </text>
              <text x={72} y={y + 16} fontSize={12.5} fill={C.muted}>
                {step.text}
              </text>
            </g>
          );
        })}
        <g className="ps-rise" style={d(2400)}>
          <rect x={20} y={322} width={360} height={58} rx={16} fill={C.navy} />
          {team.map((c, i) => (
            <circle key={i} cx={52 + i * 22} cy={351} r={14} fill={c} stroke={C.navy} strokeWidth={3} />
          ))}
          <text x={168} y={349} fontSize={14} fontWeight={700} fill="white">
            Tim tersertifikasi
          </text>
          <text x={168} y={367} fontSize={12} fill={C.teal300}>
            Kompeten sesuai standar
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
