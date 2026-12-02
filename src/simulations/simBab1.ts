import {
  bulat,
  clamp,
  fmt,
  garis,
  jalur,
  kotak,
  panah,
  SimDefinition,
  tulis,
} from './simCanvasUtils';

// Helper menggambar siluet pulau-pulau utama Indonesia pada koordinat peta [94..142 BT, 7 LU..12 LS]
function proyeksiPeta(lon: number, lat: number, W: number, H: number) {
  const padX = 44;
  const padY = 34;
  const x = padX + ((lon - 92) / (144 - 92)) * (W - padX * 2);
  const y = padY + ((8 - lat) / (8 - -13)) * (H - padY * 2);
  return { x, y };
}

function gambarKepulauan(c: CanvasRenderingContext2D, W: number, H: number, warnaDaratan = '#22C55E') {
  const pulau: Array<Array<[number, number]>> = [
    // Sumatra
    [[95.3, 5.5], [98.5, 3.6], [101.8, 0.9], [104.5, -1.6], [105.9, -5.8], [103.8, -5.1], [100.5, -1.2], [97.4, 2.2]],
    // Jawa
    [[105.4, -6.1], [108.5, -6.7], [111.8, -6.9], [114.4, -7.8], [114.2, -8.6], [110.2, -8.0], [106.2, -7.1]],
    // Kalimantan
    [[109.1, 1.5], [114.5, 1.4], [117.6, 4.2], [118.8, 1.1], [117.4, -1.8], [115.6, -3.9], [111.5, -3.2], [109.9, -0.8]],
    // Sulawesi
    [[119.2, 1.2], [124.8, 1.5], [122.4, 0.3], [123.0, -1.5], [122.1, -4.6], [120.2, -3.4], [119.5, -5.4], [118.9, -1.6]],
    // Bali - Nusa Tenggara
    [[114.6, -8.3], [117.8, -8.6], [121.5, -8.7], [124.6, -9.6], [122.8, -10.8], [119.5, -9.6], [115.4, -8.8]],
    // Maluku
    [[127.4, 1.8], [128.8, 0.8], [128.2, -3.2], [130.4, -3.7], [127.9, -3.8], [127.0, 0.4]],
    // Papua
    [[131.1, -1.2], [135.4, -1.6], [138.8, -2.5], [141.0, -2.6], [141.0, -8.9], [138.2, -8.2], [135.2, -5.2], [132.4, -3.6]],
  ];

  c.save();
  for (const pts of pulau) {
    c.fillStyle = warnaDaratan;
    c.strokeStyle = '#14532D';
    c.lineWidth = 1.6;
    c.beginPath();
    pts.forEach(([lon, lat], i) => {
      const p = proyeksiPeta(lon, lat, W, H);
      if (i === 0) c.moveTo(p.x, p.y);
      else c.lineTo(p.x, p.y);
    });
    c.closePath();
    c.fill();
    c.stroke();
  }
  c.restore();
}

export const SIMS_BAB1: SimDefinition[] = [
  {
    id: 'peta_indonesia',
    bab: 1,
    tab: 'Peta & Letak Indonesia',
    judul: 'Letak Astronomis, Geografis & 4 Titik Ekstrem',
    lead: 'Jelajahi koordinat 6° LU – 11° LS dan 95° BT – 141° BT, posisi silang 2 benua & 2 samudra, serta 4 pulau ujung Nusantara.',
    tinggi: (W) => clamp(W * 0.56, 300, 410),
    coba: [
      'Klik tombol titik ekstrem (Miangas, Rote, Rondo, Merauke) untuk melihat koordinat dan provinsinya.',
      'Aktifkan saklar "Komponen Peta" untuk melihat arah mata angin, garis lintang/bujur, dan legenda warna.',
      'Geser pengukur garis bujur untuk memindai kepulauan dari barat ke timur.',
    ],
    kenapa:
      '<ul><li><b>Letak Astronomis</b>: 6° LU – 11° LS dan 95° BT – 141° BT menjadikan Indonesia dilalui garis khatulistiwa (0°) dan terbagi menjadi 3 zona waktu (WIB, WITA, WIT).</li><li><b>Letak Geografis</b>: Terapit Benua Asia &amp; Benua Australia serta Samudra Hindia &amp; Samudra Pasifik.</li></ul>',
    hukum: {
      nama: 'Koordinat Wilayah NKRI',
      rumus: '6° LU – 11° LS  ×  95° BT – 141° BT',
      arti: 'Rentang garis lintang 17° dan garis bujur 46° mencakup lebih dari 17.000 pulau Nusantara.',
    },
    sekitar:
      'Komponen peta (judul, legenda, skala, arah mata angin) memudahkan kita membaca posisi pulau dan rute pelayaran di atlas maupun peta digital.',
    mulai: (st, ui) => {
      const titikEkstrem: Record<
        string,
        { nama: string; arah: string; lon: number; lat: number; info: string }
      > = {
        rondo: {
          nama: 'Pulau Rondo (Aceh)',
          arah: 'Titik Paling Barat',
          lon: 95.1,
          lat: 6.07,
          info: '95° BT • Gerbang barat Samudra Hindia & Selat Malaka',
        },
        miangas: {
          nama: 'Pulau Miangas (Sulawesi Utara)',
          arah: 'Titik Paling Utara',
          lon: 126.58,
          lat: 5.56,
          info: '6° LU • Berbatasan langsung dengan Filipina & Samudra Pasifik',
        },
        rote: {
          nama: 'Pulau Rote (NTT)',
          arah: 'Titik Paling Selatan',
          lon: 123.1,
          lat: -10.8,
          info: '11° LS • Berbatasan dengan Samudra Hindia & Benua Australia',
        },
        merauke: {
          nama: 'Merauke (Papua Selatan)',
          arah: 'Titik Paling Timur',
          lon: 140.9,
          lat: -8.49,
          info: '141° BT • Zona waktu WIT, berbatasan dengan Papua Nugini',
        },
      };

      let dipilih = 'miangas';
      let tampilKomponen = true;
      let bujurScan = 116;

      ui.pilih({
        label: 'Titik Ekstrem Indonesia',
        opsi: [
          ['rondo', 'Barat: P. Rondo'],
          ['miangas', 'Utara: P. Miangas'],
          ['rote', 'Selatan: P. Rote'],
          ['merauke', 'Timur: Merauke'],
        ],
        nilai: dipilih,
        ubah: (v) => (dipilih = v),
      });

      ui.geser({
        label: 'Pindai Garis Bujur',
        min: 95,
        max: 141,
        step: 1,
        nilai: bujurScan,
        tampil: (v) => `${v}° BT (${v < 114 ? 'WIB' : v < 128 ? 'WITA' : 'WIT'})`,
        ubah: (v) => (bujurScan = v),
      });

      ui.saklar({
        label: 'Komponen Peta',
        nilai: tampilKomponen,
        ubah: (v) => (tampilKomponen = v),
      });

      return {
        gambar: () => {
          const { c, W, H } = st;
          const grad = c.createLinearGradient(0, 0, 0, H);
          grad.addColorStop(0, '#0B2545');
          grad.addColorStop(1, '#0F3B6E');
          c.fillStyle = grad;
          c.fillRect(0, 0, W, H);

          // Garis lintang & bujur astronomis
          const batasKiri = proyeksiPeta(95, 6, W, H);
          const batasKanan = proyeksiPeta(141, -11, W, H);
          c.save();
          c.strokeStyle = 'rgba(253, 224, 71, 0.35)';
          c.setLineDash([5, 5]);
          c.strokeRect(
            batasKiri.x,
            batasKiri.y,
            batasKanan.x - batasKiri.x,
            batasKanan.y - batasKiri.y
          );
          c.restore();

          // Garis Khatulistiwa (0 deg)
          const eqL = proyeksiPeta(92, 0, W, H);
          const eqR = proyeksiPeta(144, 0, W, H);
          garis(c, eqL.x, eqL.y, eqR.x, eqR.y, '#FACC15', 1.8, [8, 6]);
          tulis(c, 'Garis Khatulistiwa (0°)', eqR.x - 85, eqR.y - 11, {
            ukuran: 11,
            warna: '#FDE047',
          });

          // Label 2 Benua & 2 Samudra
          tulis(c, 'BENUA ASIA', W * 0.25, 18, { ukuran: 12, warna: '#BAE6FD', tebal: 800 });
          tulis(c, 'SAMUDRA PASIFIK', W * 0.78, 22, { ukuran: 11, warna: '#7DD3FC', tebal: 800 });
          tulis(c, 'SAMUDRA HINDIA', W * 0.2, H - 18, { ukuran: 11, warna: '#7DD3FC', tebal: 800 });
          tulis(c, 'BENUA AUSTRALIA', W * 0.74, H - 16, { ukuran: 12, warna: '#FDBA74', tebal: 800 });

          gambarKepulauan(c, W, H, '#34D399');

          // Garis pindai bujur aktif
          const pScanTop = proyeksiPeta(bujurScan, 7, W, H);
          const pScanBot = proyeksiPeta(bujurScan, -12, W, H);
          garis(c, pScanTop.x, pScanTop.y, pScanBot.x, pScanBot.y, '#38BDF8', 2);
          tulis(c, `${bujurScan}° BT`, pScanTop.x, pScanTop.y + 10, {
            ukuran: 11,
            warna: '#E0F2FE',
          });

          // 4 Titik ekstrem
          Object.entries(titikEkstrem).forEach(([id, pt]) => {
            const p = proyeksiPeta(pt.lon, pt.lat, W, H);
            const active = id === dipilih;
            if (active) {
              bulat(c, p.x, p.y, 13, 'rgba(251, 191, 36, 0.35)');
            }
            bulat(c, p.x, p.y, active ? 6.5 : 4.5, active ? '#FACC15' : '#FB7185');
            tulis(c, pt.nama.split(' (')[0], p.x, p.y - 12, {
              ukuran: active ? 11.5 : 10,
              warna: active ? '#FEF08A' : '#E2E8F0',
              tebal: active ? 800 : 700,
            });
          });

          // Komponen peta: Kompas + Skala + Legenda
          if (tampilKomponen) {
            // Kompas pojok kanan atas
            const kx = W - 36;
            const ky = 48;
            bulat(c, kx, ky, 20, 'rgba(15, 23, 42, 0.85)');
            panah(c, kx, ky + 12, kx, ky - 14, '#FACC15', 2.5);
            tulis(c, 'U', kx, ky - 23, { ukuran: 11, warna: '#FDE047', tebal: 800 });

            // Skala & Legenda pojok kiri bawah
            kotak(c, 12, H - 56, 178, 42, 8, 'rgba(15, 23, 42, 0.85)');
            kotak(c, 22, H - 46, 12, 10, 2, '#34D399');
            tulis(c, 'Daratan (1,91 jt km²)', 100, H - 41, { ukuran: 10, warna: '#E2E8F0' });
            garis(c, 22, H - 25, 82, H - 25, '#FACC15', 2.5);
            tulis(c, 'Skala 1 : 25.000.000', 132, H - 25, { ukuran: 10, warna: '#BAE6FD' });
          }

          const info = titikEkstrem[dipilih];
          const zona = bujurScan < 114 ? 'WIB (Waktu Indonesia Barat)' : bujurScan < 128 ? 'WITA (Waktu Indonesia Tengah)' : 'WIT (Waktu Indonesia Timur)';
          ui.tulis(
            `<div class="besar"><b>${info.arah}:</b> ${info.nama} (${info.info})</div>` +
              `<div>Posisi Pindai Bujur: <b>${bujurScan}° BT</b> → Zona Waktu <b>${zona}</b> • Diapit Asia–Australia &amp; Hindia–Pasifik.</div>`
          );
        },
      };
    },
  },
  {
    id: 'daratan_lautan',
    bab: 1,
    tab: 'Daratan, Lautan & Lempeng',
    judul: 'Negara Kepulauan: 6,32 Juta km² Laut & 3 Lempeng Bumi',
    lead: 'Bandingkan luas perairan vs daratan Indonesia serta amati pertemuan 3 lempeng tektonik pembentuk Cincin Api.',
    tinggi: (W) => clamp(W * 0.54, 290, 390),
    coba: [
      'Pilih mode "Proporsi Wilayah" untuk membandingkan luas perairan (77%) dan daratan (23%).',
      'Pilih mode "3 Lempeng Tektonik" lalu gerakkan slider tekanan lempeng untuk melihat gunung api & kesuburan tanah.',
    ],
    kenapa:
      '<ul><li>Dua pertiga wilayah Indonesia berupa laut (<b>6,32 juta km²</b>) dengan &gt;99.000 km garis pantai, sementara daratan <b>1,91 juta km²</b>.</li><li>Indonesia berada di pertemuan Lempeng Indo-Australia, Eurasia, dan Pasifik sehingga kaya gunung api subur sekaligus rawan gempa.</li></ul>',
    hukum: {
      nama: 'Perbandingan Luas Wilayah Indonesia',
      rumus: 'Lautan 6,32 jt km²  +  Daratan 1,91 jt km²  =  8,23 jt km²',
      arti: 'Lebih dari 17.000 pulau (16.056 terdaftar PBB), Kalimantan ke-3 terbesar dunia & Sumatra ke-6 terbesar.',
    },
    sekitar:
      'Abu vulkanik gunung berapi di Jawa dan Sumatra membuat tanah sangat subur bagi pertanian, namun warga juga wajib belajar mitigasi bencana gempa.',
    mulai: (st, ui) => {
      let mode: 'proporsi' | 'lempeng' = 'proporsi';
      let tekanan = 45;
      let t = 0;

      ui.pilih({
        label: 'Mode Eksplorasi',
        opsi: [
          ['proporsi', 'Proporsi Darat vs Laut'],
          ['lempeng', 'Pertemuan 3 Lempeng'],
        ],
        nilai: mode,
        ubah: (v) => (mode = v),
      });

      const slTekanan = ui.geser({
        label: 'Gerakan Lempeng',
        min: 10,
        max: 100,
        step: 5,
        nilai: tekanan,
        tampil: (v) => `${v}% Energi Tektonik`,
        ubah: (v) => (tekanan = v),
      });

      return {
        gambar: (dt) => {
          t += dt;
          const { c, W, H } = st;
          c.fillStyle = '#0B1736';
          c.fillRect(0, 0, W, H);

          if (mode === 'proporsi') {
            slTekanan.wadah.style.opacity = '0.45';
            tulis(c, 'Perbandingan Luas Wilayah Indonesia (Total 8,23 Juta km²)', W / 2, 26, {
              ukuran: 14,
              warna: '#F8FAFC',
              tebal: 800,
            });

            // Bar Lautan vs Daratan
            const bx = 42;
            const bw = W - 84;
            const lautW = bw * (6.32 / 8.23);
            const daratW = bw - lautW;

            kotak(c, bx, 56, lautW, 48, 10, '#0284C7');
            kotak(c, bx + lautW + 4, 56, daratW - 4, 48, 10, '#10B981');
            tulis(c, 'PERAIRAN / LAUT: 6,32 jt km² (77%)', bx + lautW / 2, 80, {
              ukuran: 12,
              warna: '#FFFFFF',
              tebal: 800,
            });
            tulis(c, 'DARAT 23%', bx + lautW + daratW / 2, 80, {
              ukuran: 11,
              warna: '#052E16',
              tebal: 800,
            });

            // Kartu fakta pulau besar & kecil
            const cards = [
              { judul: 'Kalimantan', sub: '748.168 km² (#3 Dunia)', warna: '#22C55E', r: 44 },
              { judul: 'Sumatra', sub: '443.066 km² (#6 Dunia)', warna: '#4ADE80', r: 32 },
              { judul: 'Pulau Simping', sub: 'Terkecil (1/3 Lap. Bola)', warna: '#FBBF24', r: 10 },
            ];
            cards.forEach((card, i) => {
              const cx = (W / 4) * (i + 0.9);
              const cy = H * 0.62;
              kotak(c, cx - 72, cy - 52, 144, 114, 12, '#13244A');
              bulat(c, cx, cy - 12, card.r * 0.65, card.warna);
              tulis(c, card.judul, cx, cy + 32, { ukuran: 12, warna: '#F8FAFC', tebal: 800 });
              tulis(c, card.sub, cx, cy + 48, { ukuran: 10, warna: '#BAE6FD' });
            });

            ui.tulis(
              `<div class="besar"><b>Indonesia Negara Kepulauan Terbesar:</b> >17.000 pulau (16.056 terdaftar di PBB) &amp; >99.000 km garis pantai.</div>` +
                `<div>Karena perairan jauh lebih luas (<b>6,32 juta km²</b> vs <b>1,91 juta km²</b>), Indonesia dikenal sebagai negara maritim.</div>`
            );
          } else {
            slTekanan.wadah.style.opacity = '1';
            // Penampang subduksi 3 lempeng & Cincin Api Pasifik
            const getar = tekanan > 70 ? Math.sin(t * 28) * ((tekanan - 70) * 0.12) : 0;
            c.save();
            c.translate(getar, 0);

            // Laut biru
            kotak(c, 0, H * 0.45, W * 0.55, H * 0.25, 0, '#0369A1');
            // Lempeng samudra (Indo-Australia) menujam
            c.fillStyle = '#334155';
            c.beginPath();
            c.moveTo(0, H * 0.7);
            c.lineTo(W * 0.42, H * 0.7);
            c.lineTo(W * 0.62, H * 0.94);
            c.lineTo(0, H * 0.94);
            c.closePath();
            c.fill();

            // Lempeng benua (Eurasia) + Gunung Berapi
            c.fillStyle = '#166534';
            c.beginPath();
            c.moveTo(W * 0.38, H * 0.62);
            c.lineTo(W * 0.54, H * 0.48);
            c.lineTo(W * 0.62, H * 0.26); // puncak gunung api
            c.lineTo(W * 0.7, H * 0.48);
            c.lineTo(W, H * 0.55);
            c.lineTo(W, H * 0.94);
            c.lineTo(W * 0.58, H * 0.94);
            c.closePath();
            c.fill();

            // Magma naik seiring tekanan
            const tinggiMagma = (tekanan / 100) * (H * 0.35);
            kotak(c, W * 0.605, H * 0.62 - tinggiMagma, 16, tinggiMagma + 45, 6, '#F97316');
            if (tekanan >= 65) {
              bulat(c, W * 0.62, H * 0.22 - Math.sin(t * 5) * 6, 10, '#FDBA74');
              tulis(c, 'Asap Vulkanik -> Tanah Subur!', W * 0.62, H * 0.13, {
                ukuran: 11,
                warna: '#FED7AA',
                tebal: 800,
              });
            }

            panah(c, 35, H * 0.82, 140, H * 0.82, '#38BDF8', 3);
            tulis(c, 'Lempeng Indo-Australia', 120, H * 0.76, { ukuran: 11, warna: '#E0F2FE' });
            tulis(c, 'Lempeng Eurasia', W * 0.82, H * 0.66, { ukuran: 11, warna: '#BBF7D0' });
            tulis(c, 'Dorongan Lempeng Pasifik', W * 0.82, H * 0.36, { ukuran: 11, warna: '#FDE68A' });
            c.restore();

            ui.tulis(
              `<div class="besar"><b>Energi Tektonik: ${tekanan}%</b> • Status: ${
                tekanan >= 75
                  ? 'Aktif Tinggi (Siaga Gempa & Erupsi Vulkanik)'
                  : tekanan >= 40
                  ? 'Aktif Normal (Membentuk Rangkaian Gunung Api Subur)'
                  : 'Tenang'
              }</div>` +
                `<div>Pertemuan 3 lempeng menjadikan Indonesia kaya tanah subur vulkanik di jalur Cincin Api Pasifik.</div>`
            );
          }
        },
      };
    },
  },
  {
    id: 'khatulistiwa_iklim',
    bab: 1,
    tab: 'Iklim & Ketinggian Daerah',
    judul: 'Zamrud Khatulistiwa: Pengaruh Ketinggian terhadap Mata Pencaharian',
    lead: 'Geser ketinggian tempat dari pantai (0 mdpl) ke dataran tinggi Dieng hingga Puncak Jayawijaya (4.884 mdpl) dan ubah musim.',
    tinggi: (W) => clamp(W * 0.56, 300, 400),
    coba: [
      'Geser ketinggian dari 0 mdpl (pesisir) ke 1.200 mdpl (dataran tinggi) lalu ke 4.884 mdpl (Jayawijaya).',
      'Amati perubahan suhu udara, jenis tanaman unggulan, dan mata pencaharian penduduk setempat.',
      'Ganti musim Kemarau vs Musim Hujan khas iklim tropis khatulistiwa.',
    ],
    kenapa:
      '<ul><li>Indonesia beriklim <b>tropis</b> (kemarau &amp; hujan) dengan sinar matahari sepanjang tahun karena berada di garis khatulistiwa.</li><li>Semakin tinggi permukaan tanah (mdpl), suhu semakin sejuk/dingin sehingga jenis tanaman dan profesi warga berubah dari nelayan/petani garam menjadi pemetik teh/petani sayur.</li></ul>',
    hukum: {
      nama: 'Gradien Suhu & Bentang Alam Tropis',
      rumus: 'Setiap naik 1.000 mdpl → Suhu turun ±6°C',
      arti: 'Pantai (±30°C) cocok untuk garam & kelapa; Dataran Tinggi (±18°C) cocok untuk teh, kopi, & sayur; Jayawijaya (<0°C) memiliki es abadi.',
    },
    sekitar:
      'Suku Bajo di Desa Mola (Wakatobi) hidup selaras dengan pesisir, warga Wonosobo/Dieng menanam kentang & teh, sedangkan Kampung Ugimba dekat Puncak Jayawijaya merasakan udara pegunungan bersalju.',
    mulai: (st, ui) => {
      let mdpl = 1000;
      let musim: 'kemarau' | 'hujan' = 'kemarau';
      let t = 0;

      ui.geser({
        label: 'Ketinggian Tempat',
        min: 0,
        max: 4900,
        step: 100,
        nilai: mdpl,
        tampil: (v) => `${fmt(v)} mdpl`,
        ubah: (v) => (mdpl = v),
      });

      ui.pilih({
        label: 'Musim Tropis',
        opsi: [
          ['kemarau', 'Musim Kemarau'],
          ['hujan', 'Musim Hujan'],
        ],
        nilai: musim,
        ubah: (v) => (musim = v),
      });

      return {
        gambar: (dt) => {
          t += dt;
          const { c, W, H } = st;
          // Langit
          const sky = c.createLinearGradient(0, 0, 0, H);
          if (musim === 'kemarau') {
            sky.addColorStop(0, '#0284C7');
            sky.addColorStop(1, '#BAE6FD');
          } else {
            sky.addColorStop(0, '#1E293B');
            sky.addColorStop(1, '#475569');
          }
          c.fillStyle = sky;
          c.fillRect(0, 0, W, H);

          // Matahari / awan hujan
          if (musim === 'kemarau') {
            bulat(c, W - 75, 52, 26, '#FDE047');
          } else {
            bulat(c, W * 0.42, 46, 28, '#94A3B8');
            bulat(c, W * 0.48, 42, 32, '#CBD5E1');
            bulat(c, W * 0.55, 48, 25, '#94A3B8');
            for (let i = 0; i < 14; i++) {
              const rx = W * 0.3 + i * 22;
              const ry = ((t * 140 + i * 31) % (H * 0.6)) + 68;
              garis(c, rx, ry, rx - 4, ry + 11, '#7DD3FC', 2);
            }
          }

          // Laut & Profil Gunung bertingkat
          kotak(c, 0, H * 0.78, W * 0.28, H * 0.22, 0, '#0369A1');
          c.fillStyle = '#15803D';
          c.beginPath();
          c.moveTo(W * 0.24, H * 0.8);
          c.lineTo(W * 0.42, H * 0.72); // dataran rendah
          c.lineTo(W * 0.64, H * 0.48); // dataran tinggi
          c.lineTo(W * 0.86, H * 0.18); // Puncak Jayawijaya
          c.lineTo(W, H * 0.32);
          c.lineTo(W, H);
          c.lineTo(W * 0.24, H);
          c.closePath();
          c.fill();

          // Salju Puncak Jayawijaya
          c.fillStyle = '#F8FAFC';
          c.beginPath();
          c.moveTo(W * 0.81, H * 0.24);
          c.lineTo(W * 0.86, H * 0.18);
          c.lineTo(W * 0.9, H * 0.24);
          c.closePath();
          c.fill();

          // Penanda posisi ketinggian aktif pada lereng
          const frac = clamp(mdpl / 4900, 0, 1);
          const px = W * (0.15 + frac * 0.71);
          const py = H * (0.78 - frac * 0.6);
          bulat(c, px, py, 10, '#FACC15');
          bulat(c, px, py, 5, '#152440');
          tulis(c, `${fmt(mdpl)} mdpl`, px, py - 18, {
            ukuran: 12,
            warna: '#152440',
            tebal: 800,
          });

          const suhu = Math.round((31 - (mdpl / 1000) * 6.3 - (musim === 'hujan' ? 2 : 0)) * 10) / 10;
          let zona = '';
          let profesi = '';
          let tanaman = '';
          if (mdpl < 200) {
            zona = 'Pesisir / Pantai (contoh: Desa Mola Wakatobi)';
            profesi = 'Nelayan, petani garam, pembudidaya rumput laut';
            tanaman = 'Kelapa, bakau, rumput laut';
          } else if (mdpl < 700) {
            zona = 'Dataran Rendah';
            profesi = 'Petani padi, pedagang, pekerja industri';
            tanaman = 'Padi, jagung, tebu, palawija';
          } else if (mdpl < 2800) {
            zona = 'Dataran Tinggi / Pegunungan (contoh: Dieng & Kota Mulia 2.448 mdpl)';
            profesi = 'Pemetik teh, petani sayur/kopi, peternak sapi perah';
            tanaman = 'Teh, kopi, kentang, kubis, wortel';
          } else {
            zona = 'Pegunungan Tinggi Salju Abadi (Puncak Jayawijaya 4.884 mdpl)';
            profesi = 'Peneliti gletser, pemandu pendakian gunung';
            tanaman = 'Lumut & vegetasi alpen dingin';
          }

          ui.tulis(
            `<div class="besar"><b>${zona}</b> • Suhu ± <b>${suhu}°C</b> (${musim === 'kemarau' ? 'Cerah Tropis' : 'Curah Hujan Tinggi'})</div>` +
              `<div><b>Tanaman Cocok:</b> ${tanaman} • <b>Mata Pencaharian:</b> ${profesi}</div>`
          );
        },
      };
    },
  },
  {
    id: 'alki_maritim',
    bab: 1,
    tab: 'Jalur Dagang ALKI',
    judul: 'Posisi Silang Perdagangan Dunia (ALKI)',
    lead: 'Simulasikan lalu lintas kapal niaga internasional antara Samudra Pasifik dan Hindia serta uji dampak pengawasan laut Indonesia.',
    tinggi: (W) => clamp(W * 0.54, 290, 390),
    coba: [
      'Geser jumlah kapal dagang internasional yang melewati perairan Nusantara.',
      'Bandingkan kondisi saat "Patroli Laut & Bea Cukai" AKTIF vs TIDAK AKTIF.',
    ],
    kenapa:
      '<ul><li><b>Dampak Positif</b>: Meningkatkan perdagangan internasional, kerja sama ekonomi antarnegara, pemasukan pelabuhan, serta akulturasi budaya.</li><li><b>Dampak Negatif</b>: Rawan masuknya barang impor ilegal/terlarang dan pencurian ikan oleh kapal asing jika pengawasan lemah.</li></ul>',
    hukum: {
      nama: 'Alur Laut Kepulauan Indonesia (ALKI I, II, III)',
      rumus: 'Samudra Pasifik  ⇄  Perairan Nusantara  ⇄  Samudra Hindia',
      arti: 'Tiga koridor laut resmi bagi pelayaran internasional yang wajib menjaga kedaulatan laut Indonesia.',
    },
    sekitar:
      'Pelabuhan besar seperti Tanjung Priok, Tanjung Perak, dan Makassar menjadi simpul ekspor rempah, hasil laut, dan produk UMKM Indonesia ke dunia.',
    mulai: (st, ui) => {
      let arusKapal = 6;
      let patroli = true;
      let t = 0;

      ui.geser({
        label: 'Arus Kapal Dunia',
        min: 2,
        max: 12,
        step: 1,
        nilai: arusKapal,
        tampil: (v) => `${v} Kapal/hari`,
        ubah: (v) => (arusKapal = v),
      });

      ui.saklar({
        label: 'Patroli Bea Cukai & TNI AL',
        nilai: patroli,
        ubah: (v) => (patroli = v),
      });

      return {
        gambar: (dt) => {
          t += dt;
          const { c, W, H } = st;
          c.fillStyle = '#0A2540';
          c.fillRect(0, 0, W, H);

          gambarKepulauan(c, W, H, '#16A34A');

          // 3 Jalur ALKI putus-putus emas
          const alki1: Array<[number, number]> = [[106, 3], [107, -2], [105.5, -7]];
          const alki2: Array<[number, number]> = [[119, 4], [118.5, -2], [115.6, -9.5]];
          const alki3: Array<[number, number]> = [[129, 4], [127.5, -4], [126, -10.5]];
          [alki1, alki2, alki3].forEach((jalurAlki, idx) => {
            const pts = jalurAlki.map(([lo, la]) => proyeksiPeta(lo, la, W, H));
            c.save();
            c.setLineDash([6, 4]);
            jalur(c, pts, '#FACC15', 2.2);
            c.restore();
            tulis(c, `ALKI ${idx + 1}`, pts[0].x, pts[0].y - 10, {
              ukuran: 10.5,
              warna: '#FDE047',
              tebal: 800,
            });
          });

          // Animasi kapal dagang resmi & penyusup
          const paths = [alki1, alki2, alki3];
          for (let i = 0; i < arusKapal; i++) {
            const route = paths[i % 3];
            const progress = ((t * 0.16 + i / arusKapal) % 1);
            const idxSeg = progress < 0.5 ? 0 : 1;
            const localT = idxSeg === 0 ? progress * 2 : (progress - 0.5) * 2;
            const pA = proyeksiPeta(route[idxSeg][0], route[idxSeg][1], W, H);
            const pB = proyeksiPeta(route[idxSeg + 1][0], route[idxSeg + 1][1], W, H);
            const sx = pA.x + (pB.x - pA.x) * localT;
            const sy = pA.y + (pB.y - pA.y) * localT;
            const isIlegal = i % 4 === 3;
            if (isIlegal && patroli) {
              // Dicegat patroli
              bulat(c, sx, sy, 9, 'rgba(56, 189, 248, 0.35)');
              bulat(c, sx, sy, 4.5, '#38BDF8');
            } else {
              bulat(c, sx, sy, 5.5, isIlegal ? '#FB7185' : '#34D399');
            }
          }

          tulis(c, 'Hijau = Kapal Dagang Resmi  •  Merah = Penyelundup / Ilegal  •  Biru = Dicegat Patroli', W / 2, H - 14, {
            ukuran: 10.5,
            warna: '#E2E8F0',
          });

          const devisa = arusKapal * 15;
          const risiko = patroli ? 'Terkendali (Aman)' : 'Tinggi (Barang Ilegal & Pencurian Ikan)';
          ui.tulis(
            `<div class="besar"><b>Devisa Perdagangan: +${devisa} Miliar/bln</b> • Keamanan Laut: <b>${risiko}</b></div>` +
              `<div>Posisi silang ALKI memajukan ekspor &amp; akulturasi budaya, tetapi wajib diawasi agar bebas barang impor terlarang.</div>`
          );
        },
      };
    },
  },
  {
    id: 'maritim_agraris',
    bab: 1,
    tab: 'Maritim & Agraris',
    judul: 'Identitas Ganda Indonesia: Negara Maritim & Agraris',
    lead: 'Eksplorasi warisan pelayaran Nusantara (Kapal Pinisi, Borobudur, Pacu Jalur) dan kekayaan agraris rempah serta padi.',
    tinggi: (W) => clamp(W * 0.52, 280, 380),
    coba: [
      'Pilih tampilan "Kekayaan Maritim" untuk menelusuri Kapal Pinisi, Perahu Punjulharjo, dan Wisata Bahari.',
      'Pilih tampilan "Kekayaan Agraris" untuk melihat lumbung padi, perkebunan teh/rempah, dan Festival Seren Taun.',
    ],
    kenapa:
      '<ul><li><b>Negara Maritim</b>: Mayoritas wilayah berupa perairan (nelayan, garam, wisata bahari Raja Ampat &amp; Wakatobi, Kapal Pinisi Bugis/Konjo).</li><li><b>Negara Agraris</b>: Mayoritas penduduk mengelola tanah subur untuk pertanian, perkebunan, serta rempah bernilai tinggi.</li></ul>',
    hukum: {
      nama: 'Sinergi Maritim + Agraris Nusantara',
      rumus: 'Hasil Tani & Rempah (Darat)  +  Perikanan & Jalur Kapal (Laut)',
      arti: 'Kekayaan darat dikirim lewat jalur laut Nusantara menjadi kekuatan ekonomi dan budaya (>1.340 suku bangsa).',
    },
    sekitar:
      'Festival bahari seperti Pacu Jalur (Riau) dan Sedekah Laut hidup berdampingan dengan tradisi panen Seren Taun di Jawa Barat.',
    mulai: (st, ui) => {
      let fokus: 'maritim' | 'agraris' = 'maritim';
      let t = 0;

      ui.pilih({
        label: 'Fokus Kekayaan Bangsa',
        opsi: [
          ['maritim', 'Negara Maritim (Laut)'],
          ['agraris', 'Negara Agraris (Darat)'],
        ],
        nilai: fokus,
        ubah: (v) => (fokus = v),
      });

      return {
        gambar: (dt) => {
          t += dt;
          const { c, W, H } = st;
          c.fillStyle = fokus === 'maritim' ? '#0C2D48' : '#14331B';
          c.fillRect(0, 0, W, H);

          gambarKepulauan(c, W, H, fokus === 'maritim' ? '#22C55E' : '#84CC16');

          const spots =
            fokus === 'maritim'
              ? [
                  { lon: 111.3, lat: -6.7, label: 'Perahu Punjulharjo (Abad 7)' },
                  { lon: 119.8, lat: -5.4, label: 'Kapal Pinisi (Sulsel)' },
                  { lon: 123.6, lat: -5.3, label: 'Suku Bajo Wakatobi' },
                  { lon: 130.7, lat: -0.7, label: 'Bahari Raja Ampat' },
                  { lon: 101.5, lat: -0.5, label: 'Pacu Jalur Riau' },
                ]
              : [
                  { lon: 107.6, lat: -6.9, label: 'Seren Taun Jabar & Teh' },
                  { lon: 110.2, lat: -7.6, label: 'Relief Padi & Borobudur' },
                  { lon: 127.4, lat: 0.7, label: 'Rempah Cengkeh & Pala Maluku' },
                  { lon: 120.2, lat: -9.6, label: 'Padang Penggembalaan Sumba' },
                  { lon: 98.6, lat: 3.1, label: 'Perkebunan Sumatra' },
                ];

          spots.forEach((sp, i) => {
            const p = proyeksiPeta(sp.lon, sp.lat, W, H);
            const pulse = 7 + Math.sin(t * 4 + i) * 2.5;
            bulat(c, p.x, p.y, pulse + 4, fokus === 'maritim' ? 'rgba(56,189,248,0.28)' : 'rgba(250,204,21,0.28)');
            bulat(c, p.x, p.y, 5.5, fokus === 'maritim' ? '#38BDF8' : '#FACC15');
            tulis(c, sp.label, p.x, p.y + (i % 2 === 0 ? -15 : 15), {
              ukuran: 10.5,
              warna: '#F8FAFC',
              tebal: 800,
            });
          });

          ui.tulis(
            fokus === 'maritim'
              ? `<div class="besar"><b>Identitas Maritim:</b> Laut luas melahirkan pelaut Kapal Pinisi, 10 relief kapal Borobudur, Perahu Punjulharjo, serta wisata bahari dunia.</div><div>Mayoritas warga pesisir bekerja sebagai nelayan, petani garam, dan pembudidaya rumput laut.</div>`
              : `<div class="besar"><b>Identitas Agraris:</b> Tanah vulkanik subur &amp; banyak sungai menumbuhkan padi, teh, kopi, serta rempah cengkeh-pala bernilai tinggi.</div><div>Diwariskan lewat tradisi panen seperti Festival Seren Taun di Jawa Barat dan budaya &gt;1.340 suku bangsa.</div>`
          );
        },
      };
    },
  },
];
