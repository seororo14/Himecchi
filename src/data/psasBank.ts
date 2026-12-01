import type { PsasBankItem } from '../types/app';

/**
 * Bank Soal Simulasi PSAS IPA Kelas V (Semester Ganjil)
 * Sumber utama: PSAS_IPA_SEMESTER_GANJIL_d9a15e40.pdf
 * Mencakup seluruh 25 Pilihan Ganda + 10 Isian Singkat + 5 Uraian (total 40 soal)
 * dengan variasi 3 narasi per soal untuk pengacakan anti-kecurangan.
 */
export const PSAS_QUESTION_BANK: PsasBankItem[] = [
  // =========================================================
  // LEVEL MUDAH (14 Soal — Konsep Dasar Cahaya & Bunyi)
  // =========================================================
  {
    id: 'ipa_pg_1',
    sourceRef: 'PSAS IPA PG No. 1',
    level: 'mudah',
    competency: 'Sifat cahaya menembus benda bening',
    narratives: [
      'Kamar yang semula gelap menjadi terang benderang saat tirai jendela kaca dibuka di pagi hari. Peristiwa ini membuktikan sifat cahaya yaitu ...',
      'Sinar matahari di halaman dapat langsung masuk menerangi ruang kelas melalui kaca jendela yang bersih. Hal itu menunjukkan bahwa cahaya ...',
      'Ketika cahaya matahari melewati kaca jendela bening sehingga ruangan menjadi terang, sifat cahaya yang sedang berlangsung adalah ...',
    ],
    options: [
      'Cahaya dapat menembus benda bening',
      'Cahaya dapat dipantulkan cermin',
      'Cahaya dapat dibiaskan oleh air',
      'Cahaya hanya merambat di ruang gelap',
    ],
    correctIndex: 0,
    explanation:
      'Kaca jendela termasuk benda bening (transparan) sehingga hampir seluruh cahaya matahari dapat menembusnya dan menerangi ruangan.',
  },
  {
    id: 'ipa_pg_3',
    sourceRef: 'PSAS IPA PG No. 3',
    level: 'mudah',
    competency: 'Klasifikasi benda gelap (opak)',
    narratives: [
      'Sebuah benda yang sama sekali tidak bisa ditembus oleh berkas cahaya senter disebut ...',
      'Jika cahaya tidak dapat melewati suatu benda sedikit pun sehingga terbentuk bayangan pekat di belakangnya, benda itu tergolong ...',
      'Benda seperti kayu tebal, batu, dan tembok yang menghalangi seluruh cahaya disebut sebagai ...',
    ],
    options: ['Benda gelap', 'Benda bening', 'Benda buram', 'Benda pemantul'],
    correctIndex: 0,
    explanation:
      'Benda gelap (opak) sama sekali tidak dapat ditembus cahaya sehingga membentuk bayangan di belakangnya.',
  },
  {
    id: 'ipa_pg_5',
    sourceRef: 'PSAS IPA PG No. 5',
    level: 'mudah',
    competency: 'Alat optik periskop pada kapal selam',
    narratives: [
      'Kru kapal selam tetap bisa mengamati kapal di permukaan laut meski berada di bawah air menggunakan alat optik bernama ...',
      'Alat optik berbentuk tabung panjang dengan cermin miring yang dipakai pelaut kapal selam untuk mengintip keadaan di atas permukaan laut disebut ...',
      'Untuk melihat pemandangan di permukaan laut dari dalam kapal selam yang menyelam, alat optik yang digunakan adalah ...',
    ],
    options: ['Periskop', 'Teleskop', 'Episkop', 'Stetoskop'],
    correctIndex: 0,
    explanation:
      'Periskop memanfaatkan dua cermin datar bersudut 45 derajat untuk membelokkan cahaya sehingga awak kapal selam dapat melihat ke permukaan laut.',
  },
  {
    id: 'ipa_pg_6',
    sourceRef: 'PSAS IPA PG No. 6',
    level: 'mudah',
    competency: 'Bagian mata dan fungsi pupil',
    narratives: [
      'Di bagian tengah mata kita terdapat celah hitam bernama pupil. Fungsi utama pupil pada mata manusia adalah ...',
      'Saat berada di tempat terang pupil mengecil, sedangkan di ruang redup pupil membesar. Hal ini sesuai dengan fungsi pupil yaitu ...',
      'Peranan bagian pupil pada indra penglihatan kita adalah untuk ...',
    ],
    options: [
      'Mengatur banyak sedikitnya cahaya yang masuk ke mata',
      'Memfokuskan cahaya tepat di depan kornea',
      'Menangkap bayangan benda sebelum dikirim ke otak',
      'Memberikan warna pada bola mata manusia',
    ],
    correctIndex: 0,
    explanation:
      'Pupil bekerja mengatur jumlah cahaya yang masuk ke dalam mata agar mata tidak silau di tempat terang dan tetap bisa melihat di tempat redup.',
  },
  {
    id: 'ipa_pg_7',
    sourceRef: 'PSAS IPA PG No. 7',
    level: 'mudah',
    competency: 'Bagian mata dan fungsi lensa mata',
    narratives: [
      'Bagian mata yang bertugas membiaskan serta memfokuskan cahaya agar bayangan benda jatuh tepat di retina adalah ...',
      'Agar tulisan di papan tulis terlihat jelas dan tidak buram, bayangan harus jatuh tepat pada retina dengan bantuan ...',
      'Komponen mata yang berfungsi mengatur fokus cahaya supaya bayangan terbentuk tepat pada retina yaitu ...',
    ],
    options: ['Lensa mata', 'Iris', 'Pupil', 'Kornea'],
    correctIndex: 0,
    explanation:
      'Lensa mata memfokuskan berkas cahaya yang masuk sehingga bayangan benda jatuh tepat pada retina.',
  },
  {
    id: 'ipa_pg_9',
    sourceRef: 'PSAS IPA PG No. 9',
    level: 'mudah',
    competency: 'Peristiwa pembiasan cahaya',
    narratives: [
      'Ketika sebuah pensil dimasukkan ke dalam gelas bening berisi air, pensil itu tampak seolah patah atau bengkok. Gejala ini disebabkan oleh ...',
      'Sedotan minum yang dicelupkan ke dalam gelas air jernih terlihat membelok di batas air dan udara karena cahaya mengalami ...',
      'Pensil yang sebagian terendam di gelas berisi air terlihat patah di permukaan air akibat peristiwa ...',
    ],
    options: ['Pembiasan', 'Pemantulan', 'Penguraian', 'Penyerapan'],
    correctIndex: 0,
    explanation:
      'Pembiasan (refraksi) terjadi karena cahaya merambat melalui dua medium yang berbeda kerapatannya (udara dan air) sehingga arah rambatnya berbelok.',
  },
  {
    id: 'ipa_pg_11',
    sourceRef: 'PSAS IPA PG No. 11',
    level: 'mudah',
    competency: 'Sumber suara pada tubuh manusia',
    narratives: [
      'Saat kita berbicara, membaca nyaring, atau bernyanyi, bagian di dalam leher yang bergetar untuk menghasilkan suara adalah ...',
      'Jika kamu meletakkan jari di bagian depan leher saat bersenandung, bagian yang terasa bergetar menghasilkan bunyi disebut ...',
      'Organ di tenggorokan manusia yang bergetar saat udara melewatinya sehingga muncul suara bicara ialah ...',
    ],
    options: ['Pita suara', 'Lidah', 'Paru-paru', 'Gigi seri'],
    correctIndex: 0,
    explanation:
      'Pita suara terletak di dalam tenggorokan (laring) dan bergetar ketika dialiri udara dari paru-paru sehingga menghasilkan suara.',
  },
  {
    id: 'ipa_pg_12',
    sourceRef: 'PSAS IPA PG No. 12',
    level: 'mudah',
    competency: 'Syarat perambatan bunyi (medium)',
    narratives: [
      'Bunyi bel sekolah baru dapat terdengar oleh telinga kita di halaman apabila ada ...',
      'Supaya gelombang bunyi dari sebuah sumber suara dapat merambat hingga sampai ke gendang telinga, bunyi mutlak membutuhkan ...',
      'Berbeda dengan cahaya yang bisa menembus ruang hampa, perambatan bunyi menuju telinga memerlukan adanya ...',
    ],
    options: [
      'Media atau zat perantara',
      'Ruang hampa udara',
      'Cahaya matahari terik',
      'Suhu ruangan sangat panas',
    ],
    correctIndex: 0,
    explanation:
      'Bunyi merupakan gelombang mekanik yang membutuhkan medium perantara (benda padat, cair, atau gas) untuk merambat.',
  },
  {
    id: 'ipa_pg_13',
    sourceRef: 'PSAS IPA PG No. 13',
    level: 'mudah',
    competency: 'Pemanfaatan pemantulan bunyi USG',
    narratives: [
      'Alat USG (Ultrasonografi) dipakai dokter untuk memeriksa kondisi organ dalam atau janin melalui pantulan bunyi ultrasonik. Teknologi ini merupakan pemanfaatan bunyi di bidang ...',
      'Pemeriksaan kesehatan menggunakan gelombang bunyi frekuensi tinggi (USG) termasuk penerapan pemantulan bunyi pada bidang ...',
      'Penggunaan alat USG di rumah sakit untuk melihat gambar bagian dalam tubuh memanfaatkan sifat pemantulan bunyi pada bidang ...',
    ],
    options: ['Kesehatan', 'Kelautan', 'Transportasi', 'Pertanian'],
    correctIndex: 0,
    explanation:
      'USG (Ultrasonografi) digunakan oleh tenaga medis di bidang kesehatan untuk mencitrakan organ dalam tubuh maupun janin menggunakan gelombang ultrasonik.',
  },
  {
    id: 'ipa_pg_15',
    sourceRef: 'PSAS IPA PG No. 15',
    level: 'mudah',
    competency: 'Pengertian sumber bunyi',
    narratives: [
      'Segala benda atau sesuatu yang bergetar dan mampu menghasilkan bunyi disebut sebagai ...',
      'Istilah ilmiah bagi setiap benda yang dapat mengeluarkan gelombang suara atau bunyi adalah ...',
      'Lonceng yang dipukul, senar gitar yang dipetik, dan peluit yang ditiup menghasilkan bunyi sehingga ketiganya disebut ...',
    ],
    options: [
      'Sumber bunyi',
      'Gelombang bunyi',
      'Resonansi bunyi',
      'Cepat rambat bunyi',
    ],
    correctIndex: 0,
    explanation:
      'Segala sesuatu yang bergetar dan menghasilkan bunyi disebut sumber bunyi.',
  },
  {
    id: 'ipa_pg_16',
    sourceRef: 'PSAS IPA PG No. 16',
    level: 'mudah',
    competency: 'Pengertian intensitas bunyi',
    narratives: [
      'Dalam pelajaran IPA Bab 8 tentang bunyi, yang dimaksud dengan intensitas bunyi adalah ...',
      'Ukuran yang menyatakan keras atau lemahnya suara yang sampai ke telinga kita disebut intensitas bunyi, yaitu ...',
      'Besaran bunyi yang dikenal sebagai intensitas bunyi menunjukkan tingkat ...',
    ],
    options: [
      'Keras atau lemahnya bunyi yang dihasilkan',
      'Tinggi atau rendahnya nada bunyi',
      'Cepat atau lambatnya bunyi berhenti',
      'Berubahnya warna suara alat musik',
    ],
    correctIndex: 0,
    explanation:
      'Intensitas bunyi menyatakan seberapa keras (kuat) atau lemah bunyi yang dihasilkan dan diukur dalam satuan desibel (dB).',
  },
  {
    id: 'ipa_pg_19',
    sourceRef: 'PSAS IPA PG No. 19',
    level: 'mudah',
    competency: 'Kemampuan kelelawar terbang di malam hari',
    narratives: [
      'Meskipun terbang di gua gelap pada malam hari, kelelawar tidak menabrak dinding atau pohon karena memanfaatkan peristiwa ...',
      'Kelelawar mengeluarkan gelombang bunyi berfrekuensi tinggi lalu mendengarkan pantulannya untuk mendeteksi mangsa dan rintangan. Sistem ini memanfaatkan ...',
      'Navigasi kelelawar saat mencari makan dalam kegelapan malam bekerja berkat kemampuan memanfaatkan ...',
    ],
    options: [
      'Pemantulan bunyi',
      'Penyerapan bunyi',
      'Peredaman suara',
      'Pembiasan cahaya',
    ],
    correctIndex: 0,
    explanation:
      'Kelelawar memanfaatkan sistem ekolokasi yang bekerja berdasarkan prinsip pemantulan gelombang bunyi (ultrasonik).',
  },
  {
    id: 'ipa_pg_20',
    sourceRef: 'PSAS IPA PG No. 20',
    level: 'mudah',
    competency: 'Hewan laut pengguna ekolokasi',
    narratives: [
      'Di lautan, hewan mamalia cerdas yang memakai gelombang pantul bunyi (ekolokasi) untuk berkomunikasi serta mencari ikan adalah ...',
      'Hewan laut yang terkenal pintar dan mengandalkan ekolokasi di dalam air untuk bernavigasi yaitu ...',
      'Selain kelelawar di darat, hewan penghuni lautan berikut ini juga memanfaatkan ekolokasi di dalam air, yaitu ...',
    ],
    options: ['Lumba-lumba', 'Ikan hiu', 'Kuda laut', 'Ubur-ubur'],
    correctIndex: 0,
    explanation:
      'Lumba-lumba adalah mamalia laut cerdas yang memancarkan bunyi klik dan menangkap pantulannya (ekolokasi) untuk berkomunikasi dan berburu.',
  },
  {
    id: 'ipa_pg_24',
    sourceRef: 'PSAS IPA PG No. 24',
    level: 'mudah',
    competency: 'Alat musik bersumber bunyi getaran senar',
    narratives: [
      'Perhatikan daftar alat musik berikut: 1) Gitar, 2) Suling, 3) Kendang, 4) Pianika. Alat musik yang bunyinya berasal dari getaran senar ditunjukkan oleh nomor ...',
      'Dari keempat alat musik ini—1) Gitar, 2) Suling, 3) Kendang, 4) Pianika—manakah yang menghasilkan suara dari petikan senar?',
      'Alat musik petik berikut yang sumber bunyinya berasal dari getaran dawai/senar (1) Gitar, (2) Suling, (3) Kendang, (4) Pianika adalah nomor ...',
    ],
    options: ['1 (Gitar)', '2 (Suling)', '3 (Kendang)', '4 (Pianika)'],
    correctIndex: 0,
    explanation:
      'Gitar menghasilkan bunyi dari getaran senar yang dipetik, sedangkan suling dan pianika dari udara yang ditiup, dan kendang dari selaput membran yang dipukul.',
  },

  // =========================================================
  // LEVEL SEDANG (13 Soal — Penerapan Konsep & Pemahaman Konteks)
  // =========================================================
  {
    id: 'ipa_pg_2',
    sourceRef: 'PSAS IPA PG No. 2',
    level: 'sedang',
    competency: 'Mengelompokkan benda bening (transparan)',
    narratives: [
      'Cermati daftar benda berikut:\n1) Kaca bening\n2) Kayu\n3) Batu\n4) Plastik transparan\n5) Air jernih\n6) Aluminium foil\nKelompok benda yang termasuk benda bening (transparan) adalah nomor ...',
      'Siswa kelas V menguji 6 benda di depan senter:\n1) Kaca bening  2) Kayu  3) Batu  4) Plastik transparan  5) Air jernih  6) Aluminium foil\nManakah pasangan nomor benda yang dapat ditembus cahaya secara jelas?',
      'Berdasarkan daftar benda: (1) Kaca bening, (2) Kayu, (3) Batu, (4) Plastik transparan, (5) Air jernih, (6) Aluminium foil, kelompok benda transparan ditunjukkan oleh nomor ...',
    ],
    options: ['1, 4, dan 5', '1, 2, dan 3', '2, 4, dan 5', '2, 3, dan 6'],
    correctIndex: 0,
    explanation:
      'Kaca bening (1), plastik transparan (4), dan air jernih (5) merupakan benda bening yang meneruskan cahaya dengan baik.',
  },
  {
    id: 'ipa_pg_4',
    sourceRef: 'PSAS IPA PG No. 4',
    level: 'sedang',
    competency: 'Faktor pembentuk panjang & bentuk bayangan',
    hasShadowDiagram: true,
    narratives: [
      'Perhatikan ilustrasi senter yang menyorot bola di atas! Bayangan bola pada lantai memiliki bentuk dan panjang yang berbeda-beda. Penyebab utamanya adalah ...',
      'Amati kedua percobaan senter dan bola pada gambar diagram tersebut! Mengapa bayangan bola pertama jauh lebih panjang dan bergeser dibanding bola kedua?',
      'Berdasarkan gambar sorotan cahaya senter terhadap bola sepak di atas, perbedaan panjang dan bentuk bayangan terutama dipengaruhi oleh ...',
    ],
    options: [
      'Posisi dan sudut datang cahaya terhadap bola',
      'Perbedaan ukuran diameter bola sepak',
      'Warna lantai tempat bola diletakkan',
      'Intensitas baterai senter yang semakin redup',
    ],
    correctIndex: 0,
    explanation:
      'Posisi sumber cahaya dan sudut datang cahaya terhadap benda gelap menentukan arah jatuhnya bayangan serta panjang pendek bayangan tersebut.',
  },
  {
    id: 'ipa_pg_8',
    sourceRef: 'PSAS IPA PG No. 8',
    level: 'sedang',
    competency: 'Peristiwa dispersi (penguraian cahaya)',
    narratives: [
      'Cahaya putih matahari yang melewati prisma kaca akan terurai menjadi warna merah, jingga, kuning, hijau, biru, nila, dan ungu. Peristiwa penguraian cahaya ini disebut ...',
      'Proses terpecahnya cahaya putih menjadi berbagai komponen warna pelangi disebut dengan istilah ...',
      'Ketika cahaya polikromatik putih terurai menjadi spektrum warna-warni penyusunnya, fenomena optik tersebut dinamakan ...',
    ],
    options: ['Dispersi', 'Refleksi', 'Refraksi', 'Absorpsi'],
    correctIndex: 0,
    explanation:
      'Dispersi adalah penguraian cahaya putih menjadi warna-warna komponennya (Me-Ji-Ku-Hi-Bi-Ni-U), sedangkan refleksi = pemantulan dan refraksi = pembiasan.',
  },
  {
    id: 'ipa_pg_10',
    sourceRef: 'PSAS IPA PG No. 10',
    level: 'sedang',
    competency: 'Bukti cahaya merambat lurus dalam kehidupan sehari-hari',
    narratives: [
      'Kejadian sehari-hari berikut ini yang secara langsung membuktikan sifat cahaya merambat lurus adalah ...',
      'Manakah di antara peristiwa di bawah ini yang merupakan contoh nyata bahwa cahaya selalu merambat dalam garis lurus?',
      'Untuk menunjukkan kepada teman sekelas bahwa cahaya merambat lurus, contoh kejadian sehari-hari yang paling tepat diamati adalah ...',
    ],
    options: [
      'Sinar matahari masuk ke ruangan gelap melalui celah ventilasi udara',
      'Bayangan wajah terlihat jelas saat bercermin di kaca rias',
      'Pensil terlihat bengkok saat dicelupkan ke dalam gelas air',
      'Muncul warna-warni pelangi pada gelembung air sabun',
    ],
    correctIndex: 0,
    explanation:
      'Berkas sinar matahari yang masuk lewat celah ventilasi membentuk garis lurus yang jelas di ruangan gelap. Cermin = pemantulan, pensil = pembiasan, gelembung sabun = penguraian/interferensi.',
  },
  {
    id: 'ipa_pg_14',
    sourceRef: 'PSAS IPA PG No. 14',
    level: 'sedang',
    competency: 'Mengidentifikasi gaung (kardam)',
    narratives: [
      'Di dalam ruangan kosong yang sempit, suara pantul datang hampir bersamaan dengan bunyi asli sehingga perkataan terdengar berdengung dan kurang jelas. Pantulan bunyi ini disebut ...',
      'Jenis pemantulan bunyi yang muncul cepat sebelum bunyi asli selesai diucapkan sehingga merusak kejelasan suara disebut ...',
      'Saat berbicara di aula tanpa peredam, kata yang diucapkan terdengar saling tumpang tindih dengan pantulannya (dengung). Peristiwa ini dinamakan ...',
    ],
    options: ['Gaung', 'Gema', 'Sonar', 'Resonansi'],
    correctIndex: 0,
    explanation:
      'Gaung terjadi ketika jarak dinding pemantul dekat sehingga bunyi pantul tiba hampir bersamaan dengan bunyi asli dan membuatnya berdengung tidak jelas.',
  },
  {
    id: 'ipa_pg_17',
    sourceRef: 'PSAS IPA PG No. 17',
    level: 'sedang',
    competency: 'Pengaruh amplitudo (simpangan getar) terhadap kuat bunyi',
    narratives: [
      'Semakin kuat senar gitar dipetik, semakin besar simpangan getarnya (amplitudo). Besar kecilnya getaran tersebut berpengaruh langsung terhadap ...',
      'Dalam percobaan penggaris plastik di meja, menekan penggaris lebih dalam menghasilkan simpangan getaran lebih besar. Hal ini memengaruhi ...',
      'Besar kecilnya simpangan getaran suatu sumber bunyi menentukan sifat bunyi berupa ...',
    ],
    options: [
      'Kuat dan lemahnya bunyi yang terdengar',
      'Tinggi dan rendahnya nada bunyi',
      'Warna khas atau timbre alat musik',
      'Cepat rambat bunyi di dalam ruang hampa',
    ],
    correctIndex: 0,
    explanation:
      'Besar kecilnya getaran (amplitudo) menentukan kuat-lemahnya bunyi, sedangkan cepat-lambatnya getaran (frekuensi) menentukan tinggi-rendahnya nada.',
  },
  {
    id: 'ipa_pg_18',
    sourceRef: 'PSAS IPA PG No. 18',
    level: 'sedang',
    competency: 'Menganalisis kegiatan penghasil intensitas bunyi tinggi',
    narratives: [
      'Amati empat kegiatan berikut:\n1) Memukul drum dengan tenaga kuat\n2) Memetik senar gitar dengan pelan\n3) Berteriak kencang di lapangan terbuka\n4) Berbisik lembut di dekat telinga teman\nKegiatan yang menghasilkan bunyi berintensitas tinggi adalah nomor ...',
      'Manakah pasangan aktivitas di bawah ini yang menghasilkan gelombang bunyi berintensitas tinggi?\n1) Memukul drum kuat\n2) Memetik gitar pelan\n3) Berteriak kencang di lapangan\n4) Berbisik pelan',
      'Dari pernyataan: (1) memukul drum sekuat tenaga, (2) memetik senar pelan, (3) berteriak kencang di lapangan, (4) berbisik pelan; bunyi dengan intensitas tinggi dihasilkan oleh nomor ...',
    ],
    options: ['1 dan 3', '1 dan 4', '2 dan 3', '2 dan 4'],
    correctIndex: 0,
    explanation:
      'Memukul drum kuat (1) dan berteriak kencang (3) menghasilkan getaran beramplitudo besar sehingga intensitas bunyinya tinggi (keras).',
  },
  {
    id: 'ipa_pg_21',
    sourceRef: 'PSAS IPA PG No. 21',
    level: 'sedang',
    competency: 'Mengidentifikasi gema',
    narratives: [
      'Saat Ani berteriak "Halo!" di tepi tebing pegunungan, sesudah ia selesai mengucapkan kata tersebut barulah terdengar suara pantul "Halo!" dengan sangat jernih. Fenomena ini disebut ...',
      'Bunyi pantul yang baru terdengar lengkap dan jelas setelah bunyi asli selesai diucapkan dinamakan ...',
      'Pemantulan bunyi dari dinding pemantul yang jauh sehingga tidak menumpuk dengan bunyi asli dan terdengar jelas sesudahnya adalah ...',
    ],
    options: ['Gema', 'Gaung', 'Resonansi', 'Amplitudo'],
    correctIndex: 0,
    explanation:
      'Gema terjadi karena jarak dinding pemantul jauh (misalnya tebing atau lembah) sehingga bunyi pantul terdengar jelas sesudah bunyi asli selesai.',
  },
  {
    id: 'ipa_pg_22',
    sourceRef: 'PSAS IPA PG No. 22',
    level: 'sedang',
    competency: 'Karakteristik bahan pemantul bunyi',
    narratives: [
      'Dinding ruangan yang terbuat dari beton, keramik, kaca tebal, atau batu memiliki permukaan keras, padat, dan licin. Benda dengan sifat tersebut sangat baik untuk ...',
      'Benda-benda berpermukaan keras, rapat/padat, dan licin seperti tembok dan besi mempunyai sifat utama yaitu ...',
      'Mengapa ruangan berlantai keramik dan berdinding tembok licin sering menimbulkan pantulan suara? Karena bahan keras, padat, dan licin sangat efektif untuk ...',
    ],
    options: [
      'Memantulkan bunyi',
      'Meredam bunyi',
      'Menghilangkan suara',
      'Menyerap seluruh getaran udara',
    ],
    correctIndex: 0,
    explanation:
      'Benda berpermukaan keras, padat, dan licin tidak mudah menyerap energi bunyi sehingga sangat baik memantulkan gelombang bunyi.',
  },
  {
    id: 'ipa_pg_23',
    sourceRef: 'PSAS IPA PG No. 23',
    level: 'sedang',
    competency: 'Bahan peredam / penyerap bunyi',
    narratives: [
      'Di dalam studio musik dan gedung bioskop, dinding dilapisi busa tebal, karpet, dan gabus. Bahan-bahan lunak dan berpori tersebut berfungsi untuk ...',
      'Busa, karpet berbulu, gabus, serta kain wol sering dipakai melapisi dinding ruang rekaman karena benda-benda tersebut dapat ...',
      'Pemanfaatan bahan seperti karpet, gabus, dan busa pada ruangan tertutup bertujuan utama agar mampu ...',
    ],
    options: [
      'Meredam dan menyerap bunyi agar tidak bergaung',
      'Memantulkan bunyi keras ke seluruh sudut ruang',
      'Mempercepat laju bunyi melebihi cahaya',
      'Mengubah suara bisikan menjadi gema tebing',
    ],
    correctIndex: 0,
    explanation:
      'Benda berpermukaan lunak dan berpori (busa, karpet, gabus, kain wol) mampu menyerap atau meredam bunyi sehingga mencegah terjadinya gaung.',
  },
  {
    id: 'ipa_pg_25',
    sourceRef: 'PSAS IPA PG No. 25',
    level: 'sedang',
    competency: 'Alasan suara tidak merambat langsung di luar angkasa',
    narratives: [
      'Dua orang astronot yang berjalan di luar angkasa tidak dapat saling mendengar suara bicara secara langsung tanpa alat komunikasi khusus karena di luar angkasa terdapat ...',
      'Mengapa teriakan langsung tanpa interkom tidak pernah terdengar di ruang angkasa bebas?',
      'Hambatan utama perambatan suara secara langsung oleh astronot saat berada di luar angkasa ialah karena kondisi lingkungan berupa ...',
    ],
    options: [
      'Ruang hampa udara (tidak ada medium perantara)',
      'Gaya gravitasi yang terlampau besar',
      'Suhu udara yang sangat dingin sekali',
      'Medan magnet planet yang terlalu kuat',
    ],
    correctIndex: 0,
    explanation:
      'Luar angkasa merupakan ruang hampa (vakum) yang tidak memiliki udara atau zat perantara sehingga gelombang bunyi tidak dapat merambat.',
  },
  {
    id: 'ipa_is_6',
    sourceRef: 'PSAS IPA Isian No. 6',
    level: 'sedang',
    competency: 'Pengertian sumber cahaya',
    narratives: [
      'Matahari di siang hari, nyala api unggun, dan lampu senter yang menyala dapat memancarkan cahayanya sendiri. Benda-benda semacam ini disebut ...',
      'Segala benda yang mampu menghasilkan dan memancarkan sinar cahayanya sendiri tanpa sekadar memantulkan cahaya benda lain dinamakan ...',
      'Bulan hanya memantulkan sinar matahari, sedangkan Matahari, kunang-kunang, dan lampu menyala dapat bersinar sendiri sehingga termasuk ...',
    ],
    options: [
      'Sumber cahaya',
      'Benda gelap',
      'Medium optik',
      'Cermin pemantul',
    ],
    correctIndex: 0,
    explanation:
      'Benda yang memancarkan cahayanya sendiri (seperti Matahari, api, kunang-kunang, dan lampu menyala) disebut sumber cahaya.',
  },
  {
    id: 'ipa_is_8',
    sourceRef: 'PSAS IPA Isian No. 8',
    level: 'sedang',
    competency: 'Fenomena pelangi akibat penguraian cahaya',
    narratives: [
      'Sesudah hujan reda dan matahari bersinar, sering tampak lengkungan warna-warni di langit akibat penguraian cahaya matahari oleh butir-butir air hujan. Fenomena alam ini adalah ...',
      'Peristiwa penguraian cahaya matahari oleh titik-titik air hujan di atmosfer yang membentuk tujuh pita warna indah di langit disebut ...',
      'Lengkungan spektrum warna merah hingga ungu di langit yang terbentuk oleh pembiasan dan penguraian sinar matahari pada tetes hujan adalah ...',
    ],
    options: ['Pelangi', 'Gerhana bulan', 'Fatamorgana', 'Gema langit'],
    correctIndex: 0,
    explanation:
      'Pelangi terjadi ketika cahaya putih matahari dibiaskan dan diuraikan (dispersi) oleh titik-titik air hujan menjadi warna Me-Ji-Ku-Hi-Bi-Ni-U.',
  },

  // =========================================================
  // LEVEL WNI SULIT (13 Soal — Isian Analitis & Uraian HOTS)
  // =========================================================
  {
    id: 'ipa_is_1',
    sourceRef: 'PSAS IPA Isian No. 1',
    level: 'wni_sulit',
    competency: 'Syarat terjadinya sumber bunyi melalui getaran',
    narratives: [
      'Dalam eksperimen IPA, sebuah garpu tala baru disebut sebagai sumber bunyi apabila dipukul hingga mengalami ... yang diteruskan ke udara sekitar.',
      'Semua benda penghasil bunyi—seperti membran gendang, dawai biola, dan peluit—hanya dapat menghasilkan bunyi saat bagian tersebut mengalami ...',
      'Jika sebuah benda didefinisikan sebagai sumber bunyi, syarat fisis yang mutlak harus terjadi pada benda itu supaya mengeluarkan suara adalah adanya ...',
    ],
    options: [
      'Getaran benda yang merambat melalui medium',
      'Pantulan cahaya senter dari benda gelap',
      'Pendinginan udara di dalam ruang hampa',
      'Perubahan wujud padat menjadi gas',
    ],
    correctIndex: 0,
    explanation:
      'Sumber bunyi adalah benda yang menghasilkan bunyi karena bagiannya bergetar dan getaran tersebut merambat melalui medium perantara.',
  },
  {
    id: 'ipa_is_2',
    sourceRef: 'PSAS IPA Isian No. 2',
    level: 'wni_sulit',
    competency: 'Analisis definisi gema dan syarat jarak pemantulnya',
    narratives: [
      'Berbeda dengan pantulan di kamar sempit, definisi ilmiah yang paling tepat untuk menjelaskan peristiwa gema adalah ...',
      'Mengapa suara teriakan di tebing batu terjal dapat kembali utuh sebagai gema? Penjelasan konsep gema yang paling akurat adalah ...',
      'Berdasarkan sifat pemantulan bunyi pada Bab 8, pernyataan lengkap yang mendefinisikan gema ialah ...',
    ],
    options: [
      'Bunyi pantul dari jarak jauh yang terdengar lengkap dan jelas sesudah bunyi asli selesai',
      'Bunyi pantul dari dinding dekat yang menumpuk bersama bunyi asli sehingga berdengung',
      'Bunyi yang merambat paling cepat di ruang hampa tanpa benda pemantul',
      'Getaran beraturan dengan satu frekuensi tunggal tertentu',
    ],
    correctIndex: 0,
    explanation:
      'Gema terjadi karena jarak pemantul sangat jauh sehingga membutuhkan waktu lebih lama, membuat bunyi pantul terdengar jelas sesudah bunyi asli selesai.',
  },
  {
    id: 'ipa_is_3',
    sourceRef: 'PSAS IPA Isian No. 3',
    level: 'wni_sulit',
    competency: 'Perbandingan kecepatan rambat bunyi di berbagai medium',
    narratives: [
      'Jika sebuah sumber bunyi merambat melalui tiga zat perantara berbeda (kayu/besi, air kolam, dan udara), medium perantara bunyi yang paling baik dan paling cepat menghantarkan getaran adalah ...',
      'Seorang siswa menempelkan telinganya pada meja kayu sambil mengetuk ujung meja. Bunyi terdengar sangat nyaring dan cepat karena medium perantara bunyi terbaik ialah ...',
      'Urutan kerapatan partikel memengaruhi kelajuan suara. Berdasarkan hal itu, zat perantara yang paling baik merambatkan gelombang bunyi adalah ...',
    ],
    options: [
      'Benda padat (partikelnya paling rapat)',
      'Benda gas seperti udara bebas (paling renggang)',
      'Ruang hampa udara (tanpa partikel)',
      'Benda cair dengan gelombang permukaan tenang',
    ],
    correctIndex: 0,
    explanation:
      'Bunyi merambat paling cepat dan paling baik melalui benda padat (sekitar 5.000 m/s pada baja) karena susunan partikelnya sangat rapat dibanding cair dan gas.',
  },
  {
    id: 'ipa_is_4',
    sourceRef: 'PSAS IPA Isian No. 4',
    level: 'wni_sulit',
    competency: 'Membedakan nada dan desah berdasarkan keteraturan frekuensi',
    narratives: [
      'Bunyi yang getarannya beraturan, memiliki frekuensi tunggal tertentu, serta mempunyai tinggi rendah tertentu sesuai frekuensinya (seperti tuts piano do-re-mi) disebut ...',
      'Berbeda dengan desah yang frekuensinya tidak beraturan, bunyi beraturan dengan frekuensi tetap yang menentukan tinggi rendah suara musik dikenal sebagai ...',
      'Pada alat musik melodis, getaran teratur dengan frekuensi tertentu dan ketinggian bunyi spesifik dinamakan ...',
    ],
    options: ['Nada', 'Desah', 'Gaung', 'Amplitudo'],
    correctIndex: 0,
    explanation:
      'Nada adalah bunyi dengan frekuensi getaran yang teratur dan memiliki tinggi tertentu, sedangkan desah memiliki frekuensi tidak teratur.',
  },
  {
    id: 'ipa_is_5',
    sourceRef: 'PSAS IPA Isian No. 5',
    level: 'wni_sulit',
    competency: 'Sistem komunikasi radio helm astronot di luar angkasa',
    narratives: [
      'Karena luar angkasa hampa udara dan tidak bisa menghantarkan suara langsung, helm astronot dilengkapi sistem komunikasi khusus agar tetap bisa berbicara, yaitu menggunakan ...',
      'Bagaimana cara astronot di stasiun luar angkasa bercakap-cakap saat melakukan perbaikan di luar pesawat pada ruang vakum?',
      'Sistem teknologi pada helm baju luar angkasa yang mengubah suara astronot menjadi gelombang yang sanggup menembus ruang hampa adalah ...',
    ],
    options: [
      'Alat komunikasi radio (gelombang radio / interkom nirkabel)',
      'Terompet pengeras suara berbahan aluminium tebal',
      'Corong megafon akustik dengan dua cermin datar',
      'Pipa udara panjang tanpa mikrofon elektronik',
    ],
    correctIndex: 0,
    explanation:
      'Gelombang elektromagnetik (radio) dapat merambat di ruang hampa tanpa udara, sehingga helm astronot memakai perangkat radio komunikasi.',
  },
  {
    id: 'ipa_is_7',
    sourceRef: 'PSAS IPA Isian No. 7',
    level: 'wni_sulit',
    competency: 'Menganalisis contoh dan sifat benda buram (translusen)',
    narratives: [
      'Suatu benda hanya sanggup meneruskan sebagian cahaya yang datang sehingga objek di belakangnya tampak samar-samar. Contoh pasangan benda buram (translusen) yang tepat adalah ...',
      'Berbeda dengan kaca jendela (bening) maupun papan kayu (gelap), kelompok benda yang tergolong benda buram ditunjukkan oleh ...',
      'Jika siswa diminta memilih bahan dari rumah yang meneruskan cahaya secara samar/tersebar (benda buram), pilihan yang paling benar ialah ...',
    ],
    options: [
      'Kertas kalkir, kaca es (buram), dan tirai kain tipis',
      'Kaca jendela bening dan air mineral jernih',
      'Papan kayu jati, tembok semen, dan batu bata',
      'Plastik pembungkus bening dan lensa kaca mata',
    ],
    correctIndex: 0,
    explanation:
      'Benda buram (translusen) meneruskan sebagian kecil cahaya dan menyebarkannya sehingga benda di balik layar tampak kabur, contohnya kertas kalkir, kaca es, dan kain tipis.',
  },
  {
    id: 'ipa_is_9',
    sourceRef: 'PSAS IPA Isian No. 9',
    level: 'wni_sulit',
    competency: 'Prinsip kerja kombinasi dua cermin datar pada periskop',
    narratives: [
      'Alat optik di dalam kapal selam yang memadukan dua cermin datar bersudut kemiringan 45 derajat untuk membelokkan bayangan dari permukaan laut ke mata pengamat adalah ...',
      'Dengan memantulkan cahaya dua kali berturut-turut menggunakan sepasang cermin datar sejajar yang dipasang miring di ujung tabung, awak kapal selam mengintip lewat ...',
      'Alat pengintai optik yang bekerja berdasarkan hukum pemantulan ganda pada dua cermin datar miring 45° sehingga cahaya berbelok dua kali adalah ...',
    ],
    options: ['Periskop', 'Mikroskop', 'Lup (kaca pembesar)', 'Teropong bintang'],
    correctIndex: 0,
    explanation:
      'Periskop menggunakan kombinasi dua cermin datar yang dipasang miring 45 derajat agar cahaya dari permukaan laut memantul dua kali hingga sampai ke mata.',
  },
  {
    id: 'ipa_is_10',
    sourceRef: 'PSAS IPA Isian No. 10',
    level: 'wni_sulit',
    competency: 'Memahami konsep daya akomodasi mata manusia',
    narratives: [
      'Saat membaca buku jarak dekat lalu mendadak melihat pohon di kejauhan, lensa mata manusia otomatis menyesuaikan bentuknya. Kemampuan yang disebut daya akomodasi mata ini berarti ...',
      'Pengertian yang tepat mengenai daya akomodasi pada organ penglihatan manusia adalah ...',
      'Mengapa mata normal mampu melihat jelas baik benda berjarak 30 cm maupun benda jauh? Sebab mata memiliki daya akomodasi, yaitu ...',
    ],
    options: [
      'Kemampuan lensa mata untuk menebal dan menipis agar bayangan selalu jatuh tepat di retina',
      'Kemampuan pupil menutup rapat seluruh cahaya saat tidur malam',
      'Kemampuan kelopak mata berkedip untuk membersihkan debu pada kornea',
      'Kemampuan otak membalikkan bayangan benda dari terbalik menjadi tegak',
    ],
    correctIndex: 0,
    explanation:
      'Daya akomodasi adalah kemampuan otot siliaris mengubah kecembungan (menebal/menipis) lensa mata supaya bayangan benda dekat maupun jauh tetap jatuh tepat di retina.',
  },
  {
    id: 'ipa_ur_1',
    sourceRef: 'PSAS IPA Uraian No. 1',
    level: 'wni_sulit',
    competency: 'Membedakan benda bening dan benda gelap beserta contohnya',
    narratives: [
      'Analisislah perbedaan mendasar antara benda bening dan benda gelap beserta pasangan contoh bendanya masing-masing!',
      'Sebuah senter diarahkan bergantian ke dua kelompok benda A dan B. Mana pernyataan uraian yang paling akurat menjelaskan perbedaan benda bening dan benda gelap lengkap dengan contoh?',
      'Pada uji senter Bab 7, jelaskan perbedaan sifat tembus cahaya antara benda bening dan benda gelap beserta dua contoh nyata yang benar!',
    ],
    options: [
      'Benda bening meneruskan cahaya sepenuhnya (kaca bening, air jernih), sedangkan benda gelap menahan seluruh cahaya dan membentuk bayangan (kayu, batu)',
      'Benda bening menyerap semua cahaya (kayu, besi), sedangkan benda gelap meneruskan cahaya warna-warni (plastik, air keruh)',
      'Benda bening hanya memantulkan cahaya (cermin, batu), sedangkan benda gelap meneruskan sebagian cahaya (kertas minyak, kaca bening)',
      'Benda bening dan benda gelap sama-sama tidak dapat ditembus sinar matahari maupun lampu senter',
    ],
    correctIndex: 0,
    explanation:
      'Benda bening meneruskan hampir semua cahaya sehingga benda di baliknya terlihat jelas (kaca, air jernih). Benda gelap menghalangi cahaya sama sekali (kayu, batu) sehingga muncul bayangan.',
  },
  {
    id: 'ipa_ur_2',
    sourceRef: 'PSAS IPA Uraian No. 2',
    level: 'wni_sulit',
    competency: 'Menelaah rangkaian sifat-sifat cahaya',
    narratives: [
      'Dari keempat kelompok sifat berikut, manakah yang seluruhnya benar merupakan sifat-sifat cahaya yang dipelajari pada materi Bab 7?',
      'Jika diminta menyebutkan minimal tiga sifat utama cahaya berdasarkan percobaan di kelas, pernyataan gabungan yang paling tepat dan lengkap adalah ...',
      'Cahaya mempunyai karakteristik khusus yang berbeda dari bunyi. Kelompok pernyataan yang benar tentang sifat-sifat cahaya adalah ...',
    ],
    options: [
      'Merambat lurus, dapat dipantulkan, dapat dibiaskan, menembus benda bening, dan dapat diuraikan (dispersi)',
      'Merambat berbelok-belok, tidak butuh medium, hanya muncul dari benda gelap, dan teredam oleh gabus',
      'Tidak bisa melewati ruang hampa, hanya bergerak di benda padat, dan membentuk gema maupun gaung',
      'Memerlukan zat perantara udara, membengkok di ruang kosong, dan diserap total oleh kaca bening',
    ],
    correctIndex: 0,
    explanation:
      'Lima sifat utama cahaya yaitu merambat lurus, dapat dipantulkan, dapat dibiaskan, dapat menembus benda bening, serta dapat diuraikan menjadi spektrum warna.',
  },
  {
    id: 'ipa_ur_3',
    sourceRef: 'PSAS IPA Uraian No. 3',
    level: 'wni_sulit',
    competency: 'Menganalisis perbedaan antara gaung dan gema',
    narratives: [
      'Rafi berteriak di dua lokasi berbeda: pertama di aula kosong berukuran sedang, kedua di tepi jurang pegunungan luas. Perbedaan antara gaung (di aula) dan gema (di tebing) adalah ...',
      'Analisislah perbedaan waktu kedatangan dan kejelasan bunyi antara peristiwa gaung dan gema!',
      'Mana pernyataan perbandingan yang paling tepat untuk membedakan gaung dengan gema?',
    ],
    options: [
      'Gaung terdengar hampir bersamaan dengan bunyi asli sehingga suara berdengung/kurang jelas, sedangkan gema terdengar jelas setelah bunyi asli selesai',
      'Gaung terdengar jelas setelah suara asli selesai di bukit, sedangkan gema terdengar sebelum bunyi asli dimulai',
      'Gaung hanya muncul di ruang hampa luar angkasa, sedangkan gema hanya terjadi di dalam gelas berisi air',
      'Gaung dan gema sama-sama membantu memperjelas percakapan di dalam bioskop tanpa peredam',
    ],
    correctIndex: 0,
    explanation:
      'Gaung dipantulkan dari jarak dekat sehingga mengganggu kejelasan bunyi asli, sedangkan gema dipantulkan dari jarak jauh sehingga terdengar utuh sesudah bunyi asli selesai.',
  },
  {
    id: 'ipa_ur_4',
    sourceRef: 'PSAS IPA Uraian No. 4',
    level: 'wni_sulit',
    competency: 'Menjelaskan sumber bunyi beserta 4 contohnya',
    narratives: [
      'Berdasarkan konsep Bab 8, manakah uraian yang tepat mengenai pengertian sumber bunyi sekaligus empat contoh benda penghasil bunyi?',
      'Guru meminta siswa menjelaskan definisi sumber bunyi beserta empat contoh bendanya. Jawaban yang paling lengkap dan akurat ialah ...',
      'Analisis pernyataan berikut! Manakah penjelasan yang benar tentang apa itu sumber bunyi beserta empat contohnya?',
    ],
    options: [
      'Segala benda yang bergetar dan menghasilkan bunyi; contohnya gitar, drum/kendang, peluit, dan garpu tala',
      'Semua benda diam tanpa getaran di ruang hampa; contohnya batu diam, kaca jendela, busa, dan karpet',
      'Benda yang selalu memancarkan sinar berwarna; contohnya matahari, senter, lilin menyala, dan prisma kaca',
      'Zat perantara gelombang suara; contohnya udara kosong, ruang vakum, kaca es, dan kertas kalkir',
    ],
    correctIndex: 0,
    explanation:
      'Sumber bunyi adalah setiap benda yang bergetar sehingga menghasilkan gelombang bunyi, misalnya gitar, drum, peluit, lonceng, dan pita suara.',
  },
  {
    id: 'ipa_ur_5',
    sourceRef: 'PSAS IPA Uraian No. 5',
    level: 'wni_sulit',
    competency: 'Menjelaskan ekolokasi dan dua contoh hewannya',
    narratives: [
      'Sebuah tim peneliti mengamati cara makhluk hidup menavigasi lingkungan gelap dengan suara pantul. Pengertian ekolokasi dan dua contoh hewan yang memilikinya adalah ...',
      'Jelaskan konsep sistem ekolokasi serta pilih dua hewan yang benar-benar menggunakan kemampuan tersebut!',
      'Dalam soal uraian PSAS IPA, jawaban lengkap mengenai arti ekolokasi beserta dua contoh hewannya ditunjukkan oleh ...',
    ],
    options: [
      'Kemampuan mendeteksi posisi, arah, dan jarak benda lewat pantulan gelombang bunyi; contohnya kelelawar dan lumba-lumba',
      'Kemampuan mengubah warna kulit mengikuti cahaya matahari; contohnya bunglon dan gurita laut',
      'Kemampuan memancarkan cahaya dari tubuh di malam hari; contohnya kunang-kunang dan ubur-ubur bercahaya',
      'Kemampuan bernapas di dua alam memakai kulit dan paru-paru; contohnya katak dan salamander',
    ],
    correctIndex: 0,
    explanation:
      'Ekolokasi adalah sistem navigasi dan pendeteksian objek dengan memancarkan bunyi lalu menangkap gelombang pantulnya, dimiliki kelelawar dan lumba-lumba (serta paus bergigi).',
  },
];
