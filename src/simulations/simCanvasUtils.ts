export interface Point {
  x: number;
  y: number;
}

export interface SimStage {
  canvas: HTMLCanvasElement;
  c: CanvasRenderingContext2D;
  W: number;
  H: number;
  ukur: () => boolean;
  tarik: (cfg: {
    kena: (p: Point) => number | null | false | undefined;
    geser: (p: Point, h: number) => void;
  }) => void;
}

export interface SimSliderHandle {
  wadah: HTMLElement;
  ambil: () => number;
  atur: (v: number) => void;
}

export interface SimChoiceHandle {
  wadah: HTMLElement;
  atur: (v: string | number) => void;
}

export interface SimUI {
  geser: (cfg: {
    label: string;
    min: number;
    max: number;
    step?: number;
    nilai: number;
    tampil?: (v: number) => string;
    ubah: (v: number) => void;
  }) => SimSliderHandle;
  pilih: (cfg: {
    label: string;
    opsi: Array<[string | number, string]>;
    nilai: string | number;
    ubah: (v: any) => void;
  }) => SimChoiceHandle;
  daftar: (cfg: {
    label: string;
    opsi: Array<[string, string]>;
    nilai: string;
    ubah: (v: string) => void;
  }) => { wadah: HTMLElement };
  saklar: (cfg: {
    label: string;
    nilai?: boolean;
    ubah: (v: boolean) => void;
  }) => HTMLButtonElement;
  tombol: (teks: string, klik: () => void, utama?: boolean) => HTMLButtonElement;
  tulis: (html: string) => void;
}

export interface SimInstance {
  gambar: (dt: number) => void;
  berhenti?: () => void;
}

export interface SimDefinition {
  id: string;
  bab: 1 | 2;
  tab: string;
  judul: string;
  lead: string;
  tinggi: (W: number) => number;
  coba: string[];
  kenapa: string;
  hukum: { nama: string; rumus: string; arti: string };
  sekitar: string;
  mulai: (st: SimStage, ui: SimUI) => SimInstance;
}

export const V_UDARA = 343;
export const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
export const rad = (d: number) => (d * Math.PI) / 180;
export const deg = (r: number) => (r * 180) / Math.PI;
export const fmt = (x: number, d = 0) =>
  x.toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });

const FONT = 'Nunito, system-ui, sans-serif';

export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs: Record<string, any> = {},
  ...kids: Array<Node | string>
): HTMLElementTagNameMap[K] {
  const n = document.createElement(tag);
  for (const k in attrs) {
    if (k === 'html') n.innerHTML = attrs[k];
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), attrs[k]);
    else n.setAttribute(k, String(attrs[k]));
  }
  n.append(...kids);
  return n;
}

export function garis(
  c: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  warna: string,
  lebar = 2,
  putus?: number[]
) {
  c.save();
  c.strokeStyle = warna;
  c.lineWidth = lebar;
  c.lineCap = 'round';
  if (putus) c.setLineDash(putus);
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.stroke();
  c.restore();
}

export function jalur(
  c: CanvasRenderingContext2D,
  titik: Point[],
  warna: string,
  lebar = 2
) {
  if (titik.length === 0) return;
  c.strokeStyle = warna;
  c.lineWidth = lebar;
  c.lineJoin = 'round';
  c.beginPath();
  titik.forEach((p, i) => (i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)));
  c.stroke();
}

export function bulat(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  warna: string | CanvasGradient
) {
  c.fillStyle = warna;
  c.beginPath();
  c.arc(x, y, Math.max(0, r), 0, 2 * Math.PI);
  c.fill();
}

export function kotak(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  warna: string
) {
  c.fillStyle = warna;
  c.beginPath();
  if (c.roundRect) c.roundRect(x, y, w, h, r);
  else c.rect(x, y, w, h);
  c.fill();
}

export function tulis(
  c: CanvasRenderingContext2D,
  s: string,
  x: number,
  y: number,
  o: {
    tebal?: number;
    ukuran?: number;
    warna?: string;
    rata?: CanvasTextAlign;
  } = {}
) {
  c.save();
  c.font = `${o.tebal || 700} ${o.ukuran || 13}px ${FONT}`;
  c.fillStyle = o.warna || '#dce6ff';
  c.textAlign = o.rata || 'center';
  c.textBaseline = 'middle';
  c.fillText(s, x, y);
  c.restore();
}

export function panah(
  c: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  warna: string,
  lebar = 2
) {
  garis(c, x1, y1, x2, y2, warna, lebar);
  const a = Math.atan2(y2 - y1, x2 - x1);
  c.fillStyle = warna;
  c.beginPath();
  c.moveTo(x2, y2);
  c.lineTo(x2 - 9 * Math.cos(a - 0.45), y2 - 9 * Math.sin(a - 0.45));
  c.lineTo(x2 - 9 * Math.cos(a + 0.45), y2 - 9 * Math.sin(a + 0.45));
  c.fill();
}

export function mata(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  s = 1,
  arah = -1
) {
  c.save();
  c.translate(x, y);
  c.scale(s * -arah, s);
  c.fillStyle = '#fff';
  c.beginPath();
  c.moveTo(-16, 0);
  c.quadraticCurveTo(0, -17, 16, 0);
  c.quadraticCurveTo(0, 17, -16, 0);
  c.fill();
  bulat(c, 4, 0, 7, '#2f6fb5');
  bulat(c, 5, 0, 3.5, '#06122b');
  bulat(c, 3, -2.5, 1.8, '#fff');
  c.restore();
}

export function anak(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  s = 1,
  baju = '#4fd8cc'
) {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  kotak(c, -10, -4, 20, 26, 8, baju);
  bulat(c, 0, -15, 12, '#f2c19a');
  c.fillStyle = '#2b1c14';
  c.beginPath();
  c.arc(0, -17, 12.5, Math.PI, 2 * Math.PI);
  c.fill();
  bulat(c, -4, -13, 1.7, '#2b1c14');
  bulat(c, 4, -13, 1.7, '#2b1c14');
  garis(c, -5, 22, -6, 34, '#8fa3d1', 5);
  garis(c, 5, 22, 6, 34, '#8fa3d1', 5);
  c.restore();
}

export function potong(o: Point, d: Point, a: Point, b: Point) {
  const ex = b.x - a.x;
  const ey = b.y - a.y;
  const den = d.x * ey - d.y * ex;
  if (Math.abs(den) < 1e-9) return null;
  const t = ((a.x - o.x) * ey - (a.y - o.y) * ex) / den;
  const u = ((a.x - o.x) * d.y - (a.y - o.y) * d.x) / den;
  if (t < 1e-6 || u < 0 || u > 1) return null;
  const L = Math.hypot(ex, ey);
  return { t, x: o.x + d.x * t, y: o.y + d.y * t, nx: -ey / L, ny: ex / L };
}

export const pantulkan = (d: Point, n: Point): Point => {
  const k = 2 * (d.x * n.x + d.y * n.y);
  return { x: d.x - k * n.x, y: d.y - k * n.y };
};

export function bias(d: Point, n: Point, n1: number, n2: number): Point | null {
  let nx = n.x;
  let ny = n.y;
  let cosI = -(d.x * nx + d.y * ny);
  if (cosI < 0) {
    nx = -nx;
    ny = -ny;
    cosI = -cosI;
  }
  const e = n1 / n2;
  const k = 1 - e * e * (1 - cosI * cosI);
  if (k < 0) return null;
  const f = e * cosI - Math.sqrt(k);
  return { x: e * d.x + f * nx, y: e * d.y + f * ny };
}

export function buatPanggung(
  canvas: HTMLCanvasElement,
  tinggi: (W: number) => number
): SimStage {
  const ctx = canvas.getContext('2d')!;
  const st: SimStage = {
    canvas,
    c: ctx,
    W: 0,
    H: 0,
    ukur: () => {
      const parentWidth = canvas.parentElement?.clientWidth || 640;
      const W = Math.max(280, parentWidth);
      const H = Math.round(tinggi(W));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (W === st.W && H === st.H) return false;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.height = H + 'px';
      st.c.setTransform(dpr, 0, 0, dpr, 0, 0);
      st.W = W;
      st.H = H;
      return true;
    },
    tarik: ({ kena, geser }) => {
      const pos = (e: { clientX: number; clientY: number }) => {
        const r = canvas.getBoundingClientRect();
        return { x: e.clientX - r.left, y: e.clientY - r.top };
      };
      const ada = (h: unknown): h is number =>
        h !== null && h !== undefined && h !== false;
      let aktif: number | null = null;
      canvas.addEventListener('pointerdown', (e) => {
        const p = pos(e);
        const h = kena(p);
        if (!ada(h)) return;
        aktif = h;
        canvas.setPointerCapture(e.pointerId);
        geser(p, h);
        e.preventDefault();
      });
      canvas.addEventListener('pointermove', (e) => {
        if (ada(aktif)) geser(pos(e), aktif);
        else canvas.style.cursor = ada(kena(pos(e))) ? 'grab' : 'default';
      });
      const lepas = () => {
        aktif = null;
      };
      canvas.addEventListener('pointerup', lepas);
      canvas.addEventListener('pointercancel', lepas);
      canvas.addEventListener(
        'touchstart',
        (e) => {
          if (e.touches[0] && ada(kena(pos(e.touches[0])))) {
            e.preventDefault();
          }
        },
        { passive: false }
      );
    },
  };
  return st;
}

let nomorId = 0;

export function buatUI(
  kontrol: HTMLElement,
  baca: HTMLElement,
  bab: 1 | 2
): SimUI {
  let terakhir = '';
  const accentBtn =
    bab === 1
      ? 'bg-sky-400 border-sky-500 text-sky-950'
      : 'bg-emerald-400 border-emerald-500 text-emerald-950';
  const accentSlider = bab === 1 ? 'accent-sky-600' : 'accent-emerald-600';

  return {
    geser({ label, min, max, step = 1, nilai, tampil = (v) => String(v), ubah }) {
      const id = 'sim_g_' + ++nomorId;
      const out = el('output', {
        class: 'ml-2 font-mono text-xs font-semibold text-slate-600 tabular-nums',
      });
      const input = el('input', {
        type: 'range',
        id,
        min,
        max,
        step,
        class: `w-full h-8 cursor-pointer ${accentSlider}`,
      }) as HTMLInputElement;
      input.value = String(nilai);
      const segar = () => {
        out.textContent = tampil(+input.value);
      };
      input.addEventListener('input', () => {
        segar();
        ubah(+input.value);
      });
      segar();
      const labelEl = el(
        'label',
        {
          for: id,
          class: 'text-sm font-bold text-[#152440] flex items-center flex-wrap',
        },
        label,
        out
      );
      const wadah = el(
        'div',
        { class: 'flex flex-col gap-1 min-w-[210px] flex-1 basis-[220px]' },
        labelEl,
        input
      );
      kontrol.append(wadah);
      return {
        wadah,
        ambil: () => +input.value,
        atur(v: number) {
          input.value = String(v);
          segar();
        },
      };
    },
    pilih({ label, opsi, nilai, ubah }) {
      const baris = el('div', {
        class: 'flex flex-wrap gap-1.5',
        role: 'group',
        'aria-label': label,
      });
      const tandai = (v: string | number) => {
        [...baris.children].forEach((node) => {
          const btn = node as HTMLButtonElement;
          const active = btn.dataset.v === String(v);
          btn.setAttribute('aria-pressed', String(active));
          btn.className = active
            ? `px-3 py-1.5 rounded-lg border-2 text-sm font-bold whitespace-nowrap transition cursor-pointer ${accentBtn}`
            : 'px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-sm font-bold whitespace-nowrap transition cursor-pointer';
        });
      };
      opsi.forEach(([v, teks]) => {
        const b = el('button', { type: 'button', 'data-v': v }, teks);
        b.addEventListener('click', () => {
          tandai(v);
          ubah(v);
        });
        baris.append(b);
      });
      tandai(nilai);
      const wadah = el(
        'div',
        { class: 'flex flex-col gap-1.5' },
        el('span', { class: 'text-sm font-bold text-[#152440]' }, label),
        baris
      );
      kontrol.append(wadah);
      return { wadah, atur: tandai };
    },
    daftar({ label, opsi, nilai, ubah }) {
      const id = 'sim_d_' + ++nomorId;
      const s = el('select', {
        id,
        class:
          'px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-bold text-[#152440]',
      }) as HTMLSelectElement;
      opsi.forEach(([v, teks]) => s.append(el('option', { value: v }, teks)));
      s.value = nilai;
      s.addEventListener('change', () => ubah(s.value));
      const wadah = el(
        'div',
        { class: 'flex flex-col gap-1' },
        el('label', { for: id, class: 'text-sm font-bold text-[#152440]' }, label),
        s
      );
      kontrol.append(wadah);
      return { wadah };
    },
    saklar({ label, nilai = false, ubah }) {
      const b = el('button', { type: 'button' }) as HTMLButtonElement;
      let on = nilai;
      const segar = () => {
        b.textContent = `${label}: ${on ? 'ada' : 'tidak ada'}`;
        b.setAttribute('aria-pressed', String(on));
        b.className = on
          ? `px-3.5 py-2 rounded-xl border-2 text-sm font-bold whitespace-nowrap transition cursor-pointer ${accentBtn}`
          : 'px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-sm font-bold whitespace-nowrap transition cursor-pointer';
      };
      b.addEventListener('click', () => {
        on = !on;
        segar();
        ubah(on);
      });
      segar();
      kontrol.append(b);
      return b;
    },
    tombol(teks, klik, utama) {
      const b = el(
        'button',
        {
          type: 'button',
          class: utama
            ? `px-4 py-2 rounded-xl border-2 text-sm font-extrabold whitespace-nowrap shadow-sm transition cursor-pointer ${accentBtn}`
            : 'px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-sm font-bold whitespace-nowrap transition cursor-pointer',
        },
        teks
      ) as HTMLButtonElement;
      b.addEventListener('click', klik);
      kontrol.append(b);
      return b;
    },
    tulis(html) {
      if (html !== terakhir) {
        terakhir = html;
        baca.innerHTML = html;
      }
    },
  };
}

export const tampilkan = (kendali: { wadah: HTMLElement }, ya: boolean) => {
  kendali.wadah.style.display = ya ? '' : 'none';
};
