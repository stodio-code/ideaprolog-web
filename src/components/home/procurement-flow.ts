/**
 * Engine animasi Hero Beranda (Canvas 2D).
 *
 * Visual: siklus pengadaan lima tahap. Sebuah denyut cahaya berjalan di sepanjang
 * jalur; setiap tahap yang dilalui berubah dari "belum diperiksa" menjadi tercentang,
 * dan tahap Audit ditutup dengan gelombang "tahan uji audit". Lapisan lantai
 * perspektif, berkas cahaya, dan partikel bergerak dengan paralaks penunjuk.
 *
 * Mekanisme (canvas 2D, satu requestAnimationFrame, siklus berwaktu, drift kamera,
 * paralaks mouse) diadaptasi dari kajian hero stodio.id; skenanya dibuat khusus
 * untuk PT Ideaprolog Indonesia.
 */

export type FlowStage = { title: string; detail: string };

export type FlowOptions = {
  stages: FlowStage[];
  reducedMotion: boolean;
  fontFamily: string;
};

type Pt = { x: number; y: number };

const CYCLE = 9600; // ms satu putaran
const RUN_END = 0.74; // denyut tiba di tahap terakhir
const HOLD_END = 0.9; // tahan kondisi "tahan uji audit"
const SAMPLES_PER_SEGMENT = 90;

const C = {
  teal: "75,180,173", // teal-400
  tealBright: "124,208,201", // teal-300
  ice: "225,231,241", // navy-100
  steel: "148,166,198", // navy-300
  cardFill: "rgba(15,35,66,0.78)",
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const smooth = (t: number) => t * t * (3 - 2 * t);

function catmullRom(points: Pt[], samples: number): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    for (let s = 0; s < samples; s++) {
      const t = s / samples;
      const t2 = t * t;
      const t3 = t2 * t;
      out.push({
        x: 0.5 * (2 * p1.x + (-p0.x + p2.x) * t + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3),
        y: 0.5 * (2 * p1.y + (-p0.y + p2.y) * t + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3),
      });
    }
  }
  out.push(points[points.length - 1]);
  return out;
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

type Particle = { x: number; y: number; r: number; speed: number; alpha: number; depth: number };

export function createProcurementFlow(canvas: HTMLCanvasElement, opts: FlowOptions) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const context = ctx;

  let w = 0;
  let h = 0;
  let dpr = 1;
  let vertical = false;
  let nodes: Pt[] = [];
  let curve: Pt[] = [];
  let particles: Particle[] = [];
  let raf = 0;
  let running = false;
  let startTime = 0;
  let pausedAt = 0;

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

  function layout() {
    const rect = canvas.getBoundingClientRect();
    w = Math.max(1, rect.width);
    h = Math.max(1, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);

    vertical = w < 640;
    const n = opts.stages.length;
    nodes = opts.stages.map((_, i) => {
      const t = n === 1 ? 0.5 : i / (n - 1);
      if (vertical) {
        return { x: w * 0.16 + Math.sin(t * Math.PI * 1.5) * w * 0.05, y: h * 0.1 + t * h * 0.74 };
      }
      return { x: w * 0.11 + t * w * 0.78, y: h * 0.47 + Math.sin(t * Math.PI * 2) * h * 0.1 };
    });
    curve = catmullRom(nodes, SAMPLES_PER_SEGMENT);

    const count = Math.round(Math.min(56, (w * h) / 9000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.6 + Math.random() * 1.4,
      speed: 4 + Math.random() * 10,
      alpha: 0.12 + Math.random() * 0.35,
      depth: 0.4 + Math.random() * 0.6,
    }));
  }

  function at(progress: number): Pt {
    const f = clamp01(progress) * (curve.length - 1);
    const i = Math.floor(f);
    const a = curve[i];
    const b = curve[Math.min(i + 1, curve.length - 1)];
    const k = f - i;
    return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
  }

  function drawFloor(time: number, ox: number, oy: number) {
    const horizon = h * (vertical ? 0.9 : 0.72) + oy * 0.3;
    const vx = w / 2 + ox * 0.3;
    context.save();
    context.lineWidth = 1;
    // Garis memusat ke titik hilang.
    const rays = vertical ? 12 : 22;
    for (let i = 0; i <= rays; i++) {
      const x = (i / rays) * w * 1.8 - w * 0.4;
      const g = context.createLinearGradient(0, horizon, 0, h);
      g.addColorStop(0, `rgba(${C.steel},0)`);
      g.addColorStop(1, `rgba(${C.steel},0.16)`);
      context.strokeStyle = g;
      context.beginPath();
      context.moveTo(vx + (x - vx) * 0.06, horizon);
      context.lineTo(x, h);
      context.stroke();
    }
    // Garis melintang yang bergerak pelan ke arah penonton.
    const lines = 9;
    const phase = opts.reducedMotion ? 0 : (time / 2600) % 1;
    for (let i = 0; i < lines; i++) {
      const t = (i + phase) / lines;
      const y = horizon + Math.pow(t, 2.2) * (h - horizon);
      context.strokeStyle = `rgba(${C.steel},${0.03 + t * 0.14})`;
      context.beginPath();
      context.moveTo(0, y);
      context.lineTo(w, y);
      context.stroke();
    }
    // Cahaya cakrawala.
    const glow = context.createRadialGradient(vx, horizon, 0, vx, horizon, w * 0.45);
    glow.addColorStop(0, `rgba(${C.teal},0.16)`);
    glow.addColorStop(1, `rgba(${C.teal},0)`);
    context.fillStyle = glow;
    context.fillRect(0, 0, w, h);
    context.restore();
  }

  function drawBeam(ox: number) {
    const cx = w / 2 + ox * 0.5;
    const g = context.createLinearGradient(0, 0, 0, h * 0.9);
    g.addColorStop(0, `rgba(${C.ice},0.10)`);
    g.addColorStop(1, `rgba(${C.ice},0)`);
    context.fillStyle = g;
    context.beginPath();
    context.moveTo(cx - w * 0.04, 0);
    context.lineTo(cx + w * 0.04, 0);
    context.lineTo(cx + w * 0.26, h * 0.9);
    context.lineTo(cx - w * 0.26, h * 0.9);
    context.closePath();
    context.fill();
  }

  function drawParticles(dt: number, ox: number, oy: number) {
    for (const p of particles) {
      if (!opts.reducedMotion) {
        p.y -= p.speed * p.depth * dt;
        if (p.y < -4) {
          p.y = h + 4;
          p.x = Math.random() * w;
        }
      }
      context.fillStyle = `rgba(${C.ice},${p.alpha})`;
      context.beginPath();
      context.arc(p.x + ox * p.depth, p.y + oy * p.depth, p.r, 0, Math.PI * 2);
      context.fill();
    }
  }

  function drawCheck(cx: number, cy: number, size: number, progress: number, color: string) {
    if (progress <= 0) return;
    const pts: Pt[] = [
      { x: cx - size * 0.45, y: cy + size * 0.02 },
      { x: cx - size * 0.12, y: cy + size * 0.32 },
      { x: cx + size * 0.48, y: cy - size * 0.3 },
    ];
    const l1 = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
    const l2 = Math.hypot(pts[2].x - pts[1].x, pts[2].y - pts[1].y);
    let remaining = (l1 + l2) * clamp01(progress);
    context.strokeStyle = color;
    context.lineWidth = 2;
    context.lineCap = "round";
    context.lineJoin = "round";
    context.beginPath();
    context.moveTo(pts[0].x, pts[0].y);
    const seg1 = Math.min(remaining, l1);
    context.lineTo(pts[0].x + ((pts[1].x - pts[0].x) * seg1) / l1, pts[0].y + ((pts[1].y - pts[0].y) * seg1) / l1);
    remaining -= seg1;
    if (remaining > 0) {
      context.lineTo(pts[1].x + ((pts[2].x - pts[1].x) * remaining) / l2, pts[1].y + ((pts[2].y - pts[1].y) * remaining) / l2);
    }
    context.stroke();
  }

  function drawStage(i: number, node: Pt, activation: number, fade: number) {
    const stage = opts.stages[i];
    const titleSize = vertical ? 15 : w < 1024 ? 13 : 14;
    const detailSize = vertical ? 12.5 : w < 1024 ? 11.5 : 12;
    context.font = `600 ${titleSize}px ${opts.fontFamily}`;
    const titleW = context.measureText(stage.title).width;
    context.font = `500 ${detailSize}px ${opts.fontFamily}`;
    const detailW = context.measureText(stage.detail).width;

    const padX = 14;
    const badge = 22;
    const cardW = Math.ceil(Math.max(titleW, detailW) + padX * 2 + badge + 10);
    const cardH = titleSize + detailSize + 30;
    const gap = vertical ? 22 : 30;
    const above = !vertical && i % 2 === 0;
    const cardX = vertical ? node.x + gap : node.x - cardW / 2;
    const cardY = vertical ? node.y - cardH / 2 : above ? node.y - gap - cardH : node.y + gap;
    const a = activation * fade;

    // Tangkai penghubung.
    context.strokeStyle = `rgba(${C.steel},${0.28 + a * 0.4})`;
    context.lineWidth = 1;
    context.setLineDash([2, 3]);
    context.beginPath();
    if (vertical) {
      context.moveTo(node.x + 6, node.y);
      context.lineTo(cardX, node.y);
    } else {
      context.moveTo(node.x, node.y + (above ? -6 : 6));
      context.lineTo(node.x, above ? cardY + cardH : cardY);
    }
    context.stroke();
    context.setLineDash([]);

    // Kartu.
    context.save();
    if (a > 0) {
      context.shadowColor = `rgba(${C.teal},${0.55 * a})`;
      context.shadowBlur = 24 * a;
    }
    roundRect(context, cardX, cardY, cardW, cardH, 14);
    context.fillStyle = C.cardFill;
    context.fill();
    context.restore();
    roundRect(context, cardX + 0.5, cardY + 0.5, cardW - 1, cardH - 1, 14);
    context.strokeStyle = a > 0 ? `rgba(${C.tealBright},${0.25 + a * 0.5})` : "rgba(255,255,255,0.12)";
    context.lineWidth = 1;
    context.stroke();

    // Lencana status: lingkaran putus-putus → centang.
    const bx = cardX + padX + badge / 2;
    const by = cardY + cardH / 2;
    context.beginPath();
    context.arc(bx, by, badge / 2, 0, Math.PI * 2);
    if (a > 0.02) {
      context.fillStyle = `rgba(${C.teal},${0.25 + a * 0.6})`;
      context.fill();
    } else {
      context.setLineDash([2.5, 2.5]);
      context.strokeStyle = `rgba(${C.steel},0.6)`;
      context.stroke();
      context.setLineDash([]);
    }
    drawCheck(bx, by, badge * 0.5, easeOut(clamp01(activation * 1.6)), `rgba(255,255,255,${0.95 * fade})`);

    // Teks.
    const tx = bx + badge / 2 + 10;
    context.textBaseline = "alphabetic";
    context.fillStyle = `rgba(255,255,255,${0.78 + a * 0.22})`;
    context.font = `600 ${titleSize}px ${opts.fontFamily}`;
    context.fillText(stage.title, tx, cardY + 13 + titleSize);
    context.fillStyle = a > 0 ? `rgba(${C.tealBright},${0.75 + a * 0.25})` : `rgba(${C.steel},0.9)`;
    context.font = `500 ${detailSize}px ${opts.fontFamily}`;
    context.fillText(stage.detail, tx, cardY + 17 + titleSize + detailSize);

    // Titik simpul.
    context.beginPath();
    context.arc(node.x, node.y, 5, 0, Math.PI * 2);
    context.fillStyle = a > 0 ? `rgba(${C.tealBright},1)` : `rgba(${C.steel},0.7)`;
    context.fill();
  }

  function render(now: number, dt: number) {
    const elapsed = now - startTime;
    const cycle = opts.reducedMotion ? 0.82 : (elapsed % CYCLE) / CYCLE;
    const run = clamp01(cycle / RUN_END);
    const travel = smooth(run);
    const fade = cycle > HOLD_END ? 1 - smooth((cycle - HOLD_END) / (1 - HOLD_END)) : 1;

    // Kamera: drift lembut + paralaks penunjuk.
    pointer.x += (pointer.tx - pointer.x) * 0.06;
    pointer.y += (pointer.ty - pointer.y) * 0.06;
    const drift = opts.reducedMotion ? 0 : Math.sin(elapsed / 4200) * 4;
    const ox = pointer.x * 14 + drift;
    const oy = pointer.y * 8;

    context.clearRect(0, 0, w, h);
    drawBeam(ox * 0.3);
    drawFloor(elapsed, ox, oy);
    drawParticles(dt, ox * 0.6, oy * 0.6);

    context.save();
    context.translate(ox, oy);

    // Jalur dasar.
    context.strokeStyle = `rgba(${C.steel},0.28)`;
    context.lineWidth = 1.5;
    context.setLineDash([4, 6]);
    context.beginPath();
    curve.forEach((p, i) => (i ? context.lineTo(p.x, p.y) : context.moveTo(p.x, p.y)));
    context.stroke();
    context.setLineDash([]);

    // Jalur yang sudah dilalui.
    const head = Math.floor(travel * (curve.length - 1));
    if (head > 0) {
      context.save();
      context.shadowColor = `rgba(${C.teal},${0.8 * fade})`;
      context.shadowBlur = 12;
      context.strokeStyle = `rgba(${C.tealBright},${0.85 * fade})`;
      context.lineWidth = 2;
      context.beginPath();
      for (let i = 0; i <= head; i++) {
        const p = curve[i];
        if (i) context.lineTo(p.x, p.y);
        else context.moveTo(p.x, p.y);
      }
      context.stroke();
      context.restore();
    }

    // Tahapan.
    const n = nodes.length;
    nodes.forEach((node, i) => {
      const reachAt = n === 1 ? 0 : i / (n - 1);
      let activation: number;
      if (i === 0) activation = clamp01(run * 8);
      else if (i === n - 1) activation = run >= 1 ? clamp01((cycle - RUN_END) * 12) : 0;
      else activation = travel < reachAt ? 0 : clamp01((travel - reachAt) * 6);
      drawStage(i, node, activation, fade);
    });

    // Denyut cahaya.
    if (run < 1 && !opts.reducedMotion) {
      const p = at(travel);
      const halo = context.createRadialGradient(p.x, p.y, 0, p.x, p.y, 30);
      halo.addColorStop(0, `rgba(${C.tealBright},0.55)`);
      halo.addColorStop(1, `rgba(${C.tealBright},0)`);
      context.fillStyle = halo;
      context.beginPath();
      context.arc(p.x, p.y, 30, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "rgba(255,255,255,0.95)";
      context.beginPath();
      context.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
      context.fill();
    }

    // Gelombang "tahan uji audit" dari tahap terakhir.
    if (cycle > RUN_END && cycle < 1) {
      const last = nodes[n - 1];
      const k = (cycle - RUN_END) / (1 - RUN_END);
      for (let r = 0; r < 2; r++) {
        const kk = clamp01(k * 1.4 - r * 0.25);
        if (kk <= 0) continue;
        context.strokeStyle = `rgba(${C.tealBright},${(1 - kk) * 0.5 * fade})`;
        context.lineWidth = 1.5;
        context.beginPath();
        context.arc(last.x, last.y, 8 + easeOut(kk) * 70, 0, Math.PI * 2);
        context.stroke();
      }
    }
    context.restore();
  }

  let last = 0;
  function frame(now: number) {
    if (!running) return;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    render(now, dt);
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (running) return;
    if (opts.reducedMotion) {
      render(performance.now(), 0);
      return;
    }
    running = true;
    const now = performance.now();
    if (!startTime) startTime = now;
    else if (pausedAt) startTime += now - pausedAt;
    pausedAt = 0;
    last = 0;
    raf = requestAnimationFrame(frame);
  }

  function stop() {
    if (!running) return;
    running = false;
    pausedAt = performance.now();
    cancelAnimationFrame(raf);
  }

  function resize() {
    layout();
    if (!running) render(performance.now(), 0);
  }

  function setPointer(nx: number, ny: number) {
    pointer.tx = nx;
    pointer.ty = ny;
  }

  layout();
  startTime = performance.now();
  render(startTime, 0);

  return { start, stop, resize, setPointer, destroy: stop };
}

export type ProcurementFlow = NonNullable<ReturnType<typeof createProcurementFlow>>;
