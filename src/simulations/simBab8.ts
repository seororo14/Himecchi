import { Suara } from '../utils/soundEngine';
import {
  anak,
  bulat,
  clamp,
  fmt,
  garis,
  jalur,
  kotak,
  SimDefinition,
  tulis,
  V_UDARA,
} from './simCanvasUtils';

const NADA: Array<[string, string]> = [
  ['C', 'Do'],
  ['C♯', 'Di'],
  ['D', 'Re'],
  ['D♯', 'Ri'],
  ['E', 'Mi'],
  ['F', 'Fa'],
  ['F♯', 'Fi'],
  ['G', 'Sol'],
  ['G♯', 'Sel'],
  ['A', 'La'],
  ['A♯', 'Li'],
  ['B', 'Si'],
];

const PERMUKAAN: Record<string, [string, number]> = {
  batu: ['Tebing batu', 0.02],
  tembok: ['Tembok', 0.03],
  kayu: ['Papan kayu', 0.1],
  karpet: ['Karpet', 0.35],
  busa: ['Busa peredam', 0.7],
};

function ucapan(suku: 'ha' | 'lo' | 'hai') {
  const f0 = 230;
  const formant = { ha: [750, 1200], lo: [520, 900], hai: [650, 1700] }[suku];
  const lama = suku === 'hai' ? 0.3 : 0.32;
  return Suara.gelombang(lama, (t) => {
    let s = 0;
    for (let n = 1; n * f0 < 3200; n++) {
      const f = n * f0;
      const g = formant.reduce(
        (a, F) => a + Math.exp(-Math.pow((f - F) / 170, 2)),
        0.04
      );
      s += (g * Math.sin(2 * Math.PI * f * t)) / Math.sqrt(n);
    }
    return s * 0.28 * Math.min(1, t / 0.02, (lama - t) / 0.07);
  });
}

export const SIMS_BAB8: SimDefinition[] = [
  // 9. Getaran jadi bunyi
  {
    id: 'getar',
    bab: 8,
    tab: 'Getaran',
    judul: 'Bunyi berasal dari getaran',
    lead: 'Ubah cepat dan besarnya getaran, lihat udaranya, lalu dengarkan hasilnya. Mulai dengan volume HP atau komputer yang pelan.',
    tinggi: () => 360,
    coba: [
      'Tekan "Bunyikan". Naikkan frekuensi. Nadanya jadi tinggi atau rendah?',
      'Naikkan amplitudo. Apa yang berubah: tinggi nada atau kerasnya?',
      'Perhatikan titik kuning. Apakah ia ikut berjalan jauh bersama bunyi?',
    ],
    kenapa:
      '<p>Pengeras suara bergetar maju mundur dan mendorong udara. Udara menjadi <b>rapat</b> dan <b>renggang</b> bergantian. Pola ini merambat sampai ke gendang telinga.</p><p>Partikel udara hanya bergoyang di tempatnya. Yang berpindah adalah <b>getarannya</b>.</p><ul><li><b>Frekuensi</b> (getaran per detik) menentukan tinggi rendah bunyi.</li><li><b>Amplitudo</b> (besar getaran) menentukan kuat lemah bunyi.</li></ul>',
    hukum: {
      nama: 'Persamaan gelombang',
      rumus: 'cepat rambat = frekuensi × panjang gelombang',
      arti: 'Satuan frekuensi adalah hertz (Hz). Telinga manusia kira-kira mendengar 20 Hz sampai 20.000 Hz. Kelelawar dan lumba-lumba memakai bunyi yang lebih tinggi lagi (ultrasonik).',
    },
    sekitar:
      'Peluit dan kicau burung bergetar cepat (nada tinggi). Gong besar bergetar lambat (nada rendah). Pegang lehermu saat berbicara: pita suaramu bergetar.',
    mulai(st, ui) {
      let f = 220;
      let amp = 0.6;
      let osc: OscillatorNode | null = null;
      let gain: GainNode | null = null;
      let t = 0;
      const dariGeser = (v: number) => Math.round(50 * Math.pow(40, v / 100));
      const keGeser = (x: number) => (100 * Math.log(x / 50)) / Math.log(40);
      const volume = () => 0.22 * amp * amp;
      const segar = () => {
        if (osc && Suara.ctx && gain) {
          const n = Suara.ctx.currentTime;
          osc.frequency.setTargetAtTime(f, n, 0.02);
          gain.gain.setTargetAtTime(volume(), n, 0.02);
        }
      };
      const mati = () => {
        if (osc) {
          try {
            osc.stop();
          } catch {
            // stopped
          }
          osc = null;
          tombol.textContent = 'Bunyikan';
        }
      };
      const gf = ui.geser({
        label: 'Frekuensi (tinggi rendah)',
        min: 0,
        max: 100,
        step: 0.1,
        nilai: keGeser(f),
        tampil: (v) => fmt(dariGeser(v)) + ' Hz',
        ubah: (v) => {
          f = dariGeser(v);
          segar();
        },
      });
      ui.geser({
        label: 'Amplitudo (kuat lemah)',
        min: 0,
        max: 100,
        nilai: amp * 100,
        tampil: (v) => v + '%',
        ubah: (v) => {
          amp = v / 100;
          segar();
        },
      });
      const tombol = ui.tombol(
        'Bunyikan',
        () => {
          if (osc) return mati();
          const a = Suara.ambil();
          if (!a) return;
          osc = a.createOscillator();
          gain = a.createGain();
          gain.gain.value = 0;
          osc.frequency.value = f;
          osc.connect(gain);
          gain.connect(a.destination);
          Suara.catat(osc).start();
          gain.gain.setTargetAtTime(volume(), a.currentTime, 0.03);
          tombol.textContent = 'Matikan bunyi';
        },
        true
      );
      (
        [
          ['Nada rendah', 110],
          ['Nada La', 440],
          ['Nada tinggi', 1500],
        ] as Array<[string, number]>
      ).forEach(([n, x]) =>
        ui.tombol(n, () => {
          f = x;
          gf.atur(keGeser(x));
          segar();
        })
      );
      return {
        berhenti: mati,
        gambar(dt) {
          t += dt;
          const { c, W, H } = st;
          c.clearRect(0, 0, W, H);
          const x0 = 56;
          const lebar = W - x0 - 8;
          const pxm = lebar / 4;
          const lambda = (V_UDARA / f) * pxm;
          const k = (2 * Math.PI) / lambda;
          const omega = (2 * Math.PI * f) / 200;
          const A = amp * Math.min(14, 0.8 / k);
          const geser = (x: number) => A * Math.sin(omega * t - k * x);
          const membran = geser(0);
          kotak(c, 8, 62, 24, 96, 4, '#58658f');
          c.fillStyle = '#9aa8cc';
          c.beginPath();
          c.moveTo(30, 88);
          c.lineTo(46 + membran, 48);
          c.lineTo(46 + membran, 172);
          c.lineTo(30, 132);
          c.fill();
          const jarak = 9;
          for (let baris = 0; baris < 12; baris++) {
            for (let x = (baris % 3) * 3, n = 0; x < lebar; x += jarak, n++) {
              const acak = Math.sin(n * 91.7 + baris * 47.3) * 2;
              bulat(
                c,
                x0 + x + acak + geser(x),
                52 + baris * 10.5 + acak,
                2,
                'rgba(160,215,255,.85)'
              );
            }
          }
          const xt = lebar * 0.45;
          garis(c, x0 + xt, 36, x0 + xt, 186, 'rgba(255,225,77,.35)', 1, [3, 4]);
          bulat(c, x0 + xt + geser(xt), 110, 5.5, '#ffe14d');
          tulis(c, 'udara (gerak diperlambat 200 kali)', x0 + lebar / 2, 20, {
            ukuran: 12,
          });
          const gy = 275;
          const tg = 62;
          garis(c, x0, gy, x0 + lebar, gy, '#54648c', 1);
          c.beginPath();
          c.strokeStyle = '#4fd8cc';
          c.lineWidth = 2.5;
          for (let x = 0; x <= lebar; x += 1.5) {
            const y = gy - tg * amp * Math.cos(omega * t - k * x);
            if (x) c.lineTo(x0 + x, y);
            else c.moveTo(x0, y);
          }
          c.stroke();
          tulis(c, 'rapat', 28, gy - tg * 0.8, { ukuran: 12 });
          tulis(c, 'renggang', 30, gy + tg * 0.8, { ukuran: 12 });
          tulis(c, 'grafik tekanan udara', x0 + lebar / 2, 194, { ukuran: 12 });
          garis(c, x0, 346, x0 + pxm, 346, '#dce6ff', 2);
          garis(c, x0, 341, x0, 351, '#dce6ff', 2);
          garis(c, x0 + pxm, 341, x0 + pxm, 351, '#dce6ff', 2);
          tulis(c, '1 meter', x0 + pxm / 2, 336, { ukuran: 11 });
          ui.tulis(
            `Bergetar <span class="besar"><b>${fmt(
              f
            )} kali per detik</b></span> (${fmt(f)} Hz): nada ${
              f < 200 ? 'rendah' : f < 800 ? 'sedang' : 'tinggi'
            }.<br>Panjang gelombang = ${V_UDARA} ÷ ${fmt(f)} = <b>${fmt(
              V_UDARA / f,
              2
            )} meter</b>.`
          );
        },
      };
    },
  },

  // 10. Senar gitar
  {
    id: 'gitar',
    bab: 8,
    tab: 'Senar gitar',
    judul: 'Mengatur nada senar gitar',
    lead: 'Ubah panjang, kekencangan, dan tebal senar. Lalu petik.',
    tinggi: () => 260,
    coba: [
      'Petik, lalu kencangkan senar dan petik lagi.',
      'Pendekkan senar dari 64 cm menjadi 32 cm. Frekuensinya jadi berapa kali?',
      'Bandingkan senar tipis dan tebal.',
      'Petik pelan lalu kuat. Apakah nadanya berubah?',
    ],
    kenapa:
      '<p>Senar yang <b>pendek, kencang, dan tipis</b> bergetar lebih cepat, jadi nadanya tinggi. Senar yang panjang, kendur, dan tebal bergetar lebih lambat, jadi nadanya rendah.</p><p>Memetik lebih kuat membuat simpangan senar lebih besar. Bunyinya lebih <b>keras</b>, tetapi nadanya tetap.</p>',
    hukum: {
      nama: 'Hukum Mersenne untuk senar',
      rumus: 'f = 1 ÷ (2 × L) × √(T ÷ μ)',
      arti: 'f = frekuensi, L = panjang senar, T = tegangan (kekencangan) dalam newton, μ = massa setiap 1 meter senar. Jika L dijadikan setengah, f menjadi dua kali.',
    },
    sekitar:
      'Pemain gitar menekan senar untuk memendekkan bagian yang bergetar, dan memutar penala untuk mengencangkannya. Kecapi dan biola bekerja dengan cara serupa.',
    mulai(st, ui) {
      let L = 64;
      let T = 70;
      let tebal: 'tipis' | 'sedang' | 'tebal' = 'sedang';
      let petikan = 0.6;
      let waktuPetik = 0;
      let t = 0;
      const MU = { tipis: 0.0004, sedang: 0.0016, tebal: 0.006 };
      const f = () => Math.sqrt(T / MU[tebal]) / ((2 * L) / 100);
      ui.geser({
        label: 'Panjang senar',
        min: 30,
        max: 65,
        nilai: L,
        tampil: (v) => v + ' cm',
        ubah: (v) => {
          L = v;
        },
      });
      ui.geser({
        label: 'Kekencangan',
        min: 30,
        max: 90,
        nilai: T,
        tampil: (v) => v + ' newton',
        ubah: (v) => {
          T = v;
        },
      });
      ui.pilih({
        label: 'Tebal senar',
        nilai: tebal,
        opsi: [
          ['tipis', 'Tipis'],
          ['sedang', 'Sedang'],
          ['tebal', 'Tebal'],
        ],
        ubah: (v) => {
          tebal = v;
        },
      });
      ui.geser({
        label: 'Kuat petikan',
        min: 10,
        max: 100,
        nilai: 60,
        tampil: (v) => (v < 40 ? 'pelan' : v < 75 ? 'sedang' : 'kuat'),
        ubah: (v) => {
          petikan = v / 100;
        },
      });
      const petik = () => {
        waktuPetik = 2.5;
        const frek = f();
        const p = 0.2;
        const h: number[] = [];
        for (let n = 1; n <= 14; n++) h.push(Math.sin(n * Math.PI * p) / (n * n));
        Suara.diam();
        Suara.putar(
          Suara.gelombang(
            2,
            (s) =>
              h.reduce(
                (a, v, i) =>
                  a +
                  v *
                    Math.sin(2 * Math.PI * (i + 1) * frek * s) *
                    Math.exp(-s * (1.6 + 0.5 * i)),
                0
              ) * Math.min(1, s / 0.003)
          ),
          0.75 * petikan
        );
      };
      ui.tombol('Petik senar', petik, true);
      st.tarik({
        kena: (p) => (Math.abs(p.y - st.H / 2) < 40 ? 1 : null),
        geser: () => {
          if (waktuPetik < 2.2) petik();
        },
      });
      return {
        gambar(dt) {
          t += dt;
          waktuPetik = Math.max(0, waktuPetik - dt);
          const { c, W, H } = st;
          c.clearRect(0, 0, W, H);
          const panjang = ((W - 80) * L) / 65;
          const x0 = 40;
          const x1 = x0 + panjang;
          const y = H / 2;
          kotak(c, 16, y - 56, W - 32, 112, 40, '#8a4b1f');
          bulat(c, x0 + Math.min(panjang * 0.8, W - 150), y, 34, '#3a1d0a');
          const luruh = waktuPetik > 0 ? Math.exp(-(2.5 - waktuPetik) * 1.3) : 0;
          const A = 42 * petikan * luruh;
          const fase = ((2 * Math.PI * f()) / 100) * t;
          const lebar = { tipis: 1.5, sedang: 3, tebal: 5.5 }[tebal];
          [Math.cos(fase), 0.0].forEach((ayun, idx) => {
            if (idx === 1 && A < 1) return;
            c.beginPath();
            c.strokeStyle = idx ? 'rgba(255,240,200,.28)' : '#fff2c4';
            c.lineWidth = idx ? 1 : lebar;
            for (const tanda of idx ? [1, -1] : [1]) {
              for (let i = 0; i <= 60; i++) {
                const u = i / 60;
                const yy = y + (idx ? tanda : ayun) * A * Math.sin(Math.PI * u);
                if (i) c.lineTo(x0 + u * panjang, yy);
                else c.moveTo(x0, yy);
              }
            }
            c.stroke();
          });
          kotak(c, x0 - 7, y - 24, 8, 48, 2, '#e9e2d0');
          kotak(c, x1, y - 24, 8, 48, 2, '#e9e2d0');
          garis(c, x0, y + 78, x1, y + 78, '#dce6ff', 1.5);
          garis(c, x0, y + 72, x0, y + 84, '#dce6ff', 1.5);
          garis(c, x1, y + 72, x1, y + 84, '#dce6ff', 1.5);
          tulis(c, `${L} cm`, (x0 + x1) / 2, y + 94);
          tulis(c, 'sentuh senar untuk memetik', W / 2, 20, { ukuran: 12 });
          tulis(c, '(getaran diperlambat 100 kali)', W / 2, 38, { ukuran: 12 });
          const midi = Math.round(69 + 12 * Math.log2(f() / 440));
          const n = NADA[((midi % 12) + 12) % 12];
          ui.tulis(
            `Frekuensi: <span class="besar"><b>${fmt(
              f()
            )} Hz</b></span><br>Paling dekat dengan nada <b>${n[0]} (${
              n[1]
            })</b>.`
          );
        },
      };
    },
  },

  // 11. Jauh dan dekat
  {
    id: 'jarak',
    bab: 8,
    tab: 'Jauh dekat',
    judul: 'Menyebar ke segala arah',
    lead: 'Lonceng sekolah dibunyikan di tengah lapangan. Pindahkan temanmu ke mana saja.',
    tinggi: (W) => clamp(W * 0.8, 420, 480),
    coba: [
      'Tarik anak ke utara, selatan, timur, dan barat. Apakah selalu bisa mendengar?',
      'Bandingkan bunyi di jarak 4 m, 8 m, dan 16 m.',
      'Tekan "Dengarkan" dari dekat, lalu dari jauh.',
    ],
    kenapa:
      '<p>Getaran lonceng merambat <b>ke segala arah</b>, seperti bola yang makin lama makin besar.</p><p>Energi yang sama harus dibagi ke permukaan yang makin luas. Jadi setiap telinga yang jauh hanya menerima sedikit bagian. Karena itu bunyi terdengar makin lemah.</p><p>Bunyi yang keras juga menggetarkan gendang telinga lebih kuat. Jaga telingamu dari bunyi yang terlalu keras.</p>',
    hukum: {
      nama: 'Hukum kuadrat terbalik',
      rumus: 'intensitas sebanding dengan 1 ÷ jarak²',
      arti: 'Jarak 2 kali lebih jauh membuat intensitas tinggal 1/4. Dalam satuan desibel (dB), turun kira-kira 6 dB setiap jarak digandakan.',
    },
    sekitar:
      'Sirene ambulans makin keras saat mendekat. Bel sekolah terdengar lebih jelas di kelas yang dekat.',
    mulai(st, ui) {
      let r = 8;
      let arah = 0.3;
      let L1 = 90;
      let cincin: number[] = [];
      let jeda = 0;
      ui.pilih({
        label: 'Pukulan lonceng',
        nilai: 90,
        opsi: [
          [80, 'Pelan'],
          [90, 'Sedang'],
          [100, 'Kuat'],
        ],
        ubah: (v) => {
          L1 = Number(v);
        },
      });
      const gr = ui.geser({
        label: 'Jarak anak dari lonceng',
        min: 1,
        max: 32,
        step: 0.5,
        nilai: r,
        tampil: (v) => fmt(v, 1) + ' m',
        ubah: (v) => {
          r = v;
        },
      });
      ui.tombol(
        'Dengarkan lonceng',
        () => {
          Suara.diam();
          Suara.putar(
            Suara.lonceng(),
            (0.9 * Math.pow(10, (L1 - 100) / 20)) / r
          );
          cincin.push(0);
        },
        true
      );
      const geo = () => {
        const { W, H } = st;
        const pt = H - 150;
        return {
          cx: W / 2,
          cy: pt / 2,
          pt,
          pxm: Math.min(W / 2 - 24, pt / 2 - 14) / 16,
        };
      };
      const posisi = () => {
        const g = geo();
        return {
          x: clamp(g.cx + r * g.pxm * Math.cos(arah), 14, st.W - 14),
          y: clamp(g.cy + r * g.pxm * Math.sin(arah), 20, g.pt - 22),
        };
      };
      st.tarik({
        kena: (p) => {
          const q = posisi();
          return Math.hypot(p.x - q.x, p.y - q.y) < 34 ? 1 : null;
        },
        geser: (p) => {
          const g = geo();
          const x = clamp(p.x, 14, st.W - 14);
          const y = clamp(p.y, 20, g.pt - 22);
          arah = Math.atan2(y - g.cy, x - g.cx);
          r = clamp(
            Math.round((Math.hypot(x - g.cx, y - g.cy) / g.pxm) * 2) / 2,
            1,
            32
          );
          gr.atur(r);
        },
      });
      const level = (x: number) => L1 - 20 * Math.log10(x);
      return {
        gambar(dt) {
          const { c, W, H } = st;
          const g = geo();
          c.clearRect(0, 0, W, H);
          jeda -= dt;
          if (jeda <= 0) {
            cincin.push(0);
            jeda = 0.7;
          }
          c.save();
          c.beginPath();
          c.rect(0, 0, W, g.pt);
          c.clip();
          c.fillStyle = '#17372f';
          c.fillRect(0, 0, W, g.pt);
          cincin = cincin.map((x) => x + dt * 9).filter((x) => x < 45);
          cincin.forEach((x) => {
            c.strokeStyle = `rgba(110,240,225,${clamp(2.2 / (x + 1.6), 0, 0.95)})`;
            c.lineWidth = 3;
            c.beginPath();
            c.arc(g.cx, g.cy, x * g.pxm, 0, 7);
            c.stroke();
          });
          const q = posisi();
          garis(c, g.cx, g.cy, q.x, q.y, 'rgba(255,255,255,.45)', 1.5, [5, 5]);
          c.fillStyle = '#ffc23d';
          c.beginPath();
          c.moveTo(g.cx - 14, g.cy + 10);
          c.quadraticCurveTo(g.cx - 10, g.cy - 20, g.cx, g.cy - 18);
          c.quadraticCurveTo(g.cx + 10, g.cy - 20, g.cx + 14, g.cy + 10);
          c.fill();
          bulat(c, g.cx, g.cy + 13, 4, '#ffc23d');
          anak(c, q.x, q.y, 0.85, '#ff7a59');
          c.restore();
          tulis(c, 'lapangan dilihat dari atas', 90, 14, { ukuran: 11 });
          const x0 = 42;
          const x1 = W - 14;
          const y0 = H - 30;
          const y1 = g.pt + 18;
          const X = (d: number) => x0 + ((d - 1) / 31) * (x1 - x0);
          const Y = (v: number) => y0 - ((v - 40) / 62) * (y0 - y1);
          [40, 60, 80, 100].forEach((v) => {
            garis(c, x0, Y(v), x1, Y(v), '#2c395e', 1);
            tulis(c, `${v}`, x0 - 16, Y(v), { ukuran: 11 });
          });
          [1, 8, 16, 24, 32].forEach((d) =>
            tulis(c, `${d} m`, clamp(X(d), x0 + 8, x1 - 14), y0 + 16, {
              ukuran: 11,
            })
          );
          tulis(c, 'kuat bunyi (dB)', x0 + 6, g.pt + 8, {
            ukuran: 11,
            rata: 'left',
          });
          const kurva: Array<{ x: number; y: number }> = [];
          for (let d = 1; d <= 32; d += 0.25)
            kurva.push({ x: X(d), y: Y(level(d)) });
          jalur(c, kurva, '#4fd8cc', 2.5);
          bulat(c, X(r), Y(level(r)), 6, '#ff7a59');
          const v = level(r);
          const kata =
            v >= 85
              ? 'sangat keras, jangan lama-lama'
              : v >= 70
              ? 'keras'
              : v >= 55
              ? 'sedang'
              : 'pelan';
          ui.tulis(
            `Di jarak ${fmt(r, 1)} m: <span class="besar"><b>${fmt(
              v
            )} dB</b></span> (${kata}).<br>Kalau jaraknya dua kali (${fmt(
              r * 2,
              1
            )} m): ${fmt(
              level(r * 2)
            )} dB, intensitasnya tinggal seperempat.`
          );
        },
      };
    },
  },

  // 12. Medium perambatan
  {
    id: 'medium',
    bab: 8,
    tab: 'Padat, cair, gas',
    judul: 'Lomba bunyi: gas, cair, padat, dan hampa',
    lead: 'Bunyi berangkat bersamaan lewat empat jalur. Siapa yang sampai duluan?',
    tinggi: () => 400,
    coba: [
      'Tebak urutan pemenangnya, lalu tekan "Mulai lomba". Waktunya sama dengan waktu asli.',
      'Ubah jarak lintasan. Apakah urutannya berubah?',
      'Kenapa jalur hampa udara tidak pernah selesai?',
    ],
    kenapa:
      '<p>Bunyi <b>butuh perantara (medium)</b>. Getaran diteruskan dari satu partikel ke partikel di sebelahnya.</p><p>Di zat padat, partikel berdekatan dan saling mengikat kuat, sehingga dorongan cepat diteruskan. Di gas, partikel berjauhan, sehingga lebih lambat. Di ruang hampa tidak ada partikel, jadi bunyi tidak bisa lewat.</p><p>Karena itu astronaut di luar stasiun angkasa berbicara memakai <b>gelombang radio</b>.</p>',
    hukum: {
      nama: 'Cepat rambat bunyi',
      rumus: 'waktu = jarak ÷ cepat rambat',
      arti: 'Cepat rambat bergantung pada seberapa kaku zatnya dan seberapa rapat massanya. Zat padat dan air jauh lebih sulit dimampatkan daripada udara, sehingga bunyi lebih cepat di sana.',
    },
    sekitar:
      'Telepon kaleng (lewat benang), mendengar ketukan dengan telinga menempel di meja, dan mendengar batu beradu saat menyelam.',
    mulai(st, ui) {
      const jalurM = [
        { nama: 'Hampa udara', v: 0, warna: '#8b93ad' },
        { nama: 'Udara (gas)', v: 343, warna: '#8fd3ff' },
        { nama: 'Air (cair)', v: 1482, warna: '#4f8dff' },
        { nama: 'Besi (padat)', v: 5100, warna: '#ffb02e' },
      ];
      let D = 1000;
      let t = -1;
      ui.geser({
        label: 'Jarak lintasan',
        min: 100,
        max: 3000,
        step: 100,
        nilai: D,
        tampil: (v) => fmt(v) + ' m',
        ubah: (v) => {
          D = v;
          t = -1;
        },
      });
      ui.tombol(
        'Mulai lomba',
        () => {
          t = 0;
        },
        true
      );
      return {
        gambar(dt) {
          if (t >= 0) t += dt;
          const { c, W, H } = st;
          const x0 = 12;
          const panjang = W - 24;
          const th = H / 4;
          c.clearRect(0, 0, W, H);
          jalurM.forEach((m, i) => {
            const y = i * th;
            const atas = y + 28;
            const tinggi = th - 36;
            kotak(c, x0, atas, panjang, tinggi, 8, '#18234a');
            const jarak = t >= 0 ? m.v * t : 0;
            const px = x0 + clamp(jarak / D, 0, 1) * panjang;
            const bergerak = t >= 0 && m.v > 0 && jarak < D + D * 0.08;
            if (m.v > 0) {
              const sela = i === 1 ? 17 : i === 2 ? 11 : 9;
              const baris = i === 1 ? 3 : 4;
              for (let b = 0; b < baris; b++) {
                for (let k = 0, x = x0 + 6; x < x0 + panjang - 4; k++, x += sela) {
                  const acak = i === 3 ? 0 : i === 1 ? 5 : 2.5;
                  let xx = x + Math.sin(k * 33.1 + b * 71.7) * acak;
                  const yy =
                    atas +
                    ((b + 0.5) * tinggi) / baris +
                    Math.sin(k * 57.3 + b * 13.9) * acak * 0.8;
                  if (bergerak) {
                    const u = (xx - px) / 16;
                    xx += 9 * u * Math.exp(-u * u) * -1.6;
                  }
                  if (i === 3) {
                    garis(c, xx, yy, xx + sela, yy, 'rgba(255,176,46,.35)', 1);
                    if (b < baris - 1)
                      garis(
                        c,
                        xx,
                        yy,
                        xx,
                        yy + tinggi / baris,
                        'rgba(255,176,46,.35)',
                        1
                      );
                  }
                  bulat(c, xx, yy, 2.3, m.warna);
                }
              }
            } else {
              tulis(c, 'tidak ada partikel', x0 + panjang / 2, atas + tinggi / 2, {
                warna: '#8b93ad',
                ukuran: 12,
              });
            }
            if (bergerak) garis(c, px, atas, px, atas + tinggi, '#fff', 3);
            if (m.v === 0 && t >= 0) {
              bulat(
                c,
                x0 + 8,
                atas + tinggi / 2,
                7 + 3 * Math.sin(t * 30),
                '#fff'
              );
            }
            tulis(c, m.nama, x0, y + 16, {
              rata: 'left',
              warna: m.warna,
              ukuran: 14,
              tebal: 800,
            });
            let status = m.v ? `${fmt(m.v)} m/s` : 'bunyi tidak merambat';
            if (t >= 0 && m.v) {
              status =
                jarak >= D
                  ? `sampai dalam ${fmt(D / m.v, 2)} detik`
                  : `${fmt(t, 2)} detik...`;
            }
            tulis(c, status, x0 + panjang, y + 16, {
              rata: 'right',
              ukuran: 13,
            });
          });
          ui.tulis(
            `Jarak ${fmt(D)} m. Udara: <b>${fmt(D / 343, 2)} s</b>, air: <b>${fmt(
              D / 1482,
              2
            )} s</b>, besi: <b>${fmt(
              D / 5100,
              2
            )} s</b>, hampa udara: <b>tidak pernah sampai</b>.<br>Di air, bunyi sekitar ${fmt(
              1482 / 343,
              1
            )} kali lebih cepat daripada di udara.`
          );
        },
      };
    },
  },

  // 13. Gema dan gaung
  {
    id: 'gema',
    bab: 8,
    tab: 'Gema dan gaung',
    judul: 'Gema atau gaung?',
    lead: 'Berteriaklah ke arah dinding. Kapan pantulannya sampai kembali?',
    tinggi: () => 350,
    coba: [
      'Berdiri 10 m dari tembok, lalu tekan "Teriak".',
      'Jauhkan sampai 60 m, kemudian 170 m. Dengarkan bedanya.',
      'Ganti tembok dengan busa peredam.',
    ],
    kenapa:
      '<p>Bunyi yang mengenai permukaan keras akan <b>memantul</b>. Bunyi pantul harus pergi ke dinding lalu kembali, jadi menempuh <b>dua kali jarak</b>.</p><ul><li>Dinding sangat dekat: pantulan tiba kurang dari 0,1 detik, menyatu dengan suara asli.</li><li><b>Gaung:</b> pantulan datang saat kamu masih bicara, sehingga kata jadi tidak jelas.</li><li><b>Gema:</b> pantulan datang setelah kamu selesai bicara, sehingga terdengar jelas.</li></ul><p>Permukaan lunak menyerap bunyi, jadi pantulannya lemah.</p>',
    hukum: {
      nama: 'Waktu pantul bunyi',
      rumus: 'waktu = 2 × jarak ke dinding ÷ 343 m/s',
      arti: 'Bunyi pantul juga mengikuti hukum pemantulan, sama seperti cahaya: sudut datang = sudut pantul.',
    },
    sekitar: 'Gema di tebing atau lembah, gaung di aula kosong dan kamar mandi.',
    mulai(st, ui) {
      let d = 30;
      let kata: 'hai' | 'halo' = 'halo';
      let bahan = 'tembok';
      let t = -1;
      let lambat = false;
      const KATA: Record<
        'hai' | 'halo',
        { teks: Array<'ha' | 'lo' | 'hai'>; mulai: number[]; lama: number }
      > = {
        hai: { teks: ['hai'], mulai: [0], lama: 0.3 },
        halo: { teks: ['ha', 'lo'], mulai: [0, 0.45], lama: 0.77 },
      };
      ui.geser({
        label: 'Jarak ke dinding',
        min: 3,
        max: 200,
        nilai: d,
        tampil: (v) => v + ' m',
        ubah: (v) => {
          d = v;
          t = -1;
        },
      });
      ui.pilih({
        label: 'Teriakan',
        nilai: kata,
        opsi: [
          ['hai', '"Hai!"'],
          ['halo', '"Ha-lo!"'],
        ],
        ubah: (v) => {
          kata = v;
          t = -1;
        },
      });
      ui.daftar({
        label: 'Permukaan dinding',
        nilai: bahan,
        opsi: Object.entries(PERMUKAAN).map(([k, v]) => [k, v[0]]),
        ubah: (v) => {
          bahan = v;
          t = -1;
        },
      });
      ui.tombol(
        'Teriak',
        () => {
          t = 0;
          lambat = false;
          Suara.diam();
          const k = KATA[kata];
          const dt = (2 * d) / V_UDARA;
          const pantul =
            0.65 *
            Math.sqrt(1 - PERMUKAAN[bahan][1]) *
            clamp(Math.sqrt(30 / d), 0.45, 1);
          k.teks.forEach((s, i) => {
            const w = ucapan(s);
            Suara.putar(w, 0.9, k.mulai[i]);
            Suara.putar(
              w,
              0.9 * pantul * (bahan === 'busa' ? 0.55 : 1),
              k.mulai[i] + dt
            );
          });
        },
        true
      );
      ui.tombol('Lihat gerak lambat', () => {
        t = 0;
        lambat = true;
        Suara.diam();
      });
      return {
        gambar(dt) {
          const k = KATA[kata];
          const tunda = (2 * d) / V_UDARA;
          const akhir = tunda + k.lama;
          if (t >= 0) {
            t += dt * (lambat ? Math.min(1, akhir / 6) : 1);
            if (t > akhir + 0.1) t = akhir + 0.1;
          }
          const { c, W } = st;
          const [nama, serap] = PERMUKAAN[bahan];
          c.clearRect(0, 0, W, st.H);
          const xa = 36;
          const xw = xa + 70 + ((W - xa - 70 - 40) * d) / 200;
          const y = 100;
          garis(c, 0, y + 36, W, y + 36, '#54648c', 3);
          const warnaDinding: Record<string, string> = {
            batu: '#8d8478',
            tembok: '#c96f4a',
            kayu: '#9a6230',
            karpet: '#a24b76',
            busa: '#54607f',
          };
          kotak(c, xw, 20, 16, y + 16, 3, warnaDinding[bahan]);
          c.save();
          c.beginPath();
          c.rect(0, 0, xw, y + 36);
          c.clip();
          const pxm = (xw - xa) / d;
          if (t >= 0) {
            k.mulai.forEach((m) => {
              for (let u = 0; u < 3; u++) {
                const s = V_UDARA * (t - m - u * 0.07);
                if (s <= 0) continue;
                if (s <= d) {
                  c.strokeStyle = 'rgba(110,240,225,.9)';
                  c.lineWidth = 3;
                  c.beginPath();
                  c.arc(xa, y, s * pxm, -0.7, 0.7);
                  c.stroke();
                } else if (s <= 2 * d) {
                  c.strokeStyle = `rgba(255,150,90,${0.15 + 0.8 * (1 - serap)})`;
                  c.lineWidth = 3;
                  c.beginPath();
                  c.arc(
                    xw + (xw - xa),
                    y,
                    s * pxm,
                    Math.PI - 0.7,
                    Math.PI + 0.7
                  );
                  c.stroke();
                }
              }
            });
          }
          c.restore();
          anak(c, xa - 8, y, 1, '#ff7a59');
          tulis(c, `${d} m`, (xa + xw) / 2, y + 52);
          tulis(c, nama, clamp(xw, 50, W - 44), 10, { ukuran: 12 });
          const skala = Math.max(2, akhir * 1.08);
          const X = (s: number) => 78 + (s / skala) * (W - 92);
          (
            [
              ['Suara asli', 0, 205, '#4fd8cc', 1],
              ['Pantulan', tunda, 255, '#ff965a', 0.35 + 0.65 * (1 - serap)],
            ] as Array<[string, number, number, string, number]>
          ).forEach(([n, geser, yy, warna, alfa]) => {
            tulis(c, n, 8, yy + 14, { rata: 'left', ukuran: 12 });
            kotak(c, 78, yy, W - 92, 28, 6, '#18234a');
            k.teks.forEach((s, i) => {
              const mulai = geser + k.mulai[i];
              c.globalAlpha = alfa;
              kotak(
                c,
                X(mulai),
                yy + 3,
                Math.max(4, (0.32 / skala) * (W - 92)),
                22,
                5,
                warna
              );
              c.globalAlpha = 1;
              tulis(c, s, X(mulai + 0.16), yy + 14, {
                warna: '#06122b',
                ukuran: 12,
                tebal: 800,
              });
            });
          });
          for (let s = 0; s <= skala + 1e-9; s += skala > 1.4 ? 0.5 : 0.25) {
            garis(c, X(s), 290, X(s), 296, '#8fa3d1', 1);
            tulis(
              c,
              fmt(s, s % 1 ? ((s * 10) % 1 ? 2 : 1) : 0),
              X(s),
              308,
              { ukuran: 11 }
            );
          }
          tulis(c, 'waktu (detik)', W / 2, 332, { ukuran: 12 });
          if (t >= 0) garis(c, X(Math.min(t, skala)), 198, X(Math.min(t, skala)), 290, '#fff', 2);
          const jenis =
            tunda < 0.1
              ? [
                  'Menyatu',
                  'Otak belum bisa membedakan pantulan dari suara asli.',
                ]
              : tunda < k.lama
              ? ['Gaung', 'Pantulan menimpa suara asli, jadi kurang jelas.']
              : ['Gema', 'Pantulan terdengar jelas setelah suara asli selesai.'];
          ui.tulis(
            `Pantulan tiba setelah 2 × ${d} ÷ ${V_UDARA} = <b>${fmt(
              tunda,
              2
            )} detik</b>: <span class="besar"><b>${jenis[0]}</b></span><br>${
              jenis[1]
            } ${nama} memantulkan kira-kira ${fmt(
              (1 - serap) * 100
            )}% energi bunyi.`
          );
        },
      };
    },
  },

  // 14. Meredam bunyi
  {
    id: 'redam',
    bab: 8,
    tab: 'Meredam bunyi',
    judul: 'Membuat ruangan tidak bergaung',
    lead: 'Kamar 5 m × 4 m dengan tinggi 3 m ini masih kosong. Isi dengan benda lunak, lalu tepuk tangan.',
    tinggi: (W) => clamp(W * 0.62, 340, 420),
    coba: [
      'Tepuk tangan di kamar kosong.',
      'Tambahkan karpet, gorden, sofa, dan busa satu per satu. Tepuk lagi.',
      'Apa saranmu untuk studio musik yang ingin suaranya tidak bergaung?',
    ],
    kenapa:
      '<p>Di kamar kosong, bunyi memantul berkali-kali di permukaan keras dan lama hilangnya.</p><p>Benda lunak dan berpori seperti busa, karpet, dan kain menjebak getaran udara di sela-selanya. Sebagian energi bunyi diubah menjadi sedikit panas, sehingga pantulannya cepat melemah.</p><p>Catatan: busa mengurangi gaung <b>di dalam</b> ruangan. Agar bunyi tidak tembus ke rumah tetangga, dindingnya juga perlu tebal, berat, dan rapat.</p>',
    hukum: {
      nama: 'Rumus Sabine',
      rumus: 'waktu gaung = 0,161 × volume ruang ÷ total serapan',
      arti: 'Waktu gaung adalah lamanya bunyi melemah sampai 60 dB (hampir tak terdengar). Makin banyak permukaan yang menyerap, makin singkat gaungnya.',
    },
    sekitar:
      'Karpet dan dinding berbusa di bioskop, studio rekaman, dan ruang kelas yang penuh perabot terasa lebih tenang daripada aula kosong.',
    mulai(st, ui) {
      let karpet = false;
      let gorden = false;
      let sofa = false;
      let busa = 0;
      let t = -1;
      const V = 60;
      const serapan = () => {
        const dinding = (busa / 100) * 0.7 + (1 - busa / 100) * 0.03;
        let A = 54 * dinding + 20 * (karpet ? 0.35 : 0.01) + 20 * 0.05;
        if (gorden) A += 8 * Math.max(0, 0.55 - dinding);
        if (sofa) A += 6;
        return A;
      };
      const T60 = () => (0.161 * V) / serapan();
      ui.saklar({
        label: 'Karpet',
        ubah: (v) => {
          karpet = v;
          t = -1;
        },
      });
      ui.saklar({
        label: 'Gorden tebal',
        ubah: (v) => {
          gorden = v;
          t = -1;
        },
      });
      ui.saklar({
        label: 'Sofa dan kasur',
        ubah: (v) => {
          sofa = v;
          t = -1;
        },
      });
      ui.geser({
        label: 'Dinding dilapisi busa',
        min: 0,
        max: 100,
        step: 10,
        nilai: 0,
        tampil: (v) => v + '%',
        ubah: (v) => {
          busa = v;
          t = -1;
        },
      });
      ui.tombol(
        'Tepuk tangan',
        () => {
          t = 0;
          Suara.diam();
          const a = Suara.ambil();
          if (!a) return;
          const T = T60();
          const tepuk = Suara.gelombang(
            0.06,
            (s) => (Math.random() * 2 - 1) * Math.exp(-s / 0.008)
          );
          Suara.putar(tepuk, 0.8);
          const ir = Suara.gelombang(
            Math.min(T * 1.1, 4.5),
            (s) => (Math.random() * 2 - 1) * Math.pow(10, (-3 * s) / T)
          );
          const buf = a.createBuffer(1, ir.length, a.sampleRate);
          buf.getChannelData(0).set(ir);
          const ruang = a.createConvolver();
          const g = a.createGain();
          ruang.buffer = buf;
          g.gain.value = 0.55 * Math.min(1, 0.35 + T / 3);
          ruang.connect(g);
          g.connect(a.destination);
          Suara.putar(tepuk, 1, 0.02, ruang);
        },
        true
      );
      return {
        gambar(dt) {
          if (t >= 0) t += dt;
          const { c, W, H } = st;
          c.clearRect(0, 0, W, H);
          const s = Math.min((W - 40) / 5, (H - 150) / 4);
          const rw = 5 * s;
          const rh = 4 * s;
          const x0 = (W - rw) / 2;
          const y0 = 14;
          c.fillStyle = '#c9b48f';
          c.fillRect(x0, y0, rw, rh);
          if (karpet)
            kotak(c, x0 + rw * 0.1, y0 + rh * 0.12, rw * 0.8, rh * 0.76, 10, '#a24b76');
          if (sofa) {
            kotak(c, x0 + rw * 0.08, y0 + rh * 0.7, rw * 0.34, rh * 0.2, 8, '#3d6fb8');
            kotak(c, x0 + rw * 0.68, y0 + rh * 0.1, rw * 0.22, rh * 0.42, 8, '#e9edf5');
            tulis(c, 'sofa', x0 + rw * 0.25, y0 + rh * 0.8);
            tulis(c, 'kasur', x0 + rw * 0.79, y0 + rh * 0.31, {
              warna: '#152440',
            });
          }
          c.strokeStyle = '#8d5a46';
          c.lineWidth = 7;
          c.strokeRect(x0, y0, rw, rh);
          const keliling = 2 * (rw + rh);
          let sisa = (keliling * busa) / 100;
          const sudut: Array<[number, number]> = [
            [x0, y0],
            [x0 + rw, y0],
            [x0 + rw, y0 + rh],
            [x0, y0 + rh],
            [x0, y0],
          ];
          for (let i = 0; i < 4 && sisa > 0; i++) {
            const [a1, b1] = sudut[i];
            const [a2, b2] = sudut[i + 1];
            const L = Math.hypot(a2 - a1, b2 - b1);
            const u = Math.min(1, sisa / L);
            garis(
              c,
              a1,
              b1,
              a1 + (a2 - a1) * u,
              b1 + (b2 - b1) * u,
              '#39445f',
              10,
              [9, 3]
            );
            sisa -= L;
          }
          if (gorden) {
            garis(
              c,
              x0 + rw * 0.3,
              y0 + 7,
              x0 + rw * 0.7,
              y0 + 7,
              '#6a3fb5',
              9,
              [5, 2]
            );
            tulis(c, 'gorden', x0 + rw * 0.5, y0 + 22, {
              warna: '#152440',
              ukuran: 11,
            });
          }
          const px = x0 + rw * 0.38;
          const py = y0 + rh * 0.45;
          const T = T60();
          anak(c, px, py, 0.85, '#ff7a59');
          if (t >= 0) {
            const nyata = t / 100;
            const energi = Math.pow(10, (-6 * nyata) / T);
            if (energi > 2e-4) {
              const lipat = (v: number, L: number) => {
                const m = ((v % (2 * L)) + 2 * L) % (2 * L);
                return m > L ? 2 * L - m : m;
              };
              for (let i = 0; i < 40; i++) {
                const a = (i / 40) * 2 * Math.PI;
                const jauh = V_UDARA * nyata * s;
                const x = x0 + lipat(px - x0 + Math.cos(a) * jauh, rw);
                const y = y0 + lipat(py - y0 + Math.sin(a) * jauh, rh);
                bulat(c, x, y, 3.6, `rgba(0,92,110,${Math.pow(energi, 0.22)})`);
              }
            }
          }
          const gx = 44;
          const gw = W - 60;
          const gt = y0 + rh + 26;
          const gh = H - gt - 28;
          const maks = 4;
          garis(c, gx, gt + gh, gx + gw, gt + gh, '#54648c', 1);
          garis(c, gx, gt, gx, gt + gh, '#54648c', 1);
          c.fillStyle = 'rgba(79,216,204,.3)';
          c.beginPath();
          c.moveTo(gx, gt + gh);
          c.lineTo(gx, gt);
          c.lineTo(
            gx + (Math.min(T, maks) / maks) * gw,
            T > maks ? gt + (gh * maks) / T : gt + gh
          );
          c.lineTo(gx + (Math.min(T, maks) / maks) * gw, gt + gh);
          c.fill();
          for (let d = 0; d <= maks; d++)
            tulis(
              c,
              `${d} s`,
              gx + (d / maks) * gw - (d === maks ? 8 : 0),
              gt + gh + 14,
              { ukuran: 11 }
            );
          tulis(c, 'kuat', 22, gt + 8, { ukuran: 11 });
          tulis(c, 'kuat bunyi yang tersisa', gx + gw, gt - 4, {
            ukuran: 11,
            rata: 'right',
          });
          if (t >= 0 && t < maks)
            garis(c, gx + (t / maks) * gw, gt, gx + (t / maks) * gw, gt + gh, '#fff', 2);
          ui.tulis(
            `Total serapan ${fmt(serapan(), 1)} m². Waktu gaung = 0,161 × ${V} ÷ ${fmt(
              serapan(),
              1
            )} = <span class="besar"><b>${fmt(T, 1)} detik</b></span><br>${
              T > 1.5
                ? 'Sangat bergaung: ucapan sulit dimengerti.'
                : T > 0.6
                ? 'Masih sedikit bergaung.'
                : 'Jernih: bunyi pantul cepat hilang.'
            }`
          );
        },
      };
    },
  },

  // 15. Ekolokasi
  {
    id: 'ekolokasi',
    bab: 8,
    tab: 'Ekolokasi',
    judul: 'Mengukur laut dengan pantulan bunyi',
    lead: 'Dasar laut ini gelap dan belum dipetakan. Gerakkan kapal dan kirim bunyi untuk menemukannya.',
    tinggi: (W) => clamp(W * 0.62, 340, 440),
    coba: [
      'Tekan "Kirim bunyi" dan hitung waktunya.',
      'Pindahkan kapal, kirim lagi. Kumpulkan titik sampai bentuk dasar laut terlihat.',
      'Hitung sendiri kedalamannya, lalu cocokkan dengan jawaban.',
    ],
    kenapa:
      '<p>Kapal mengirim bunyi ke bawah. Bunyi memantul di dasar laut dan kembali ke kapal. Makin lama pantulannya kembali, makin dalam lautnya.</p><p>Kelelawar dan lumba-lumba melakukan hal serupa untuk mencari makan dan menghindari rintangan. Ini disebut <b>ekolokasi</b>.</p>',
    hukum: {
      nama: 'Pengukuran dengan bunyi pantul (sonar)',
      rumus: 'kedalaman = 1.500 m/s × waktu ÷ 2',
      arti: 'Dibagi 2 karena bunyi menempuh perjalanan pergi dan pulang. Cepat rambat bunyi di air laut sekitar 1.500 m/s.',
    },
    sekitar:
      'Alat pengukur kedalaman laut (fathometer atau sonar) dan USG di rumah sakit untuk melihat bagian dalam tubuh.',
    mulai(st, ui) {
      let x = 0.3;
      let t = -1;
      let asal = 0;
      let titik: Array<{ u: number; d: number; t: number }> = [];
      let buka = false;
      let hasil: { u: number; d: number; t: number } | null = null;
      const dalam = (u: number) =>
        clamp(1650 + 750 * Math.sin(7.3 * u + 0.6) + 420 * Math.sin(17 * u), 300, 2900);
      const g = ui.geser({
        label: 'Posisi kapal',
        min: 5,
        max: 95,
        nilai: 30,
        tampil: () => '',
        ubah: (v) => {
          x = v / 100;
        },
      });
      const bip = (tunda: number, kuat: number) =>
        Suara.putar(
          Suara.gelombang(
            0.18,
            (s) =>
              Math.sin(2 * Math.PI * 1100 * s) *
              Math.exp(-s / 0.06) *
              Math.min(1, s / 0.004)
          ),
          kuat,
          tunda
        );
      ui.tombol(
        'Kirim bunyi',
        () => {
          if (t >= 0) return;
          t = 0;
          asal = x;
          hasil = null;
          Suara.diam();
          bip(0, 0.35);
          bip((2 * dalam(x)) / 1500, 0.14);
        },
        true
      );
      const tb = ui.tombol('Tampilkan dasar laut', () => {
        buka = !buka;
        tb.textContent = buka ? 'Sembunyikan dasar laut' : 'Tampilkan dasar laut';
      });
      ui.tombol('Hapus titik', () => {
        titik = [];
        hasil = null;
        t = -1;
      });
      const permukaan = 64;
      st.tarik({
        kena: (p) =>
          p.y < permukaan + 30 && Math.abs(p.x - x * st.W) < 50 ? 1 : null,
        geser: (p) => {
          x = clamp(p.x / st.W, 0.05, 0.95);
          g.atur(Math.round(x * 100));
        },
      });
      return {
        gambar(dt) {
          const { c, W, H } = st;
          const Y = (m: number) => permukaan + (m / 3000) * (H - permukaan - 14);
          if (t >= 0) {
            t += dt;
            const total = (2 * dalam(asal)) / 1500;
            if (t >= total) {
              hasil = { u: asal, d: dalam(asal), t: total };
              titik.push(hasil);
              t = -1;
            }
          }
          c.clearRect(0, 0, W, H);
          const laut = c.createLinearGradient(0, permukaan, 0, H);
          laut.addColorStop(0, '#1769a8');
          laut.addColorStop(1, '#071637');
          c.fillStyle = laut;
          c.fillRect(0, permukaan, W, H - permukaan);
          if (buka) {
            c.fillStyle = '#8a7350';
            c.beginPath();
            c.moveTo(0, H);
            for (let i = 0; i <= 100; i++)
              c.lineTo((i / 100) * W, Y(dalam(i / 100)));
            c.lineTo(W, H);
            c.fill();
          }
          [1000, 2000, 3000].forEach((m) => {
            garis(c, 0, Y(m), W, Y(m), 'rgba(255,255,255,.16)', 1, [3, 6]);
            tulis(c, `${fmt(m)} m`, 8, Y(m) - 8, {
              rata: 'left',
              ukuran: 11,
            });
          });
          titik.forEach((p) => {
            bulat(c, p.u * W, Y(p.d), 5, '#ffe14d');
            tulis(c, fmt(p.d), p.u * W, Y(p.d) - 12, {
              ukuran: 11,
              warna: '#ffe14d',
            });
          });
          if (t >= 0) {
            const total = (2 * dalam(asal)) / 1500;
            const turun = t < total / 2;
            const jauh = 1500 * t;
            const m = turun ? jauh : 2 * dalam(asal) - jauh;
            c.strokeStyle = turun ? '#7ff5e8' : '#ffa25e';
            c.lineWidth = 3;
            for (let k = 0; k < 3; k++) {
              const yy = Y(m) + (turun ? -k * 10 : k * 10);
              if (yy < permukaan) continue;
              c.beginPath();
              c.arc(
                asal * W,
                yy + (turun ? -22 : 22),
                22 + k * 3,
                turun ? 0.9 : 4.04,
                turun ? 2.24 : 5.38
              );
              c.stroke();
            }
          }
          const sx = x * W;
          c.fillStyle = '#e8590c';
          c.beginPath();
          c.moveTo(sx - 36, permukaan - 14);
          c.lineTo(sx + 36, permukaan - 14);
          c.lineTo(sx + 24, permukaan + 6);
          c.lineTo(sx - 24, permukaan + 6);
          c.fill();
          kotak(c, sx - 14, permukaan - 30, 28, 17, 3, '#e9edf5');
          kotak(c, sx - 3, permukaan - 42, 6, 13, 1, '#9aa8cc');
          tulis(c, 'tarik kapalnya', W - 56, 16, { ukuran: 11 });
          if (t >= 0)
            ui.tulis(
              `Bunyi sedang berjalan... <span class="besar"><b>${fmt(
                t,
                2
              )} detik</b></span>`
            );
          else if (hasil)
            ui.tulis(
              `Pantulan kembali setelah <span class="besar"><b>${fmt(
                hasil.t,
                2
              )} detik</b></span><br>Kedalaman = 1.500 × ${fmt(
                hasil.t,
                2
              )} ÷ 2 = <b>${fmt(hasil.d)} m</b>. Titik terkumpul: ${
                titik.length
              }.`
            );
          else
            ui.tulis(
              'Tekan "Kirim bunyi" untuk mengukur kedalaman tepat di bawah kapal.'
            );
        },
      };
    },
  },
];
