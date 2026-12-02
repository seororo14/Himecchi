import {
  bulat,
  clamp,
  fmt,
  garis,
  kotak,
  panah,
  SimDefinition,
  tulis,
} from './simCanvasUtils';

export const SIMS_BAB2: SimDefinition[] = [
  {
    id: 'alur_ekonomi',
    bab: 2,
    tab: 'Rantai Kegiatan Ekonomi',
    judul: 'Alur Kegiatan Ekonomi: Produksi → Distribusi → Konsumsi',
    lead: 'Amati perjalanan barang dari produsen (petani/pengrajin kayu), melalui distributor (Pasar Terapung/truk), hingga konsumen & pemerintah.',
    tinggi: (W) => clamp(W * 0.54, 290, 390),
    coba: [
      'Pilih skenario "Normal Lancar" dan amati kecepatan aliran barang dari hulu ke hilir.',
      'Uji skenario "Jalan Rusak (Hambatan Distribusi)" dan "SDA Rusak (Gagal Produksi)" untuk melihat dampaknya ke harga pasar!',
    ],
    kenapa:
      '<ul><li><b>Produksi</b>: Membuat barang atau jasa (pengrajin meja kursi kayu, dokter/guru produksi jasa).</li><li><b>Distribusi</b>: Menyalurkan barang dari produsen ke konsumen.</li><li><b>Konsumsi</b>: Memakai/menghabiskan nilai barang (termasuk pemerintah membeli ATK &amp; komputer).</li></ul>',
    hukum: {
      nama: 'Siklus 3 Tahapan Kegiatan Ekonomi',
      rumus: 'Produksi (Membuat) → Distribusi (Menyalurkan) → Konsumsi (Memakai)',
      arti: 'Jika produksi terhenti atau distribusi terhambat, barang menjadi langka dan harga di konsumen naik.',
    },
    sekitar:
      'Pasar Terapung Lok Baintan di Sungai Martapura memakai perahu jukung sebagai sarana distribusi unik di Kalimantan Selatan.',
    mulai: (st, ui) => {
      let skenario: 'lancar' | 'jalan_rusak' | 'sda_rusak' = 'lancar';
      let t = 0;

      ui.pilih({
        label: 'Kondisi Rantai Ekonomi',
        opsi: [
          ['lancar', 'Normal Lancar'],
          ['jalan_rusak', 'Hambatan Distribusi (Jalan Rusak)'],
          ['sda_rusak', 'Kerusakan SDA (Bahan Baku Habis)'],
        ],
        nilai: skenario,
        ubah: (v) => (skenario = v),
      });

      return {
        gambar: (dt) => {
          t += dt;
          const { c, W, H } = st;
          c.fillStyle = '#0F172A';
          c.fillRect(0, 0, W, H);

          const nodes = [
            { x: W * 0.17, y: H * 0.45, title: '1. PRODUKSI', sub: 'Pengrajin / Petani / Jasa', color: skenario === 'sda_rusak' ? '#EF4444' : '#10B981' },
            { x: W * 0.5, y: H * 0.45, title: '2. DISTRIBUSI', sub: 'Jukung / Truk / Pasar', color: skenario === 'jalan_rusak' ? '#F59E0B' : '#0EA5E9' },
            { x: W * 0.83, y: H * 0.45, title: '3. KONSUMEN', sub: 'Warga & Pemerintah', color: '#8B5CF6' },
          ];

          // Panah antar tahapan
          panah(c, nodes[0].x + 58, nodes[0].y, nodes[1].x - 58, nodes[1].y, '#64748B', 4);
          panah(c, nodes[1].x + 58, nodes[1].y, nodes[2].x - 58, nodes[2].y, '#64748B', 4);

          // Partikel barang mengalir
          const speed = skenario === 'lancar' ? 0.35 : skenario === 'jalan_rusak' ? 0.08 : 0;
          if (speed > 0) {
            for (let i = 0; i < 6; i++) {
              const frac = ((t * speed + i / 6) % 1);
              const px = nodes[0].x + (nodes[2].x - nodes[0].x) * frac;
              bulat(c, px, nodes[0].y - 26, 6, '#FACC15');
            }
          } else {
            tulis(c, 'PASOKAN TERHENTI!', W * 0.33, nodes[0].y - 30, {
              ukuran: 12,
              warna: '#FCA5A5',
              tebal: 800,
            });
          }

          if (skenario === 'jalan_rusak') {
            tulis(c, 'Ongkos Logistik Melonjak!', W * 0.5, nodes[0].y - 34, {
              ukuran: 12,
              warna: '#FDE68A',
              tebal: 800,
            });
          }

          nodes.forEach((n) => {
            kotak(c, n.x - 62, n.y - 42, 124, 84, 12, '#1E293B');
            kotak(c, n.x - 62, n.y - 42, 124, 10, 4, n.color);
            tulis(c, n.title, n.x, n.y - 8, { ukuran: 12.5, warna: '#F8FAFC', tebal: 800 });
            tulis(c, n.sub, n.x, n.y + 16, { ukuran: 10, warna: '#CBD5E1' });
          });

          // Residu konsumsi di bawah
          kotak(c, W * 0.2, H * 0.76, W * 0.6, 40, 10, '#1E293B');
          tulis(c, 'Residu Konsumsi → Sampah Hasil Konsumsi (Wajib Dikelola 3R!)', W / 2, H * 0.76 + 20, {
            ukuran: 11,
            warna: '#FDBA74',
            tebal: 700,
          });

          if (skenario === 'lancar') {
            ui.tulis(
              `<div class="besar"><b>Status: Ekonomi Lancar</b> • Stok Barang: <b>Cukup & Harga Stabil</b></div>` +
                `<div>Produsen menghasilkan barang/jasa, distributor menyalurkan tepat waktu, dan konsumen memanfaatkannya.</div>`
            );
          } else if (skenario === 'jalan_rusak') {
            ui.tulis(
              `<div class="besar"><b>Status: Hambatan Distribusi</b> • Ongkos Kirim: <b>Melonjak (+85%)</b></div>` +
                `<div>Seperti kasus jalan rusak Berau–Bulungan, barang terlambat tiba sehingga stok menipis dan harga naik.</div>`
            );
          } else {
            ui.tulis(
              `<div class="besar"><b>Status: Gagal Produksi (SDA Rusak)</b> • Pasokan: <b>Terhenti</b></div>` +
                `<div>Kebakaran hutan rotan atau laut tercemar membuat pengrajin dan nelayan tidak bisa berproduksi.</div>`
            );
          }
        },
      };
    },
  },
  {
    id: 'piramida_kebutuhan',
    bab: 2,
    tab: 'Piramida Kebutuhan',
    judul: 'Skala Prioritas: Kebutuhan Primer, Sekunder & Tersier',
    lead: 'Atur pembagian anggaran uang bulanan untuk kebutuhan primer, sekunder, dan tersier agar kehidupan keluarga tetap seimbang.',
    tinggi: (W) => clamp(W * 0.54, 290, 380),
    coba: [
      'Coba naikkan porsi Tersier (liburan mewah/perhiasan) hingga tinggi sambil menurunkan Primer (pangan/rumah) dan amati peringatannya.',
      'Temukan kombinasi sehat di mana Primer >= 55% sehingga kebutuhan pokok terpenuhi.',
    ],
    kenapa:
      '<ul><li><b>Primer</b>: Pangan, sandang, papan — wajib dipenuhi lebih dulu.</li><li><b>Sekunder</b>: Pelengkap aktivitas (HP, motor, TV).</li><li><b>Tersier</b>: Barang mewah/rekreasi mahal setelah primer &amp; sekunder aman.</li></ul>',
    hukum: {
      nama: 'Urutan Piramida Kebutuhan Manusia',
      rumus: '1. Primer (Pokok)  →  2. Sekunder (Pelengkap)  →  3. Tersier (Mewah)',
      arti: 'Membedakan kebutuhan dari keinginan membantu kita menjadi konsumen yang cerdas.',
    },
    sekitar:
      'Membeli makanan bergizi dan seragam sekolah adalah kebutuhan primer/pokok pelajar sebelum membeli mainan atau gawai baru.',
    mulai: (st, ui) => {
      let pPrimer = 60;
      let pSekunder = 25;

      ui.geser({
        label: 'Porsi Kebutuhan Primer',
        min: 10,
        max: 80,
        step: 5,
        nilai: pPrimer,
        tampil: (v) => `${v}%`,
        ubah: (v) => {
          pPrimer = v;
          if (pPrimer + pSekunder > 95) pSekunder = Math.max(5, 95 - pPrimer);
        },
      });

      ui.geser({
        label: 'Porsi Kebutuhan Sekunder',
        min: 5,
        max: 60,
        step: 5,
        nilai: pSekunder,
        tampil: (v) => `${v}%`,
        ubah: (v) => {
          pSekunder = Math.min(v, 95 - pPrimer);
        },
      });

      return {
        gambar: () => {
          const { c, W, H } = st;
          const pTersier = Math.max(0, 100 - pPrimer - pSekunder);
          c.fillStyle = '#0F172A';
          c.fillRect(0, 0, W, H);

          const cx = W * 0.36;
          // Piramida 3 tingkat
          // Tersier (atas)
          c.fillStyle = '#A855F7';
          c.beginPath();
          c.moveTo(cx, 30);
          c.lineTo(cx + 58, 105);
          c.lineTo(cx - 58, 105);
          c.closePath();
          c.fill();
          tulis(c, `Tersier (${pTersier}%)`, cx, 82, { ukuran: 11, warna: '#FFF', tebal: 800 });

          // Sekunder (tengah)
          c.fillStyle = '#0EA5E9';
          c.beginPath();
          c.moveTo(cx - 60, 110);
          c.lineTo(cx + 60, 110);
          c.lineTo(cx + 106, 195);
          c.lineTo(cx - 106, 195);
          c.closePath();
          c.fill();
          tulis(c, `Sekunder (${pSekunder}%): HP, Motor, TV`, cx, 152, { ukuran: 11.5, warna: '#FFF', tebal: 800 });

          // Primer (bawah)
          c.fillStyle = '#10B981';
          c.beginPath();
          c.moveTo(cx - 108, 200);
          c.lineTo(cx + 108, 200);
          c.lineTo(cx + 158, 295);
          c.lineTo(cx - 158, 295);
          c.closePath();
          c.fill();
          tulis(c, `PRIMER (${pPrimer}%): Pangan, Sandang, Papan`, cx, 248, { ukuran: 12.5, warna: '#FFF', tebal: 800 });

          // Panel Evaluasi kanan
          const px = W * 0.68;
          const seimbang = pPrimer >= 50 && pTersier <= 25;
          kotak(c, px, 45, W * 0.28, 230, 14, '#1E293B');
          tulis(c, 'Status Prioritas', px + W * 0.14, 72, { ukuran: 13, warna: '#F8FAFC', tebal: 800 });
          bulat(c, px + W * 0.14, 130, 36, seimbang ? '#10B981' : '#F43F5E');
          tulis(c, seimbang ? 'SEHAT' : 'BOROS', px + W * 0.14, 130, { ukuran: 14, warna: '#FFF', tebal: 800 });
          tulis(
            c,
            seimbang ? 'Kebutuhan pokok aman!' : 'Primer kurang / Tersier berlebih!',
            px + W * 0.14,
            195,
            { ukuran: 11, warna: seimbang ? '#6EE7B7' : '#FDA4AF', tebal: 700 }
          );
          tulis(c, `Primer ${pPrimer}% • Sek ${pSekunder}% • Ter ${pTersier}%`, px + W * 0.14, 224, {
            ukuran: 10.5,
            warna: '#CBD5E1',
          });

          ui.tulis(
            `<div class="besar"><b>Alokasi:</b> Primer <b>${pPrimer}%</b> • Sekunder <b>${pSekunder}%</b> • Tersier <b>${pTersier}%</b></div>` +
              `<div>${
                seimbang
                  ? 'Bagus! Kebutuhan pokok pangan-sandang-papan terpenuhi lebih dulu sebelum membeli barang mewah.'
                  : 'Hati-hati! Mengutamakan barang tersier saat kebutuhan primer masih kurang dapat mengganggu kesejahteraan keluarga.'
              }</div>`
          );
        },
      };
    },
  },
  {
    id: 'faktor_ekonomi',
    bab: 2,
    tab: '4 Faktor Ekonomi Daerah',
    judul: 'Simulator 4 Pilar Ekonomi Daerah (SDA, SDM, Sarana, Teknologi)',
    lead: 'Uji mengapa daerah kaya SDA tetap butuh SDM terampil, jalan/pelabuhan memadai, dan teknologi (padi 70 hari & internet UMKM).',
    tinggi: (W) => clamp(W * 0.56, 300, 400),
    coba: [
      'Coba buat SDA = 95% tetapi turunkan SDM dan Sarana Prasarana menjadi 20%, lalu lihat pertumbuhan ekonomi daerah!',
      'Naikkan keempat faktor bersama-sama untuk memaksimalkan indeks kemajuan daerah.',
    ],
    kenapa:
      '<ul><li><b>SDA</b>: Tanah subur, hasil tambang timah, pegunungan teh.</li><li><b>SDM</b>: Pendidikan &amp; keterampilan warga.</li><li><b>Sarana Prasarana</b>: Jalan mulus, pelabuhan, listrik stabil.</li><li><b>Teknologi</b>: Mesin otomatis, bibit padi unggul 70 hari Purbalingga, internet cepat UMKM desa.</li></ul>',
    hukum: {
      nama: 'Sinergi 4 Faktor Ekonomi Daerah',
      rumus: 'Kemajuan = SDA × SDM × Infrastruktur × Teknologi',
      arti: 'Jika salah satu pilar sangat rendah (misal SDM atau jalan rusak), keseluruhan ekonomi melambat.',
    },
    sekitar:
      'Desa dengan jaringan internet cepat bisa memasarkan kerajinan lokal ke seluruh Indonesia secara daring (online).',
    mulai: (st, ui) => {
      let sda = 80;
      let sdm = 40;
      let sarana = 50;
      let tekno = 45;

      ui.geser({
        label: '1. Sumber Daya Alam (SDA)',
        min: 10,
        max: 100,
        step: 5,
        nilai: sda,
        tampil: (v) => `${v}%`,
        ubah: (v) => (sda = v),
      });
      ui.geser({
        label: '2. Sumber Daya Manusia (SDM)',
        min: 10,
        max: 100,
        step: 5,
        nilai: sdm,
        tampil: (v) => `${v}%`,
        ubah: (v) => (sdm = v),
      });
      ui.geser({
        label: '3. Sarana & Prasarana',
        min: 10,
        max: 100,
        step: 5,
        nilai: sarana,
        tampil: (v) => `${v}%`,
        ubah: (v) => (sarana = v),
      });
      ui.geser({
        label: '4. Teknologi & Internet',
        min: 10,
        max: 100,
        step: 5,
        nilai: tekno,
        tampil: (v) => `${v}%`,
        ubah: (v) => (tekno = v),
      });

      return {
        gambar: () => {
          const { c, W, H } = st;
          c.fillStyle = '#0B1736';
          c.fillRect(0, 0, W, H);

          // Geometric mean mencerminkan bahwa 1 faktor rendah memperlambat keseluruhan
          const skor = Math.round(Math.pow((sda / 100) * (sdm / 100) * (sarana / 100) * (tekno / 100), 0.25) * 100);

          const bars = [
            { label: 'SDA', val: sda, color: '#22C55E' },
            { label: 'SDM', val: sdm, color: '#38BDF8' },
            { label: 'Sarana', val: sarana, color: '#F59E0B' },
            { label: 'Teknologi', val: tekno, color: '#A855F7' },
          ];

          const maxBarH = H * 0.56;
          bars.forEach((b, i) => {
            const x = 48 + i * ((W - 220) / 4);
            const h = (b.val / 100) * maxBarH;
            const yBase = H * 0.78;
            kotak(c, x, yBase - maxBarH, 48, maxBarH, 8, '#1E293B');
            kotak(c, x, yBase - h, 48, h, 8, b.color);
            tulis(c, `${b.val}%`, x + 24, yBase - h - 12, { ukuran: 11.5, warna: '#F8FAFC', tebal: 800 });
            tulis(c, b.label, x + 24, yBase + 18, { ukuran: 12, warna: '#CBD5E1', tebal: 800 });
          });

          // Gauge Indeks Ekonomi Daerah di kanan
          const gx = W - 115;
          const gy = H * 0.48;
          bulat(c, gx, gy, 58, '#1E293B');
          c.beginPath();
          c.strokeStyle = skor >= 75 ? '#10B981' : skor >= 50 ? '#FBBF24' : '#F43F5E';
          c.lineWidth = 10;
          c.arc(gx, gy, 50, -Math.PI / 2, -Math.PI / 2 + (skor / 100) * Math.PI * 2);
          c.stroke();
          tulis(c, `${skor}`, gx, gy - 6, { ukuran: 26, warna: '#FFFFFF', tebal: 800 });
          tulis(c, 'Indeks Ekonomi', gx, gy + 18, { ukuran: 10, warna: '#CBD5E1' });

          const bottleneck = bars.reduce((min, cur) => (cur.val < min.val ? cur : min), bars[0]);
          ui.tulis(
            `<div class="besar"><b>Indeks Pertumbuhan Daerah: ${skor}/100</b> (${
              skor >= 75 ? 'Ekonomi Maju Pesat' : skor >= 50 ? 'Berkembang Bertahap' : 'Ekonomi Melambat'
            })</div>` +
              `<div>Titik lemah saat ini: <b>${bottleneck.label} (${bottleneck.val}%)</b>. Memperkuat faktor terlemah akan mendorong produktivitas &amp; UMKM.</div>`
          );
        },
      };
    },
  },
  {
    id: 'pelaku_bijak',
    bab: 2,
    tab: 'Pelaku Ekonomi Bijak',
    judul: 'Dampak Kerusakan SDA & Pengelolaan Sampah Konsumsi',
    lead: 'Simulasikan kasus Keluarga Adrian di pesisir, penyusutan hutan (-956.258 ha), serta bahaya penumpukan sampah TPA vs aksi 3R.',
    tinggi: (W) => clamp(W * 0.54, 290, 390),
    coba: [
      'Uji skenario "Eksploitasi & Boros" (tebang liar + pukat harimau + sampah tak dikelola) dan lihat stok ikan serta tinggi gunungan TPA.',
      'Aktifkan "Pelaku Ekonomi Bijak (3R & Lestari)" untuk melihat hutan, laut, dan kesehatan warga pulih kembali.',
    ],
    kenapa:
      '<ul><li>Penebangan liar &amp; bom karang menghentikan produksi kayu maupun tangkapan ikan.</li><li>Sampah hasil konsumsi tanpa pemilahan memicu pencemaran &amp; bencana seperti longsor TPA Leuwi Gajah (2005) dan kebakaran TPA Sarimukti (2023).</li></ul>',
    hukum: {
      nama: 'Prinsip Pelaku Ekonomi Bijak & Berkelanjutan',
      rumus: 'SDA Terjaga + Konsumsi Sesuai Kebutuhan + 3R = Ekonomi Lestari',
      arti: 'Mengurangi (Reduce), Menggunakan Ulang (Reuse), dan Mendaur Ulang (Recycle) melindungi alam sekaligus ekonomi.',
    },
    sekitar:
      'Membawa botol minum dan tas belanja kain dari rumah adalah langkah nyata siswa kelas 5 menjadi konsumen bijak.',
    mulai: (st, ui) => {
      let tebangLiar = false;
      let limbahBomLaut = false;
      let gerakan3R = true;

      ui.saklar({
        label: 'Tebang Liar Hutan',
        nilai: tebangLiar,
        ubah: (v) => (tebangLiar = v),
      });
      ui.saklar({
        label: 'Limbah & Bom Terumbu Karang',
        nilai: limbahBomLaut,
        ubah: (v) => (limbahBomLaut = v),
      });
      ui.saklar({
        label: 'Gerakan 3R & Konsumsi Bijak',
        nilai: gerakan3R,
        ubah: (v) => (gerakan3R = v),
      });

      return {
        gambar: () => {
          const { c, W, H } = st;
          c.fillStyle = '#0F172A';
          c.fillRect(0, 0, W, H);

          const hutan = tebangLiar ? 25 : 88;
          const ikan = limbahBomLaut ? 18 : 90;
          const sampahTPA = gerakan3R ? 22 : 92;
          const sehat = Math.round((hutan + ikan + (100 - sampahTPA)) / 3);

          // 3 Panel visual: Hutan, Laut Adrian, TPA Sampah
          const pw = (W - 64) / 3;
          // Panel 1: Hutan
          kotak(c, 16, 26, pw, H - 56, 12, '#1E293B');
          tulis(c, '1. Hutan & Bahan Baku', 16 + pw / 2, 46, { ukuran: 11.5, warna: '#F8FAFC', tebal: 800 });
          const treeCount = tebangLiar ? 2 : 5;
          for (let i = 0; i < treeCount; i++) {
            const tx = 38 + i * ((pw - 44) / 4);
            kotak(c, tx - 3, 125, 6, 30, 2, '#92400E');
            bulat(c, tx, 115, 14, '#22C55E');
          }
          tulis(c, `Tutupan Hutan: ${hutan}%`, 16 + pw / 2, H - 50, {
            ukuran: 11,
            warna: tebangLiar ? '#FDA4AF' : '#6EE7B7',
            tebal: 800,
          });

          // Panel 2: Laut Pesisir Keluarga Adrian
          const x2 = 32 + pw;
          kotak(c, x2, 26, pw, H - 56, 12, '#1E293B');
          tulis(c, '2. Laut Pesisir Nelayan', x2 + pw / 2, 46, { ukuran: 11.5, warna: '#F8FAFC', tebal: 800 });
          kotak(c, x2 + 12, 74, pw - 24, 96, 8, limbahBomLaut ? '#475569' : '#0369A1');
          const fishCount = limbahBomLaut ? 1 : 6;
          for (let i = 0; i < fishCount; i++) {
            bulat(c, x2 + 34 + (i % 3) * 38, 102 + Math.floor(i / 3) * 32, 7, '#FBBF24');
          }
          tulis(c, `Stok Ikan: ${ikan}%`, x2 + pw / 2, H - 50, {
            ukuran: 11,
            warna: limbahBomLaut ? '#FDA4AF' : '#7DD3FC',
            tebal: 800,
          });

          // Panel 3: TPA Sampah Konsumsi
          const x3 = 48 + pw * 2;
          kotak(c, x3, 26, pw, H - 56, 12, '#1E293B');
          tulis(c, '3. TPA Sampah Konsumsi', x3 + pw / 2, 46, { ukuran: 11.5, warna: '#F8FAFC', tebal: 800 });
          const heapH = (sampahTPA / 100) * 95;
          kotak(c, x3 + 24, 175 - heapH, pw - 48, heapH, 8, gerakan3R ? '#10B981' : '#EF4444');
          tulis(c, `Tumpukan TPA: ${sampahTPA}%`, x3 + pw / 2, H - 50, {
            ukuran: 11,
            warna: gerakan3R ? '#6EE7B7' : '#FDA4AF',
            tebal: 800,
          });

          ui.tulis(
            `<div class="besar"><b>Skor Kelestarian Ekonomi &amp; Alam: ${sehat}/100</b> • ${
              sehat >= 75
                ? 'Berjalan Lestari & Sehat'
                : 'Waspada Krisis Produksi & Kesehatan Warga!'
            }</div>` +
              `<div>${
                !gerakan3R
                  ? 'Tanpa 3R, sampah hasil konsumsi menumpuk berbahaya seperti tragedi TPA Leuwi Gajah & Sarimukti.'
                  : 'Pengelolaan 3R dan menjaga hutan/laut memastikan produksi berkelanjutan bagi masa depan.'
              }</div>`
          );
        },
      };
    },
  },
];
