import {
  anak,
  bias,
  bulat,
  clamp,
  deg,
  el,
  fmt,
  garis,
  jalur,
  kotak,
  mata,
  panah,
  pantulkan,
  Point,
  potong,
  rad,
  SimDefinition,
  tampilkan,
  tulis,
} from './simCanvasUtils';

function gambarBentuk(
  c: CanvasRenderingContext2D,
  jenis: string,
  x: number,
  y: number,
  h: number
) {
  c.beginPath();
  if (jenis === 'bola') {
    c.arc(x, y, h / 2, 0, 7);
  } else if (jenis === 'bintang') {
    for (let n = 0; n < 10; n++) {
      const a = -Math.PI / 2 + (n * Math.PI) / 5;
      const r = (n % 2 ? 0.23 : 0.55) * h;
      c.lineTo(x + r * Math.cos(a), y + h * 0.05 + r * Math.sin(a));
    }
  } else {
    c.arc(x, y - h * 0.31, h * 0.19, 0, 7);
    c.moveTo(x, y - h * 0.16);
    c.lineTo(x + h * 0.27, y + h * 0.3);
    c.lineTo(x - h * 0.27, y + h * 0.3);
    c.closePath();
    c.rect(x - h * 0.15, y + h * 0.29, h * 0.1, h * 0.21);
    c.rect(x + h * 0.05, y + h * 0.29, h * 0.1, h * 0.21);
  }
  c.fill();
}

function deklinasi(N: number) {
  const g = (2 * Math.PI * (N - 1)) / 365;
  return (
    0.006918 -
    0.399912 * Math.cos(g) +
    0.070257 * Math.sin(g) -
    0.006758 * Math.cos(2 * g) +
    0.000907 * Math.sin(2 * g) -
    0.002697 * Math.cos(3 * g) +
    0.00148 * Math.sin(3 * g)
  );
}

function posisiMatahari(lintang: number, N: number, jam: number) {
  const f = rad(lintang);
  const d = deklinasi(N);
  const H = rad(15 * (jam - 12));
  return {
    timur: -Math.cos(d) * Math.sin(H),
    utara: Math.cos(f) * Math.sin(d) - Math.sin(f) * Math.cos(d) * Math.cos(H),
    atas: Math.sin(f) * Math.sin(d) + Math.cos(f) * Math.cos(d) * Math.cos(H),
  };
}

function hariTanpaBayangan(lintang: number): number[] {
  const hasil: number[] = [];
  const beda = (N: number) => deg(deklinasi(N)) - lintang;
  for (let N = 1; N <= 365; N++) {
    const a = beda(N);
    const b = beda((N % 365) + 1);
    if ((a <= 0 && b > 0) || (a >= 0 && b < 0)) {
      hasil.push(Math.abs(a) < Math.abs(b) ? N : (N % 365) + 1);
    }
  }
  return hasil;
}

const formatTanggal = (N: number) =>
  new Date(2026, 0, N).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
  });

const jamTeks = (j: number) => {
  const m = Math.round(j * 60);
  return `${String(Math.floor(m / 60)).padStart(2, '0')}.${String(m % 60).padStart(2, '0')}`;
};

const SPEKTRUM: Array<[number, string, string]> = [
  [0.7, '#ff3b30', 'Merah'],
  [0.62, '#ff9500', 'Jingga'],
  [0.58, '#ffdd0a', 'Kuning'],
  [0.53, '#34d158', 'Hijau'],
  [0.47, '#2a9dff', 'Biru'],
  [0.445, '#6a6cff', 'Nila'],
  [0.405, '#b455f0', 'Ungu'],
];

const MEDIA_CAUCHY: Record<string, [number, number]> = {
  kerona: [1.5046, 0.0042],
  flinta: [1.728, 0.01342],
  air: [1.3243, 0.00311],
};
const indeksBias = (m: string, l: number) =>
  MEDIA_CAUCHY[m][0] + MEDIA_CAUCHY[m][1] / (l * l);

const keLinear = (v: number) =>
  v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
const keLayar = (v: number) =>
  v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055;

export const SIMS_BAB7: SimDefinition[] = [
  // 1. Merambat lurus
  {
    id: 'lurus',
    bab: 7,
    tab: 'Merambat lurus',
    judul: 'Cahaya berjalan lurus',
    lead: 'Ada lilin, tiga karton berlubang, dan satu mata. Bisakah mata melihat lilin?',
    tinggi: (W) => clamp(W * 0.5, 300, 420),
    coba: [
      'Tarik karton ke atas atau ke bawah (atau pakai penggeser).',
      'Sejajarkan ketiga lubang sampai mata bisa melihat lilin.',
      'Geser satu lubang sedikit saja. Apa yang terjadi?',
    ],
    kenapa:
      '<p>Cahaya dari lilin menyebar ke banyak arah, tetapi <b>setiap berkas selalu berjalan lurus</b>. Cahaya tidak bisa berbelok sendiri untuk mencari lubang.</p><p>Mata baru melihat lilin kalau ada garis lurus dari api ke mata yang tidak terhalang.</p>',
    hukum: {
      nama: 'Hukum perambatan lurus cahaya',
      rumus: 'Di zat yang sama, cahaya merambat lurus',
      arti: 'Cahaya sangat cepat, sekitar 300.000 km setiap detik. Cahaya Matahari sampai ke Bumi dalam kira-kira 8 menit 20 detik.',
    },
    sekitar:
      'Sorot senter di ruang gelap, sinar matahari yang masuk lewat celah genting, dan lampu mercusuar terlihat sebagai garis lurus.',
    mulai(st, ui) {
      const lubang = [0, 17, 0];
      const R = 5;
      const g = lubang.map((v, i) =>
        ui.geser({
          label: `Lubang karton ${i + 1}`,
          min: -30,
          max: 30,
          nilai: v,
          tampil: (x) =>
            x === 0
              ? 'pas di tengah'
              : `${Math.abs(x)} cm ke ${x > 0 ? 'atas' : 'bawah'}`,
          ubah: (x) => {
            lubang[i] = x;
          },
        })
      );
      ui.tombol(
        'Luruskan semua',
        () =>
          lubang.forEach((_, i) => {
            lubang[i] = 0;
            g[i].atur(0);
          }),
        true
      );
      ui.tombol('Acak lubang', () =>
        lubang.forEach((_, i) => {
          lubang[i] = Math.round(Math.random() * 40 - 20);
          g[i].atur(lubang[i]);
        })
      );
      const geo = () => {
        const { W, H } = st;
        return {
          u: H / 100,
          y0: H * 0.56,
          xL: W * 0.08,
          xE: W * 0.9,
          xs: [W * 0.3, W * 0.5, W * 0.7],
        };
      };
      st.tarik({
        kena: (p) => {
          const i = geo().xs.findIndex((x) => Math.abs(p.x - x) < 26);
          return i < 0 ? null : i;
        },
        geser: (p, i) => {
          const { u, y0 } = geo();
          lubang[i] = clamp(Math.round((y0 - p.y) / u), -30, 30);
          g[i].atur(lubang[i]);
        },
      });
      let waktu = 0;
      return {
        gambar(dt) {
          waktu += dt;
          const { c, W, H } = st;
          const { u, y0, xL, xE, xs } = geo();
          c.clearRect(0, 0, W, H);
          let lo = -1e9;
          let hi = 1e9;
          let tahan = 0;
          xs.forEach((x, i) => {
            const dx = x - xL;
            lo = Math.max(lo, ((lubang[i] - R) * u) / dx);
            hi = Math.min(hi, ((lubang[i] + R) * u) / dx);
            if (lo > hi && !tahan) tahan = i + 1;
          });
          const p = (3 * u) / (xE - xL);
          const terlihat = lo <= hi && lo <= p && hi >= -p;
          for (let k = -90; k <= 90; k++) {
            const m = ((k / 90) * (38 * u)) / (xs[0] - xL);
            let akhir = xE;
            for (let i = 0; i < 3; i++) {
              const tinggiSinar = m * (xs[i] - xL);
              if (Math.abs(tinggiSinar - lubang[i] * u) > R * u) {
                akhir = xs[i];
                break;
              }
            }
            garis(
              c,
              xL,
              y0,
              akhir,
              y0 - m * (akhir - xL),
              akhir === xE ? 'rgba(255,224,120,.8)' : 'rgba(255,205,80,.17)',
              akhir === xE ? 1.6 : 1
            );
          }
          garis(c, xL, y0, xE, y0, 'rgba(255,255,255,.25)', 1, [4, 6]);
          kotak(c, xL - 8, y0 + 8, 16, H - y0 - 18, 3, '#e9e2d0');
          const api = 1 + 0.08 * Math.sin(waktu * 11);
          const cahaya = c.createRadialGradient(xL, y0, 2, xL, y0, 34);
          cahaya.addColorStop(0, 'rgba(255,220,110,.9)');
          cahaya.addColorStop(1, 'rgba(255,180,40,0)');
          bulat(c, xL, y0, 34, cahaya);
          c.fillStyle = '#ffd34d';
          c.beginPath();
          c.ellipse(xL, y0, 6, 11 * api, 0, 0, 7);
          c.fill();
          xs.forEach((x, i) => {
            const yh = y0 - lubang[i] * u;
            kotak(c, x - 6, 18, 12, Math.max(0, yh - R * u - 18), 3, '#b9854c');
            kotak(
              c,
              x - 6,
              yh + R * u,
              12,
              Math.max(0, H - 10 - yh - R * u),
              3,
              '#b9854c'
            );
            tulis(c, `${i + 1}`, x, 10);
            panah(c, x + 15, yh - 4, x + 15, yh - 22, '#8fa3d1', 1.5);
            panah(c, x + 15, yh + 4, x + 15, yh + 22, '#8fa3d1', 1.5);
          });
          mata(c, xE + 14, y0, 1, -1);
          const vx = W - 52;
          const vy = 48;
          bulat(c, vx, vy, 34, terlihat ? '#3a2d12' : '#02050e');
          c.strokeStyle = '#8fa3d1';
          c.lineWidth = 2;
          c.beginPath();
          c.arc(vx, vy, 34, 0, 7);
          c.stroke();
          if (terlihat) {
            c.fillStyle = '#ffd34d';
            c.beginPath();
            c.ellipse(vx, vy - 2, 7, 13 * api, 0, 0, 7);
            c.fill();
          }
          tulis(c, 'yang dilihat mata', vx, vy + 46, { ukuran: 11 });
          ui.tulis(
            terlihat
              ? '<span class="besar"><b>Lilin terlihat!</b></span><br>Ketiga lubang berada di satu garis lurus dengan api dan mata.'
              : `<span class="besar"><b>Lilin tidak terlihat.</b></span><br>Cahaya tertahan${
                  tahan ? ` di karton ${tahan}` : ' sebelum sampai ke mata'
                }.`
          );
        },
      };
    },
  },

  // 2. Bening, buram, gelap
  {
    id: 'tembus',
    bab: 7,
    tab: 'Bening, buram, gelap',
    judul: 'Tembus atau tidak?',
    lead: 'Arahkan senter ke berbagai bahan. Lihat dinding di belakangnya, lalu intip lewat bahan itu.',
    tinggi: (W) => (W < 560 ? 410 : 330),
    coba: [
      'Pilih satu bahan. Tebak dulu: bening, buram, atau gelap?',
      'Bandingkan terang dinding di belakang tiap bahan.',
      'Bahan mana yang cocok untuk jendela kamar mandi?',
    ],
    kenapa:
      '<p>Saat cahaya mengenai benda, cahaya bisa <b>diteruskan</b>, <b>dipantulkan</b>, atau <b>diserap</b>.</p><ul><li><b>Bening:</b> hampir semua cahaya lewat dengan rapi, jadi benda di baliknya jelas.</li><li><b>Buram:</b> hanya sebagian yang lewat dan arahnya diacak, jadi terlihat samar.</li><li><b>Gelap:</b> cahaya tidak lewat, jadi terbentuk bayangan pekat.</li></ul>',
    hukum: {
      nama: 'Kekekalan energi cahaya',
      rumus: 'cahaya datang = diteruskan + dipantulkan + diserap',
      arti: 'Energi cahaya tidak hilang begitu saja. Kaca bening pun memantulkan sedikit cahaya, karena itu kamu bisa melihat bayanganmu di kaca jendela.',
    },
    sekitar:
      'Kaca jendela dibuat bening agar ruangan terang. Kaca kamar mandi dibuat buram. Tirai dan tembok dibuat gelap agar cahaya dan pandangan terhalang.',
    mulai(st, ui) {
      const bahan: Record<string, [string, string, number, number, string]> = {
        kaca: ['Kaca jendela', 'bening', 0.9, 0, 'rgba(170,220,255,.35)'],
        mika: ['Plastik mika', 'bening', 0.88, 0, 'rgba(210,240,255,.3)'],
        roti: ['Kertas roti', 'buram', 0.6, 11, 'rgba(240,232,205,.92)'],
        es: ['Kaca es', 'buram', 0.75, 7, 'rgba(210,228,240,.8)'],
        kain: ['Kain tipis', 'buram', 0.4, 5, 'rgba(235,160,180,.85)'],
        karton: ['Karton tebal', 'gelap', 0, 0, '#a4743f'],
        kayu: ['Papan kayu', 'gelap', 0, 0, '#7a4a25'],
        foil: ['Aluminium foil', 'gelap', 0, 0, '#c3c9d1'],
      };
      let pilihan = 'kaca';
      ui.pilih({
        label: 'Pilih bahan',
        nilai: pilihan,
        opsi: Object.entries(bahan).map(([k, v]) => [k, v[0]]),
        ubah: (v) => {
          pilihan = v;
        },
      });
      const asli = el('canvas');
      asli.width = 220;
      asli.height = 160;
      const a = asli.getContext('2d')!;
      a.fillStyle = '#9fd4ff';
      a.fillRect(0, 0, 220, 160);
      bulat(a, 180, 34, 18, '#ffd23f');
      a.fillStyle = '#58a85a';
      a.fillRect(0, 118, 220, 42);
      a.fillStyle = '#fff3dd';
      a.fillRect(42, 70, 74, 56);
      a.fillStyle = '#d94f3d';
      a.beginPath();
      a.moveTo(32, 74);
      a.lineTo(79, 34);
      a.lineTo(126, 74);
      a.fill();
      a.fillStyle = '#7a4a25';
      a.fillRect(68, 94, 22, 32);
      a.fillStyle = '#2f6fb5';
      a.fillRect(48, 82, 15, 15);
      a.fillRect(95, 82, 15, 15);
      anak(a, 160, 108, 1.1, '#e8590c');

      return {
        gambar() {
          const { c, W, H } = st;
          const [nama, jenis, T, acak, warna] = bahan[pilihan];
          c.clearRect(0, 0, W, H);
          const sempit = W < 560;
          const aw = sempit ? W : W * 0.58;
          const y = sempit ? 105 : H * 0.5;
          const xS = 40;
          const xB = aw * 0.5;
          const xD = aw - 30;
          c.fillStyle = 'rgba(255,225,120,.34)';
          c.beginPath();
          c.moveTo(xS, y - 9);
          c.lineTo(xB, y - 38);
          c.lineTo(xB, y + 38);
          c.lineTo(xS, y + 9);
          c.fill();
          kotak(c, xD, y - 90, 18, 180, 4, '#46537a');
          const r = (38 * (xD - xS)) / (xB - xS);
          const rr = Math.min(r, 84);
          c.save();
          c.beginPath();
          c.rect(xB, y - 100, xD - xB + 18, 200);
          c.clip();
          c.fillStyle = `rgba(255,225,120,${0.34 * T})`;
          c.beginPath();
          c.moveTo(xB, y - 38);
          c.lineTo(xD, y - rr);
          c.lineTo(xD, y + rr);
          c.lineTo(xB, y + 38);
          c.fill();
          c.restore();
          kotak(c, xD, y - rr, 18, 2 * rr, 3, `rgba(255,232,140,${T})`);
          if (T === 0) kotak(c, xD, y - rr, 18, 2 * rr, 3, '#10182f');
          kotak(c, 8, y - 14, xS - 8, 28, 6, '#9aa8cc');
          kotak(c, xS - 6, y - 18, 10, 36, 3, '#ffd96a');
          kotak(c, xB - 6, y - 52, 12, 104, 3, warna);
          tulis(c, 'senter', 26, y + 32);
          tulis(c, nama, xB, y - 66);
          tulis(c, 'dinding', xD - 6, y + 104);
          tulis(c, `kira-kira ${fmt(T * 100)}% cahaya lewat`, xB, y + 70, {
            warna: '#ffd96a',
          });
          const iw = sempit
            ? Math.min(240, W - 40)
            : Math.min(260, W - aw - 40);
          const ih = (iw * 160) / 220;
          const ix = sempit ? (W - iw) / 2 : aw + (W - aw - iw) / 2;
          const iy = sempit ? H - ih - 14 : (H - ih) / 2 + 10;
          tulis(c, 'Diintip lewat bahan ini', ix + iw / 2, iy - 14);
          c.save();
          c.beginPath();
          c.rect(ix, iy, iw, ih);
          c.clip();
          if (T === 0) {
            c.fillStyle = warna;
            c.fillRect(ix, iy, iw, ih);
            c.fillStyle = 'rgba(0,0,0,.35)';
            c.fillRect(ix, iy, iw, ih);
          } else {
            c.fillStyle = '#9fd4ff';
            c.fillRect(ix, iy, iw, ih);
            const n = acak ? 22 : 1;
            for (let i = 0; i < n; i++) {
              const sudut = i * 2.4;
              const jarak = acak * Math.sqrt((i + 0.5) / n);
              c.globalAlpha = 1 / (i + 1);
              c.drawImage(
                asli,
                ix + jarak * Math.cos(sudut),
                iy + jarak * Math.sin(sudut),
                iw,
                ih
              );
            }
            c.globalAlpha = 1;
            c.fillStyle = `rgba(8,14,32,${(1 - T) * 0.6})`;
            c.fillRect(ix, iy, iw, ih);
            if (acak) {
              c.fillStyle = 'rgba(255,255,255,.16)';
              c.fillRect(ix, iy, iw, ih);
            }
          }
          c.restore();
          c.strokeStyle = '#8fa3d1';
          c.lineWidth = 4;
          c.strokeRect(ix, iy, iw, ih);
          const arti: Record<string, string> = {
            bening: 'Benda di baliknya terlihat jelas.',
            buram: 'Benda di baliknya terlihat samar.',
            gelap: 'Benda di baliknya tidak terlihat. Di dinding ada bayangan.',
          };
          ui.tulis(
            `<span class="besar">${nama}: benda <b>${jenis}</b></span><br>${arti[jenis]}`
          );
        },
      };
    },
  },

  // 3. Pemantulan
  {
    id: 'pantul',
    bab: 7,
    tab: 'Memantul',
    judul: 'Cahaya bisa memantul',
    lead: 'Tembakkan sinar ke permukaan. Ke mana sinarnya pergi?',
    tinggi: (W) => clamp(W * 0.55, 320, 430),
    coba: [
      'Tarik laser ke kiri atau ke kanan. Bandingkan sudut datang dan sudut pantul.',
      'Arahkan sinar pantul sampai mengenai bintang.',
      'Ganti cermin dengan kertas putih, lalu kain hitam. Apa bedanya?',
    ],
    kenapa:
      '<p>Cahaya memantul seperti bola yang dilempar miring ke lantai. Di cermin yang rata, <b>sudut pantul selalu sama besar dengan sudut datang</b>.</p><p>Kertas terlihat halus, padahal jika diperbesar permukaannya kasar. Setiap sinar tetap mengikuti aturan yang sama, tetapi karena permukaannya miring-miring, pantulannya menyebar ke segala arah. Itu sebabnya kamu bisa melihat kertas dari mana saja, tetapi tidak bisa bercermin di situ.</p>',
    hukum: {
      nama: 'Hukum pemantulan',
      rumus: 'sudut datang = sudut pantul',
      arti: 'Kedua sudut diukur dari garis normal, yaitu garis bayangan yang tegak lurus terhadap permukaan.',
    },
    sekitar:
      'Bercermin, melihat benda (cahaya memantul dari benda ke mata), dan pemantul cahaya pada sepeda.',
    mulai(st, ui) {
      let jenis = 'cermin';
      let i = 40;
      let bintang = 55;
      ui.pilih({
        label: 'Permukaan',
        nilai: jenis,
        opsi: [
          ['cermin', 'Cermin'],
          ['kertas', 'Kertas putih'],
          ['kain', 'Kain hitam'],
        ],
        ubah: (v) => {
          jenis = v;
          tampilkan({ wadah: tb }, v === 'cermin');
        },
      });
      const g = ui.geser({
        label: 'Sudut datang',
        min: 0,
        max: 75,
        nilai: i,
        tampil: (v) => v + '°',
        ubah: (v) => {
          i = v;
        },
      });
      const tb = ui.tombol('Pindahkan bintang', () => {
        let b: number;
        do {
          b = 10 + Math.round(Math.random() * 60);
        } while (Math.abs(b - bintang) < 12);
        bintang = b;
      });
      const geo = () => {
        const { W, H } = st;
        return { cx: W / 2, y: H - 62, R: Math.min(W * 0.44, H - 100) };
      };
      st.tarik({
        kena: (p) => {
          if (jenis !== 'cermin') return null;
          const { cx, y, R } = geo();
          return Math.hypot(
            p.x - (cx - R * Math.sin(rad(i))),
            p.y - (y - R * Math.cos(rad(i)))
          ) < 44
            ? 1
            : null;
        },
        geser: (p) => {
          const { cx, y } = geo();
          i = clamp(Math.round(deg(Math.atan2(cx - p.x, y - p.y))), 0, 75);
          g.atur(i);
        },
      });
      const kasar = Array.from(
        { length: 41 },
        (_, k) => ((Math.sin(k * 12.9898) * 43758.5453) % 1) * 9
      );
      return {
        gambar() {
          const { c, W, H } = st;
          const { cx, y, R } = geo();
          c.clearRect(0, 0, W, H);
          const s = Math.sin(rad(i));
          const k = Math.cos(rad(i));
          const sx = cx - R * s;
          const sy = y - R * k;
          if (jenis === 'cermin') {
            kotak(c, W * 0.08, y, W * 0.84, 9, 2, '#bfe3ff');
            for (let x = W * 0.08; x < W * 0.92; x += 14) {
              garis(c, x, y + 20, x + 9, y + 10, '#54648c', 2);
            }
            garis(c, cx, y, cx, y - R - 20, '#aab8dd', 1.5, [6, 6]);
            tulis(c, 'garis normal', cx, y - R - 32);
            garis(c, sx, sy, cx, y, '#ff5a5a', 4);
            panah(c, sx, sy, (sx + cx) / 2, (sy + y) / 2, '#ff5a5a', 4);
            garis(c, cx, y, cx + R * s, y - R * k, '#ff5a5a', 4);
            panah(c, cx, y, cx + R * s * 0.55, y - R * k * 0.55, '#ff5a5a', 4);
            c.save();
            c.translate(sx, sy);
            c.rotate(Math.atan2(y - sy, cx - sx));
            kotak(c, -30, -9, 34, 18, 5, '#9aa8cc');
            kotak(c, 0, -5, 6, 10, 2, '#ff5a5a');
            c.restore();
            tulis(c, 'laser', sx, sy - 26, { ukuran: 12 });
            const r = Math.min(62, R * 0.35);
            const atas = -Math.PI / 2;
            c.lineWidth = 3;
            c.strokeStyle = '#ffd96a';
            c.beginPath();
            c.arc(cx, y, r, atas - rad(i), atas);
            c.stroke();
            c.strokeStyle = '#6fe3a1';
            c.beginPath();
            c.arc(cx, y, r, atas, atas + rad(i));
            c.stroke();
            tulis(c, `datang ${i}°`, cx - r - 6, y - 22, {
              warna: '#ffd96a',
              rata: 'right',
            });
            tulis(c, `pantul ${i}°`, cx + r + 6, y - 22, {
              warna: '#6fe3a1',
              rata: 'left',
            });
            const bx = cx + R * 0.8 * Math.sin(rad(bintang));
            const by = y - R * 0.8 * Math.cos(rad(bintang));
            const kena = Math.abs(i - bintang) <= 2;
            c.fillStyle = kena ? '#ffe14d' : '#7a86a8';
            c.beginPath();
            for (let n = 0; n < 10; n++) {
              const a = -Math.PI / 2 + (n * Math.PI) / 5;
              const rr = n % 2 ? 7 : 17;
              c.lineTo(bx + rr * Math.cos(a), by + rr * Math.sin(a));
            }
            c.fill();
            ui.tulis(
              `Sudut datang <b>${i}°</b>, sudut pantul <b>${i}°</b>.<br>${
                kena
                  ? '<b>Kena bintang!</b> Coba pindahkan bintangnya.'
                  : 'Atur sudut datang sampai sinar pantul mengenai bintang.'
              }`
            );
          } else {
            const x0 = W * 0.06;
            const dx = (W * 0.88) / 40;
            const titik = kasar.map((h, n) => ({ x: x0 + n * dx, y: y + h }));
            c.fillStyle = jenis === 'kertas' ? '#e9edf5' : '#1d1d27';
            c.beginPath();
            titik.forEach((p) => c.lineTo(p.x, p.y));
            c.lineTo(titik[40].x, y + 34);
            c.lineTo(x0, y + 34);
            c.fill();
            jalur(c, titik, jenis === 'kertas' ? '#fff' : '#555568', 2);
            const d = { x: s, y: k };
            const lebar = Math.min(W * 0.4, 280);
            for (let n = 0; n < 9; n++) {
              const tx = cx - lebar / 2 + (n * lebar) / 8;
              const awal = { x: tx - d.x * R * 0.8, y: y - d.y * R * 0.8 };
              let dekat: { t: number; nx: number; ny: number } | null = null;
              for (let m = 0; m < 40; m++) {
                const p = titik[m];
                const q = titik[m + 1];
                const ex = q.x - p.x;
                const ey = q.y - p.y;
                const den = d.x * ey - d.y * ex;
                if (Math.abs(den) < 1e-9) continue;
                const t = ((p.x - awal.x) * ey - (p.y - awal.y) * ex) / den;
                const u = ((p.x - awal.x) * d.y - (p.y - awal.y) * d.x) / den;
                if (t > 0 && u >= 0 && u <= 1 && (!dekat || t < dekat.t)) {
                  const L = Math.hypot(ex, ey);
                  dekat = { t, nx: ey / L, ny: -ex / L };
                }
              }
              if (!dekat) continue;
              const h = {
                x: awal.x + d.x * dekat.t,
                y: awal.y + d.y * dekat.t,
              };
              const dot = d.x * dekat.nx + d.y * dekat.ny;
              const rx = d.x - 2 * dot * dekat.nx;
              let ry = d.y - 2 * dot * dekat.ny;
              if (ry > -0.08) ry = -0.08;
              garis(c, awal.x, awal.y, h.x, h.y, 'rgba(255,90,90,.75)', 2);
              garis(
                c,
                h.x,
                h.y,
                h.x + rx * R * 0.6,
                h.y + ry * R * 0.6,
                jenis === 'kertas'
                  ? 'rgba(111,227,161,.85)'
                  : 'rgba(111,227,161,.13)',
                2
              );
            }
            tulis(c, 'permukaan diperbesar', cx, H - 14);
            ui.tulis(
              jenis === 'kertas'
                ? '<b>Pantulan baur:</b> sinar menyebar ke banyak arah. Kertas terlihat dari mana saja.'
                : '<b>Diserap:</b> kain hitam menyerap hampir semua cahaya, hanya sedikit yang dipantulkan. Karena itu ia terlihat gelap.'
            );
          }
        },
      };
    },
  },

  // 4. Periskop & Cermin tikungan
  {
    id: 'cermin',
    bab: 7,
    tab: 'Periskop dan spion',
    judul: 'Cermin membantu melihat yang tersembunyi',
    lead: 'Pasang cermin periskop dengan benar, lalu bandingkan cermin datar dengan cermin cembung di tikungan.',
    tinggi: (W) => clamp(W * 0.65, 380, 440),
    coba: [
      'Periskop: putar kedua cermin sampai sinar dari kapal sampai ke mata.',
      'Tikungan: ubah cermin dari datar menjadi cembung.',
      'Hitung berapa kendaraan yang bisa dilihat pengemudi.',
    ],
    kenapa:
      '<p>Di <b>periskop</b>, cahaya dipantulkan dua kali. Cermin atas membelokkan cahaya ke bawah, cermin bawah membelokkannya ke mata. Keduanya harus miring 45° dan sejajar.</p><p><b>Cermin cembung</b> melengkung ke luar. Setiap bagiannya menghadap arah yang sedikit berbeda, sehingga daerah yang terlihat lebih luas. Akibatnya, benda di cermin tampak lebih kecil.</p>',
    hukum: {
      nama: 'Hukum pemantulan',
      rumus: 'sudut datang = sudut pantul',
      arti: 'Aturan ini berlaku di setiap titik cermin, baik cermin datar maupun cermin lengkung.',
    },
    sekitar: 'Periskop kapal selam, cermin cembung di tikungan, dan kaca spion.',
    mulai(st, ui) {
      let mode = 'periskop';
      let a1 = 20;
      let a2 = 65;
      let lengkung = 0;
      ui.pilih({
        label: 'Pilih alat',
        nilai: mode,
        opsi: [
          ['periskop', 'Periskop'],
          ['tikungan', 'Cermin tikungan'],
        ],
        ubah: (v) => {
          mode = v;
          atur();
        },
      });
      const g1 = ui.geser({
        label: 'Kemiringan cermin atas',
        min: 0,
        max: 90,
        nilai: a1,
        tampil: (v) => v + '°',
        ubah: (v) => {
          a1 = v;
        },
      });
      const g2 = ui.geser({
        label: 'Kemiringan cermin bawah',
        min: 0,
        max: 90,
        nilai: a2,
        tampil: (v) => v + '°',
        ubah: (v) => {
          a2 = v;
        },
      });
      const gl = ui.geser({
        label: 'Bentuk cermin',
        min: 0,
        max: 100,
        nilai: 0,
        tampil: (v) =>
          v === 0 ? 'datar' : v < 50 ? 'agak cembung' : 'sangat cembung',
        ubah: (v) => {
          lengkung = v;
        },
      });
      const atur = () => {
        tampilkan(g1, mode === 'periskop');
        tampilkan(g2, mode === 'periskop');
        tampilkan(gl, mode === 'tikungan');
      };
      atur();

      function periskop() {
        const { c, W, H } = st;
        const tw = clamp(W * 0.2, 72, 100);
        const cx = W * 0.55;
        const kiri = cx - tw / 2;
        const kanan = cx + tw / 2;
        const atas = 26;
        const bawah = H - 26;
        const y1 = atas + tw / 2;
        const y2 = bawah - tw / 2;
        const P = (x: number, y: number): Point => ({ x, y });
        const dinding: Array<[Point, Point]> = [
          [P(kiri, atas), P(kanan, atas)],
          [P(kanan, atas), P(kanan, bawah - tw)],
          [P(kiri, atas + tw), P(kiri, bawah)],
          [P(kiri, bawah), P(kanan, bawah)],
        ];
        const cerminR: Array<[Point, Point]> = [
          [y1, a1],
          [y2, a2],
        ].map(([y, a]) => {
          const h = tw * 0.66;
          const vx = Math.cos(rad(a)) * h;
          const vy = Math.sin(rad(a)) * h;
          return [P(cx - vx, y - vy), P(cx + vx, y + vy)];
        });
        const permukaan = atas + tw + 34;
        c.fillStyle = 'rgba(40,120,200,.28)';
        c.fillRect(0, permukaan, W, H - permukaan);
        tulis(c, 'permukaan air', 56, permukaan + 14, { ukuran: 12 });
        c.fillStyle = '#16213f';
        c.fillRect(kiri, atas, tw, bawah - atas);
        dinding.forEach(([a, b]) => garis(c, a.x, a.y, b.x, b.y, '#93a3c9', 6));
        cerminR.forEach(([a, b]) => garis(c, a.x, a.y, b.x, b.y, '#bfe3ff', 5));
        const kx = Math.max(52, kiri - 150);
        c.fillStyle = '#e8590c';
        c.beginPath();
        c.moveTo(kx - 30, y1 + 8);
        c.lineTo(kx + 30, y1 + 8);
        c.lineTo(kx + 20, y1 + 24);
        c.lineTo(kx - 20, y1 + 24);
        c.fill();
        c.fillStyle = '#fff';
        c.beginPath();
        c.moveTo(kx, y1 - 26);
        c.lineTo(kx, y1 + 4);
        c.lineTo(kx + 24, y1 + 4);
        c.fill();
        const ex = Math.min(W - 30, kanan + 70);
        let sampai = 0;
        for (let n = -2; n <= 2; n++) {
          let o = P(kx + 34, y1 + n * tw * 0.11);
          let d = P(1, 0);
          const titik = [o];
          let tiba = false;
          for (let pantulan = 0; pantulan < 8; pantulan++) {
            type Hit = {
              t: number;
              x: number;
              y: number;
              nx: number;
              ny: number;
              kaca: boolean;
            };
            let dekat: Hit | null = null;
            for (const [a, b] of cerminR) {
              const h = potong(o, d, a, b);
              if (h && (!dekat || h.t < dekat.t)) dekat = { ...h, kaca: true };
            }
            for (const [a, b] of dinding) {
              const h = potong(o, d, a, b);
              if (h && (!dekat || h.t < dekat.t)) dekat = { ...h, kaca: false };
            }
            const mt = potong(
              o,
              d,
              P(ex, y2 - tw * 0.4),
              P(ex, y2 + tw * 0.4)
            );
            if (mt && d.x > 0.98 && (!dekat || mt.t < dekat.t)) {
              titik.push(P(ex, mt.y));
              tiba = true;
              break;
            }
            if (!dekat) {
              titik.push(P(o.x + d.x * 900, o.y + d.y * 900));
              break;
            }
            o = P(dekat.x, dekat.y);
            titik.push(o);
            if (!dekat.kaca) break;
            d = pantulkan(d, { x: dekat.nx, y: dekat.ny });
          }
          if (tiba) sampai++;
          jalur(c, titik, tiba ? '#ffe14d' : 'rgba(255,120,90,.8)', 2);
        }
        mata(c, ex + 12, y2, 1, -1);
        tulis(c, 'mata', ex + 12, y2 + 24);
        tulis(c, 'kapal', kx, y1 + 38);
        const ok = sampai === 5;
        ui.tulis(
          ok
            ? '<span class="besar"><b>Kapal terlihat!</b></span><br>Cahaya memantul dua kali dan sampai ke mata. Gambar kapal tetap tegak.'
            : sampai
            ? `<span class="besar"><b>Hampir!</b></span><br>Baru ${sampai} dari 5 sinar yang sampai ke mata.`
            : '<span class="besar"><b>Belum terlihat.</b></span><br>Putar cermin sampai sinar dari kapal masuk ke mata.'
        );
      }

      function tikungan() {
        const { c, W, H } = st;
        const E = { x: W * 0.2, y: H - 40 };
        const M = { x: W * 0.48, y: H * 0.2 };
        const unit = (x: number, y: number) => {
          const L = Math.hypot(x, y);
          return { x: x / L, y: y / L };
        };
        const masuk = unit(E.x - M.x, E.y - M.y);
        const keluar = unit(1, 0.55);
        const n = unit(masuk.x + keluar.x, masuk.y + keluar.y);
        const t = { x: -n.y, y: n.x };
        const a = 30;
        const titikCermin = (s: number) => {
          if (lengkung === 0)
            return { p: { x: M.x + t.x * a * s, y: M.y + t.y * a * s }, n };
          const R = (a * 2 * 100) / lengkung;
          const phi = s * Math.asin(Math.min(1, a / R));
          const nn = {
            x: n.x * Math.cos(phi) + t.x * Math.sin(phi),
            y: n.y * Math.cos(phi) + t.y * Math.sin(phi),
          };
          return {
            p: { x: M.x - n.x * R + nn.x * R, y: M.y - n.y * R + nn.y * R },
            n: nn,
          };
        };
        const sinar = (s: number) => {
          const q = titikCermin(s);
          const d = unit(q.p.x - E.x, q.p.y - E.y);
          return { p: q.p, r: pantulkan(d, q.n) };
        };
        kotak(c, W * 0.33, H * 0.46, W * 0.2, H * 0.54, 4, '#4a5578');
        tulis(c, 'gedung', W * 0.43, H * 0.75);
        const s0 = sinar(-1);
        const s1 = sinar(1);
        const J = 1200;
        c.fillStyle = 'rgba(111,227,161,.16)';
        c.beginPath();
        c.moveTo(s0.p.x, s0.p.y);
        let lebar = 0;
        let sebelum: number | null = null;
        for (let k = 0; k <= 40; k++) {
          const s = sinar(k / 20 - 1);
          const sudut = Math.atan2(s.r.y, s.r.x);
          if (sebelum !== null)
            lebar += Math.atan2(
              Math.sin(sudut - sebelum),
              Math.cos(sudut - sebelum)
            );
          sebelum = sudut;
          c.lineTo(s.p.x + s.r.x * J, s.p.y + s.r.y * J);
        }
        c.lineTo(s1.p.x, s1.p.y);
        c.fill();
        lebar = Math.abs(deg(lebar));
        for (let k = 0; k <= 6; k++) {
          const s = sinar(k / 3 - 1);
          garis(c, E.x, E.y, s.p.x, s.p.y, 'rgba(255,225,77,.45)', 1.2);
          garis(
            c,
            s.p.x,
            s.p.y,
            s.p.x + s.r.x * J,
            s.p.y + s.r.y * J,
            'rgba(111,227,161,.7)',
            1.2
          );
        }
        const lengkungan: Point[] = [];
        for (let k = 0; k <= 20; k++) lengkungan.push(titikCermin(k / 10 - 1).p);
        jalur(c, lengkungan, '#bfe3ff', 6);
        const kendaraan: Array<[number, number, string]> = [
          [0.84, 0.46, 'motor'],
          [0.88, 0.74, 'mobil'],
          [0.66, 0.74, 'sepeda'],
          [0.92, 0.2, 'truk'],
        ];
        let terlihat = 0;
        kendaraan.forEach(([fx, fy, nama]) => {
          const q = { x: W * fx, y: H * fy };
          let lihat = false;
          for (let k = 0; k <= 400 && !lihat; k++) {
            const s = sinar(k / 200 - 1);
            const vx = q.x - s.p.x;
            const vy = q.y - s.p.y;
            if (
              vx * s.r.x + vy * s.r.y > 0 &&
              Math.abs(vx * s.r.y - vy * s.r.x) < 13
            ) {
              lihat = true;
            }
          }
          if (lihat) terlihat++;
          kotak(
            c,
            q.x - 16,
            q.y - 11,
            32,
            22,
            6,
            lihat ? '#ffb02e' : '#5b678c'
          );
          bulat(c, q.x - 9, q.y + 12, 5, '#dce6ff');
          bulat(c, q.x + 9, q.y + 12, 5, '#dce6ff');
          tulis(c, nama, q.x, q.y - 22, {
            warna: lihat ? '#ffd96a' : '#8796bd',
          });
        });
        anak(c, E.x, E.y - 8, 0.95, '#4f8dff');
        tulis(c, 'pengemudi', E.x, H - 7, { ukuran: 12 });
        tulis(c, 'cermin', M.x, M.y - 44);
        ui.tulis(
          `Lebar daerah pandang: <b>${fmt(
            lebar
          )}°</b><br>Kendaraan yang terlihat di cermin: <b>${terlihat} dari 4</b>.`
        );
      }

      return {
        gambar() {
          st.c.clearRect(0, 0, st.W, st.H);
          if (mode === 'periskop') periskop();
          else tikungan();
        },
      };
    },
  },

  // 5. Bayangan senter
  {
    id: 'bayangan',
    bab: 7,
    tab: 'Bayangan',
    judul: 'Misteri bayangan',
    lead: 'Atur jarak, tinggi, dan terang senter. Mana yang mengubah ukuran bayangan?',
    tinggi: (W) => (W < 560 ? 480 : 340),
    coba: [
      'Dekatkan benda ke senter. Bayangannya membesar atau mengecil?',
      'Naikkan senter. Bayangan pindah ke mana?',
      'Buat bayangan tingginya tepat 60 cm.',
      'Terangkan senter. Apakah ukuran bayangan berubah?',
    ],
    kenapa:
      '<p>Bayangan muncul karena benda gelap <b>menghalangi cahaya</b> yang berjalan lurus.</p><p>Makin dekat benda ke senter, makin banyak sinar yang terhalang, sehingga bayangan makin besar. Kalau senter dinaikkan, bayangan turun. Kalau senter diturunkan, bayangan naik.</p><p>Senter yang lebih terang hanya membuat dinding lebih terang. <b>Ukuran bayangan tidak berubah.</b></p>',
    hukum: {
      nama: 'Segitiga sebangun (akibat cahaya merambat lurus)',
      rumus:
        'tinggi bayangan = tinggi benda × jarak senter ke dinding ÷ jarak senter ke benda',
      arti: 'Contoh: benda 30 cm, dinding 200 cm dari senter, benda 100 cm dari senter. Bayangannya 30 × 200 ÷ 100 = 60 cm.',
    },
    sekitar:
      'Wayang kulit: dalang mendekatkan wayang ke lampu agar bayangannya di layar membesar.',
    mulai(st, ui) {
      let d = 80;
      let yl = 90;
      let terang = 80;
      let jenis = 'boneka';
      const D = 200;
      const h = 30;
      const yb = 90;
      ui.pilih({
        label: 'Benda',
        nilai: jenis,
        opsi: [
          ['boneka', 'Boneka'],
          ['bola', 'Bola'],
          ['bintang', 'Bintang'],
        ],
        ubah: (v) => {
          jenis = v;
        },
      });
      const gd = ui.geser({
        label: 'Jarak senter ke benda',
        min: 40,
        max: 180,
        nilai: d,
        tampil: (v) => v + ' cm',
        ubah: (v) => {
          d = v;
        },
      });
      ui.geser({
        label: 'Tinggi senter',
        min: 70,
        max: 110,
        nilai: yl,
        tampil: (v) => v + ' cm',
        ubah: (v) => {
          yl = v;
        },
      });
      ui.geser({
        label: 'Terang senter',
        min: 30,
        max: 100,
        nilai: terang,
        tampil: (v) => v + '%',
        ubah: (v) => {
          terang = v;
        },
      });
      const geo = () => {
        const { W, H } = st;
        const sempit = W < 560;
        const sw = sempit ? W : W * 0.66;
        const sh = sempit ? 260 : H;
        return {
          sempit,
          sw,
          sh,
          x0: 24,
          kx: (sw - 52) / D,
          lantai: sh - 22,
          ky: (sh - 40) / 220,
        };
      };
      st.tarik({
        kena: (p) => {
          const g = geo();
          return Math.abs(p.x - (g.x0 + d * g.kx)) < 24 && p.y < g.sh ? 1 : null;
        },
        geser: (p) => {
          const g = geo();
          d = clamp(Math.round((p.x - g.x0) / g.kx), 40, 180);
          gd.atur(d);
        },
      });
      return {
        gambar() {
          const { c, W, H } = st;
          const g = geo();
          const M = D / d;
          c.clearRect(0, 0, W, H);
          const X = (v: number) => g.x0 + v * g.kx;
          const Y = (v: number) => g.lantai - v * g.ky;
          const atasS = yl + (yb + h / 2 - yl) * M;
          const bawahS = yl + (yb - h / 2 - yl) * M;
          const L = terang / 100;
          c.fillStyle = `rgba(255,225,120,${0.26 * L})`;
          c.beginPath();
          c.moveTo(X(0), Y(yl));
          c.lineTo(X(D), Y(218));
          c.lineTo(X(D), Y(0));
          c.fill();
          c.fillStyle = 'rgba(5,9,22,.72)';
          c.beginPath();
          c.moveTo(X(d), Y(yb + h / 2));
          c.lineTo(X(D), Y(atasS));
          c.lineTo(X(D), Y(bawahS));
          c.lineTo(X(d), Y(yb - h / 2));
          c.fill();
          garis(c, 0, g.lantai, g.sw, g.lantai, '#54648c', 3);
          kotak(
            c,
            X(D),
            Y(220),
            12,
            220 * g.ky,
            2,
            `rgba(255,236,170,${0.25 + 0.7 * L})`
          );
          kotak(
            c,
            X(D),
            Y(Math.min(220, atasS)),
            12,
            (Math.min(220, atasS) - Math.max(0, bawahS)) * g.ky,
            0,
            '#141c36'
          );
          garis(c, X(0), Y(yl), X(D), Y(atasS), '#ffd96a', 1.3);
          garis(c, X(0), Y(yl), X(D), Y(bawahS), '#ffd96a', 1.3);
          garis(c, X(0) - 8, Y(yl), X(0) - 8, g.lantai, '#54648c', 4);
          kotak(c, X(0) - 20, Y(yl) - 9, 22, 18, 5, '#9aa8cc');
          bulat(c, X(0) + 1, Y(yl), 6, '#ffe58a');
          garis(c, X(d), Y(yb - h / 2), X(d), g.lantai, '#54648c', 2);
          c.fillStyle = '#e8590c';
          gambarBentuk(c, jenis, X(d), Y(yb), h * g.ky);
          tulis(c, `${d} cm`, (X(0) + X(d)) / 2, g.lantai + 12, { ukuran: 12 });
          tulis(c, 'tampak samping', g.sw / 2, 14, { ukuran: 12 });

          const ww = g.sempit ? Math.min(240, W - 40) : W - g.sw - 24;
          const wh = g.sempit ? H - g.sh - 40 : H - 50;
          const wx = g.sempit ? (W - ww) / 2 : g.sw + 10;
          const wy = g.sempit ? g.sh + 30 : 34;
          const k = Math.min(wh / 220, ww / 170);
          tulis(c, 'dinding dilihat dari depan', wx + ww / 2, wy - 14, {
            ukuran: 12,
          });
          c.save();
          c.beginPath();
          c.rect(wx, wy, ww, wh);
          c.clip();
          c.fillStyle = '#273252';
          c.fillRect(wx, wy, ww, wh);
          const terangDinding = c.createRadialGradient(
            wx + ww / 2,
            wy + wh - yl * k,
            5,
            wx + ww / 2,
            wy + wh - yl * k,
            170 * k
          );
          terangDinding.addColorStop(0, `rgba(255,240,185,${L})`);
          terangDinding.addColorStop(1, `rgba(255,225,130,${L * 0.45})`);
          c.fillStyle = terangDinding;
          c.fillRect(wx, wy, ww, wh);
          c.fillStyle = '#141c36';
          gambarBentuk(
            c,
            jenis,
            wx + ww / 2,
            wy + wh - (yl + (yb - yl) * M) * k,
            h * M * k
          );
          c.restore();
          const tb = h * M;
          ui.tulis(
            `Tinggi bayangan = ${h} × ${D} ÷ ${d} = <span class="besar"><b>${fmt(
              tb,
              1
            )} cm</b></span><br>Benda ${h} cm, dinding ${D} cm dari senter. Bayangan ${fmt(
              M,
              1
            )} kali lebih besar dari benda.${
              Math.abs(tb - 60) < 1
                ? ' <b>Tantangan 60 cm berhasil!</b>'
                : ''
            }`
          );
        },
      };
    },
  },

  // 6. Jam matahari
  {
    id: 'matahari',
    bab: 7,
    tab: 'Jam matahari',
    judul: 'Bayangan dan Matahari',
    lead: 'Sebuah tongkat setinggi 1 meter berdiri di lapangan. Bayangannya berubah sepanjang hari.',
    tinggi: (W) => (W < 560 ? 520 : 340),
    coba: [
      'Tekan "Putar satu hari" dan amati bayangannya.',
      'Kapan bayangan paling panjang? Kapan paling pendek?',
      'Pilih kotamu, lalu tekan "Hari tanpa bayangan".',
    ],
    kenapa:
      '<p>Bumi berputar, sehingga Matahari <b>tampak</b> bergerak dari timur ke barat. Bayangan selalu mengarah menjauhi Matahari.</p><p>Pagi dan sore Matahari rendah, bayangan panjang. Siang hari Matahari tinggi, bayangan pendek.</p><p>Di Indonesia, dua kali setahun Matahari berada hampir tepat di atas kepala saat tengah hari. Bayangan tongkat tegak nyaris hilang. Inilah <b>hari tanpa bayangan</b> atau kulminasi.</p>',
    hukum: {
      nama: 'Perbandingan pada segitiga bayangan',
      rumus: 'panjang bayangan = tinggi tongkat ÷ tan(tinggi Matahari)',
      arti: '"Tinggi Matahari" adalah sudut Matahari dari ufuk. Makin besar sudutnya, makin pendek bayangannya. Pada 45°, bayangan sama panjang dengan tongkatnya.',
    },
    sekitar:
      'Orang zaman dahulu membaca waktu dari arah bayangan dengan jam matahari. Waktunya bisa berbeda beberapa menit sampai puluhan menit dari jam dinding.',
    mulai(st, ui) {
      const kota: Record<string, [string, number]> = {
        aceh: ['Banda Aceh', 5.55],
        manado: ['Manado', 1.49],
        pontianak: ['Pontianak', -0.03],
        jakarta: ['Jakarta', -6.2],
        surabaya: ['Surabaya', -7.25],
        kupang: ['Kupang', -10.18],
      };
      let k = 'jakarta';
      let N = 335;
      let jam = 9;
      let putar = false;
      ui.daftar({
        label: 'Kota',
        nilai: k,
        opsi: Object.entries(kota).map(([a, b]) => [a, b[0]]),
        ubah: (v) => {
          k = v;
        },
      });
      const gj = ui.geser({
        label: 'Jam matahari',
        min: 6,
        max: 18,
        step: 0.1,
        nilai: jam,
        tampil: jamTeks,
        ubah: (v) => {
          jam = v;
          putar = false;
        },
      });
      const gn = ui.geser({
        label: 'Tanggal',
        min: 1,
        max: 365,
        nilai: N,
        tampil: formatTanggal,
        ubah: (v) => {
          N = v;
        },
      });
      ui.tombol(
        'Putar satu hari',
        () => {
          jam = 6;
          putar = true;
        },
        true
      );
      ui.tombol('Hari tanpa bayangan', () => {
        const h = hariTanpaBayangan(kota[k][1]);
        N = h.find((x) => x !== N) ?? h[0];
        jam = 12;
        putar = false;
        gn.atur(N);
        gj.atur(jam);
      });
      return {
        gambar(dt) {
          if (putar) {
            jam += dt * 1.5;
            if (jam >= 18) {
              jam = 18;
              putar = false;
            }
            gj.atur(jam);
          }
          const { c, W, H } = st;
          const sempit = W < 560;
          const lintang = kota[k][1];
          const s = posisiMatahari(lintang, N, jam);
          const tinggiSudut = deg(Math.asin(clamp(s.atas, -1, 1)));
          c.clearRect(0, 0, W, H);
          const sw = sempit ? W : W * 0.6;
          const sh = sempit ? 260 : H;
          const tanah = sh - 56;
          const cx = sw / 2;
          const cerah = clamp(s.atas * 2.2, 0, 1);
          c.fillStyle = `rgb(${30 + 100 * cerah},${40 + 150 * cerah},${80 + 160 * cerah})`;
          c.fillRect(0, 0, sw, tanah);
          c.fillStyle = '#4f8f4a';
          c.fillRect(0, tanah, sw, sh - tanah);
          const R = Math.min(sw * 0.42, tanah - 26);
          const sx = cx + s.timur * R;
          const sy = tanah - s.atas * R;
          const tongkat = Math.min(70, R * 0.4);
          if (s.atas > 0) {
            bulat(c, sx, sy, 22, 'rgba(255,220,80,.35)');
            bulat(c, sx, sy, 14, '#ffd23f');
            const ujung = cx - (s.timur / Math.max(s.atas, 0.02)) * tongkat;
            garis(c, sx, sy, cx, tanah - tongkat, 'rgba(255,230,120,.8)', 1.5, [
              5, 5,
            ]);
            garis(
              c,
              cx,
              tanah - tongkat,
              ujung,
              tanah + 3,
              'rgba(255,230,120,.8)',
              1.5,
              [5, 5]
            );
            garis(c, cx, tanah + 5, ujung, tanah + 5, '#123016', 8);
          }
          garis(c, cx, tanah, cx, tanah - tongkat, '#8a4b1f', 8);
          tulis(c, 'Barat', 30, tanah + 36);
          tulis(c, 'Timur', sw - 32, tanah + 36);
          tulis(c, 'dilihat dari selatan', cx, sh - 14, { ukuran: 12 });

          const tx = sempit ? W / 2 : sw + (W - sw) / 2;
          const ty = sempit ? sh + (H - sh) / 2 - 4 : H / 2 - 4;
          const r = sempit
            ? Math.min((H - sh) / 2 - 30, W / 2 - 40)
            : Math.min((W - sw) / 2 - 26, H / 2 - 34);
          bulat(c, tx, ty, r, '#25335c');
          (
            [
              ['U', 0, -1],
              ['T', 1, 0],
              ['S', 0, 1],
              ['B', -1, 0],
            ] as Array<[string, number, number]>
          ).forEach(([n, a, b]) =>
            tulis(c, n, tx + a * (r + 12), ty + b * (r + 12))
          );
          const meter = r / 3;
          const ujungAtas = (m: { timur: number; utara: number; atas: number }) => {
            let x = -m.timur / m.atas;
            let y = -m.utara / m.atas;
            const L = Math.hypot(x, y);
            if (L > 3) {
              x *= 3 / L;
              y *= 3 / L;
            }
            return { x: tx + x * meter, y: ty - y * meter, L };
          };
          for (let j = 7; j <= 17; j++) {
            const m = posisiMatahari(lintang, N, j);
            if (m.atas <= 0.05) continue;
            const p = ujungAtas(m);
            if (p.L > 3) continue;
            bulat(c, p.x, p.y, 2.5, '#ffd96a');
            if (j % 2 === 1)
              tulis(c, `${j}`, p.x, p.y - 10, { ukuran: 11, warna: '#ffd96a' });
          }
          let teks: string;
          if (s.atas > 0.005) {
            const p = ujungAtas(s);
            garis(c, tx, ty, p.x, p.y, '#05091a', 7);
            const panjang = Math.hypot(s.timur, s.utara) / s.atas;
            const arah = [
              'utara',
              'timur laut',
              'timur',
              'tenggara',
              'selatan',
              'barat daya',
              'barat',
              'barat laut',
            ][Math.round((deg(Math.atan2(-s.timur, -s.utara)) + 360) / 45) % 8];
            teks = `Tinggi Matahari <b>${fmt(
              tinggiSudut
            )}°</b>. Panjang bayangan tongkat 1 m: <span class="besar"><b>${
              panjang > 20 ? 'lebih dari 20 m' : fmt(panjang, 2) + ' m'
            }</b></span>${
              panjang < 0.03
                ? ' (hampir tidak ada bayangan!)'
                : `, ke arah ${arah}`
            }.`;
          } else {
            teks =
              'Matahari berada di ufuk atau di bawahnya, jadi belum ada bayangan dari sinar matahari.';
          }
          bulat(c, tx, ty, 5, '#e8590c');
          tulis(c, 'dilihat dari atas (angka = jam)', tx, ty + r + 28, {
            ukuran: 12,
          });
          ui.tulis(
            `${teks}<br>Hari tanpa bayangan di ${
              kota[k][0]
            }: sekitar <b>${hariTanpaBayangan(lintang)
              .map(formatTanggal)
              .join('</b> dan <b>')}</b>.`
          );
        },
      };
    },
  },

  // 7. Prisma & pelangi
  {
    id: 'pelangi',
    bab: 7,
    tab: 'Prisma dan pelangi',
    judul: 'Dari cahaya putih menjadi pelangi',
    lead: 'Sinar putih masuk ke prisma atau tetes air hujan, lalu keluar berwarna-warni.',
    tinggi: (W) => clamp(W * 0.6, 340, 430),
    coba: [
      'Ubah sudut sinar yang masuk ke prisma. Warna mana yang paling banyak berbelok?',
      'Ganti bahan prisma. Bahan mana yang pelanginya paling lebar?',
      'Pilih "Tetes hujan", lalu tampilkan banyak sinar.',
    ],
    kenapa:
      '<p>Cahaya putih adalah <b>campuran banyak warna</b>. Saat pindah dari udara ke kaca atau air secara miring, cahaya berbelok. Ini disebut <b>pembiasan</b>.</p><p>Tiap warna berbelok sedikit berbeda: ungu paling banyak, merah paling sedikit. Karena itu warnanya terpisah.</p><p>Di tetes hujan, cahaya dibiaskan, dipantulkan di bagian belakang tetes, lalu dibiaskan lagi. Jutaan tetes bersama-sama membentuk pelangi.</p>',
    hukum: {
      nama: 'Hukum Snellius (pembiasan)',
      rumus: 'n₁ × sin(sudut datang) = n₂ × sin(sudut bias)',
      arti: 'n disebut indeks bias, yaitu angka yang menunjukkan seberapa lambat cahaya di zat itu. Udara 1; air sekitar 1,33; kaca sekitar 1,5. Nilai n untuk ungu sedikit lebih besar daripada untuk merah.',
    },
    sekitar:
      'Pelangi setelah hujan (muncul saat Matahari ada di belakangmu), semprotan air di halaman, dan kilau warna di tepi kaca.',
    mulai(st, ui) {
      let mode = 'prisma';
      let sudut = 55;
      let bahan = 'flinta';
      let b = 0.86;
      let banyak = false;
      ui.pilih({
        label: 'Lihat pada',
        nilai: mode,
        opsi: [
          ['prisma', 'Prisma'],
          ['tetes', 'Tetes hujan'],
        ],
        ubah: (v) => {
          mode = v;
          atur();
        },
      });
      const gs = ui.geser({
        label: 'Sudut sinar masuk',
        min: 35,
        max: 80,
        nilai: sudut,
        tampil: (v) => v + '°',
        ubah: (v) => {
          sudut = v;
        },
      });
      const pb = ui.pilih({
        label: 'Bahan prisma',
        nilai: bahan,
        opsi: [
          ['kerona', 'Kaca biasa'],
          ['flinta', 'Kaca flinta'],
          ['air', 'Air'],
        ],
        ubah: (v) => {
          bahan = v;
        },
      });
      const gb = ui.geser({
        label: 'Tempat sinar mengenai tetes',
        min: 5,
        max: 98,
        nilai: 86,
        tampil: (v) =>
          v < 40
            ? 'dekat tengah'
            : v < 75
            ? 'agak ke atas'
            : 'dekat tepi atas',
        ubah: (v) => {
          b = v / 100;
        },
      });
      const tb = ui.tombol('Tampilkan banyak sinar', () => {
        banyak = !banyak;
        tb.textContent = banyak
          ? 'Tampilkan satu sinar'
          : 'Tampilkan banyak sinar';
      });
      const atur = () => {
        const p = mode === 'prisma';
        tampilkan(gs, p);
        tampilkan(pb, p);
        tampilkan(gb, !p);
        tb.style.display = p ? 'none' : '';
      };
      atur();

      function prisma() {
        const { c, W, H } = st;
        const s = Math.min(W * 0.42, H * 0.66);
        const t = (s * Math.sqrt(3)) / 2;
        const px = W * 0.4;
        const py = H * 0.46;
        const A = { x: px, y: py - (t * 2) / 3 };
        const B = { x: px - s / 2, y: py + t / 3 };
        const C = { x: px + s / 2, y: py + t / 3 };
        c.fillStyle = 'rgba(150,200,255,.13)';
        c.strokeStyle = '#9cc8ff';
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(A.x, A.y);
        c.lineTo(B.x, B.y);
        c.lineTo(C.x, C.y);
        c.closePath();
        c.fill();
        c.stroke();
        const masuk = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
        const nAB = { x: -Math.cos(rad(30)), y: -Math.sin(rad(30)) };
        const arah = rad(30 - sudut);
        const d0 = { x: Math.cos(arah), y: Math.sin(arah) };
        const jauh = masuk.x - 8;
        const awal = {
          x: masuk.x - (d0.x * jauh) / d0.x,
          y: masuk.y - (d0.y * jauh) / d0.x,
        };
        garis(c, awal.x, awal.y, masuk.x, masuk.y, '#fff', 5);
        garis(
          c,
          masuk.x,
          masuk.y,
          masuk.x + nAB.x * 70,
          masuk.y + nAB.y * 70,
          '#8fa3d1',
          1,
          [4, 4]
        );
        const belok: number[] = [];
        const berkas: Array<{
          d: Point | undefined;
          titik: Point[];
          warna: string;
        }> = [];
        let total = 0;
        let xLayar = W - 34;
        SPEKTRUM.forEach(([l, warna], idx) => {
          const n = indeksBias(bahan, l);
          let d = bias(d0, nAB, 1, n);
          let o = masuk;
          let sisiAwal = 'AB';
          const titik: Point[] = [o];
          let dKeluar: Point | undefined;
          if (d) {
            for (let k = 0; k < 5; k++) {
              let kena: {
                t: number;
                x: number;
                y: number;
                nx: number;
                ny: number;
                nama: string;
              } | null = null;
              (
                [
                  ['AB', A, B],
                  ['BC', B, C],
                  ['CA', C, A],
                ] as Array<[string, Point, Point]>
              ).forEach(([nama, p, q]) => {
                if (nama === sisiAwal) return;
                const h = potong(o, d!, p, q);
                if (h && (!kena || h.t < kena.t)) kena = { ...h, nama };
              });
              if (!kena) break;
              const hit = kena as {
                x: number;
                y: number;
                nx: number;
                ny: number;
                nama: string;
              };
              o = { x: hit.x, y: hit.y };
              titik.push(o);
              sisiAwal = hit.nama;
              const nn = { x: hit.nx, y: hit.ny };
              const keluar = bias(d, nn, n, 1);
              if (!keluar) {
                d = pantulkan(d, nn);
                if (idx === 0 || idx === 6) total++;
                continue;
              }
              d = keluar;
              if (d.x > 0 && d.y > 0) {
                xLayar = Math.max(
                  C.x + 24,
                  Math.min(xLayar, o.x + (d.x * (H - 20 - o.y)) / d.y)
                );
              }
              let delta = Math.abs(deg(Math.atan2(d.y, d.x)) - (30 - sudut));
              if (delta > 180) delta = 360 - delta;
              belok[idx] = delta;
              dKeluar = d;
              break;
            }
          }
          berkas[idx] = { d: dKeluar, titik, warna };
        });
        kotak(c, xLayar, 12, 12, H - 24, 3, '#d9e2f5');
        berkas.forEach(({ d, titik, warna }) => {
          if (d) {
            const o = titik[titik.length - 1];
            let t2 = d.x > 0 ? (xLayar - o.x) / d.x : 2000;
            if (d.y > 0) t2 = Math.min(t2, (H - 4 - o.y) / d.y);
            if (d.y < 0) t2 = Math.min(t2, (4 - o.y) / d.y);
            const ujung = { x: o.x + d.x * t2, y: o.y + d.y * t2 };
            titik.push(ujung);
            jalur(c, titik, warna, 2.2);
            if (Math.abs(ujung.x - xLayar) < 1)
              bulat(c, xLayar + 6, ujung.y, 4.5, warna);
          } else jalur(c, titik, warna, 2.2);
        });
        tulis(c, 'sinar putih', 6, clamp(awal.y + 22, 14, H - 14), {
          rata: 'left',
        });
        tulis(c, 'layar', xLayar - 24, 22);
        const nm = indeksBias(bahan, 0.7);
        const nu = indeksBias(bahan, 0.405);
        ui.tulis(
          total
            ? '<b>Pemantulan total:</b> sudut di dalam prisma terlalu miring, sehingga cahaya memantul di dalam dulu. Perbesar sudut sinar masuk.'
            : `Sinar <b>merah</b> berbelok ${fmt(
                belok[0] || 0,
                1
              )}°, sinar <b>ungu</b> berbelok ${fmt(
                belok[6] || 0,
                1
              )}°. Selisihnya <span class="besar"><b>${fmt(
                (belok[6] || 0) - (belok[0] || 0),
                1
              )}°</b></span>.<br>Indeks bias bahan: merah ${fmt(
                nm,
                3
              )}, ungu ${fmt(nu, 3)}.`
        );
      }

      const lacakTetes = (bb: number, n: number, O: Point, R: number) => {
        const potongLingkaran = (o: Point, d: Point) => {
          const t = -2 * ((o.x - O.x) * d.x + (o.y - O.y) * d.y);
          return { x: o.x + d.x * t, y: o.y + d.y * t };
        };
        const normal = (p: Point) => ({
          x: (p.x - O.x) / R,
          y: (p.y - O.y) / R,
        });
        const p1 = { x: O.x - R * Math.sqrt(1 - bb * bb), y: O.y - R * bb };
        const d1 = bias({ x: 1, y: 0 }, normal(p1), 1, n)!;
        const p2 = potongLingkaran(p1, d1);
        const d2 = pantulkan(d1, normal(p2));
        const p3 = potongLingkaran(p2, d2);
        const d3 = bias(d2, normal(p3), n, 1)!;
        return {
          titik: [p1, p2, p3],
          d: d3,
          sudut: deg(Math.acos(clamp(-d3.x, -1, 1))),
        };
      };

      function tetes() {
        const { c, W, H } = st;
        const R = Math.min(W * 0.22, H * 0.27);
        const O = { x: W * 0.62, y: R + 26 };
        bulat(c, O.x, O.y, R, 'rgba(100,175,255,.2)');
        c.strokeStyle = '#9cc8ff';
        c.lineWidth = 2;
        c.beginPath();
        c.arc(O.x, O.y, R, 0, 7);
        c.stroke();
        const gambarSatu = (
          bb: number,
          idx: number,
          alfa: number,
          lebar: number
        ) => {
          const [l, warna] = SPEKTRUM[idx];
          const h = lacakTetes(bb, indeksBias('air', l), O, R);
          const p3 = h.titik[2];
          c.globalAlpha = alfa;
          jalur(
            c,
            [...h.titik, { x: p3.x + h.d.x * 900, y: p3.y + h.d.y * 900 }],
            warna,
            lebar
          );
          c.globalAlpha = 1;
          return h;
        };
        if (banyak) {
          for (let k = 1; k <= 40; k++) {
            const bb = k / 41;
            garis(
              c,
              0,
              O.y - R * bb,
              O.x - R * Math.sqrt(1 - bb * bb),
              O.y - R * bb,
              'rgba(255,255,255,.28)',
              1
            );
            gambarSatu(bb, 0, 0.38, 1.2);
            gambarSatu(bb, 6, 0.38, 1.2);
          }
        } else {
          garis(
            c,
            0,
            O.y - R * b,
            O.x - R * Math.sqrt(1 - b * b),
            O.y - R * b,
            '#fff',
            4
          );
        }
        const hasil = banyak ? null : SPEKTRUM.map((_, i) => gambarSatu(b, i, 1, 2));
        const puncak = (idx: number) => {
          let m = 0;
          for (let k = 1; k < 1000; k++) {
            m = Math.max(
              m,
              lacakTetes(k / 1000, indeksBias('air', SPEKTRUM[idx][0]), O, R).sudut
            );
          }
          return m;
        };
        tulis(c, 'sinar matahari', 58, 14);
        tulis(c, 'tetes air (diperbesar)', O.x, O.y + R + 14);
        tulis(c, 'sinar keluar ke mata pengamat', W - 8, H - 14, {
          rata: 'right',
          ukuran: 12,
        });
        const teks = banyak
          ? `Banyak sinar menumpuk di sudut paling besar: merah <b>${fmt(
              puncak(0),
              1
            )}°</b>, ungu <b>${fmt(
              puncak(6),
              1
            )}°</b>. Tumpukan cahaya itulah yang kita lihat sebagai pelangi.`
          : `Sinar keluar pada sudut: merah <b>${fmt(
              hasil![0].sudut,
              1
            )}°</b>, ungu <b>${fmt(
              hasil![6].sudut,
              1
            )}°</b> dari arah datangnya.<br>Sudut paling besar yang bisa dicapai: merah ${fmt(
              puncak(0),
              1
            )}°, ungu ${fmt(puncak(6), 1)}°.`;
        ui.tulis(teks);
      }

      let kunci = '';
      return {
        gambar() {
          const baru = [mode, sudut, bahan, b, banyak, st.W, st.H].join();
          if (baru === kunci) return;
          kunci = baru;
          st.c.clearRect(0, 0, st.W, st.H);
          if (mode === 'prisma') prisma();
          else tetes();
        },
      };
    },
  },

  // 8. Campur warna
  {
    id: 'warna',
    bab: 7,
    tab: 'Campur warna',
    judul: 'Mencampur warna cahaya',
    lead: 'Tiga senter berwarna menyorot dinding putih di ruang gelap. Setelah itu, putar roda warna.',
    tinggi: (W) => clamp(W * 0.65, 340, 420),
    coba: [
      'Tarik lingkaran cahaya agar saling menimpa.',
      'Warna apa yang muncul dari merah + hijau?',
      'Pilih "Roda warna", lalu percepat putarannya.',
    ],
    kenapa:
      '<p>Saat cahaya berwarna ditumpuk, cahayanya <b>bertambah</b>. Merah, hijau, dan biru bersama-sama menjadi putih. Ini berbeda dengan mencampur cat, yang makin lama makin gelap.</p><p>Roda warna yang berputar cepat membuat mata tidak sempat membedakan tiap warna, sehingga semuanya bercampur. Roda kertas biasanya tampak <b>putih kusam atau abu-abu muda</b>, bukan putih terang, karena cat menyerap sebagian cahaya.</p>',
    hukum: {
      nama: 'Penjumlahan cahaya (warna aditif)',
      rumus: 'merah + hijau + biru = putih',
      arti: 'Mata kita punya tiga jenis sel penangkap warna yang peka terhadap daerah merah, hijau, dan biru.',
    },
    sekitar:
      'Layar HP dan televisi tersusun dari titik-titik kecil merah, hijau, dan biru. Lampu panggung juga mencampur warna.',
    mulai(st, ui) {
      let mode = 'senter';
      let rps = 1;
      let sudutRoda = 0;
      const kuat = [100, 100, 100];
      const pusat: Array<[number, number]> = [
        [0.5, 0.35],
        [0.4, 0.64],
        [0.6, 0.64],
      ];
      ui.pilih({
        label: 'Percobaan',
        nilai: mode,
        opsi: [
          ['senter', 'Tiga senter'],
          ['roda', 'Roda warna'],
        ],
        ubah: (v) => {
          mode = v;
          atur();
        },
      });
      const g = ['merah', 'hijau', 'biru'].map((n, i) =>
        ui.geser({
          label: 'Senter ' + n,
          min: 0,
          max: 100,
          nilai: 100,
          tampil: (v) => v + '%',
          ubah: (v) => {
            kuat[i] = v;
          },
        })
      );
      const gr = ui.geser({
        label: 'Kecepatan putar',
        min: 0,
        max: 30,
        step: 0.5,
        nilai: rps,
        tampil: (v) => fmt(v, 1) + ' putaran per detik',
        ubah: (v) => {
          rps = v;
        },
      });
      const atur = () => {
        g.forEach((x) => tampilkan(x, mode === 'senter'));
        tampilkan(gr, mode === 'roda');
      };
      atur();
      const jari = () => Math.min(st.W * 0.22, st.H * 0.27);
      st.tarik({
        kena: (p) => {
          if (mode !== 'senter') return null;
          for (let i = 2; i >= 0; i--) {
            if (
              Math.hypot(p.x - pusat[i][0] * st.W, p.y - pusat[i][1] * st.H) <
              jari()
            ) {
              return i;
            }
          }
          return null;
        },
        geser: (p, i) => {
          pusat[i] = [clamp(p.x / st.W, 0.1, 0.9), clamp(p.y / st.H, 0.15, 0.85)];
        },
      });
      const cat = [
        '#d82020',
        '#ff9a00',
        '#ffe000',
        '#00e660',
        '#00c0f0',
        '#1e6ae6',
        '#8a4ae6',
      ];
      const lin = cat.map((h) =>
        [1, 3, 5].map((i) => keLinear(parseInt(h.slice(i, i + 2), 16) / 255))
      );
      const rgb = (v: number[]) =>
        `rgb(${v.map((x) => Math.round(255 * keLayar(x))).join()})`;
      return {
        gambar(dt) {
          const { c, W, H } = st;
          c.clearRect(0, 0, W, H);
          if (mode === 'senter') {
            c.fillStyle = '#000';
            c.fillRect(0, 0, W, H);
            c.save();
            c.globalCompositeOperation = 'lighter';
            pusat.forEach(([x, y], i) => {
              const v = [0, 0, 0];
              v[i] = kuat[i] / 100;
              bulat(c, x * W, y * H, jari(), rgb(v));
            });
            c.restore();
            const ada = kuat.map((k) => k >= 50);
            const nama: Record<string, string> = {
              '111': 'putih',
              '110': 'kuning',
              '101': 'magenta (merah keunguan)',
              '011': 'sian (biru muda)',
              '100': 'merah',
              '010': 'hijau',
              '001': 'biru',
              '000': 'gelap atau redup',
            };
            ui.tulis(
              `Jika ketiga lingkaran bertumpuk, warnanya kira-kira <span class="besar"><b>${
                nama[ada.map(Number).join('')]
              }</b></span>.<br>Merah + hijau = kuning. Merah + biru = magenta. Hijau + biru = sian.`
            );
          } else {
            const tau = 0.05;
            sudutRoda += Math.min(rps, 1.2) * 360 * dt;
            const sapu = Math.round(clamp(rps * tau, 0, 1) * 360);
            const warnaDi = (a: number) =>
              lin[Math.floor((((a % 360) + 360) % 360) / (360 / 7))];
            const jumlah = [0, 0, 0];
            const n = Math.max(1, sapu);
            for (let j = 0; j < n; j++) {
              const w = warnaDi(-j);
              for (let k = 0; k < 3; k++) jumlah[k] += w[k];
            }
            const R = Math.min(W * 0.38, H * 0.43);
            const cx = W / 2;
            const cy = H / 2;
            for (let a = 0; a < 360; a++) {
              c.fillStyle = rgb(jumlah.map((v) => v / n));
              c.beginPath();
              c.moveTo(cx, cy);
              c.arc(cx, cy, R, rad(a + sudutRoda), rad(a + sudutRoda + 1.6));
              c.fill();
              const masuk = warnaDi(a + 1);
              const keluar = warnaDi(a + 1 - n);
              for (let k = 0; k < 3; k++) jumlah[k] += masuk[k] - keluar[k];
            }
            bulat(c, cx, cy, 9, '#2b3557');
            const rata = [0, 1, 2].map(
              (k) => lin.reduce((s, w) => s + w[k], 0) / 7
            );
            ui.tulis(
              sapu >= 360
                ? `<span class="besar"><b>Semua warna menyatu</b></span><br>Mata melihat satu warna abu-abu muda <span style="display:inline-block;width:1em;height:1em;border-radius:50%;vertical-align:middle;background:${rgb(
                    rata
                  )};border:1px solid #888"></span>, hasil rata-rata ketujuh warna.`
                : rps === 0
                ? 'Roda diam: ketujuh warna terlihat satu per satu.'
                : 'Warna mulai kabur dan bercampur. Percepat lagi!'
            );
          }
        },
      };
    },
  },
];
