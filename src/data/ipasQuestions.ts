import type {
  HangarooEntry,
  IpasQuizQuestion,
  MatchingDeck,
  SimChallenge,
  WordSearchPuzzle,
} from '../types/app';

export const IPAS_QUIZ_BANK: IpasQuizQuestion[] = [
  // BAB 7 — CAHAYA
  {
    id: 'q_7a_1',
    bab: 7,
    topicId: 'bab7_a',
    topicLabel: 'Bab 7A • Merambat & Memantul',
    question:
      'Ian menyusun 3 karton berlubang sejajar di depan senter sehingga cahaya terlihat di layar. Saat karton tengah digeser sedikit ke samping, cahaya di layar hilang. Percobaan ini membuktikan bahwa ...',
    options: [
      'Cahaya merambat lurus dan tidak dapat membelok melewati karton',
      'Cahaya hanya bisa menembus kertas karton berwarna gelap',
      'Cahaya merambat lebih lambat daripada bunyi',
      'Senter kehabisan energi listrik ketika melewati karton kedua',
    ],
    correctIndex: 0,
    explanation:
      'Lubang yang tidak sejajar menghalangi jalur lurus berkas cahaya karena cahaya merambat lurus.',
    points: 20,
  },
  {
    id: 'q_7a_2',
    bab: 7,
    topicId: 'bab7_a',
    topicLabel: 'Bab 7A • Benda Tembus Cahaya',
    question:
      'Banu menutup jendela dengan plastik bening, kertas kalkir buram, dan papan kayu. Benda yang hanya meneruskan sebagian cahaya dan membuat objek di baliknya tampak samar adalah ...',
    options: [
      'Plastik bening (benda bening)',
      'Kertas kalkir (benda buram)',
      'Papan kayu (benda gelap)',
      'Cermin datar',
    ],
    correctIndex: 1,
    explanation:
      'Benda buram (translusen) seperti kertas kalkir dan kaca es meneruskan sebagian cahaya secara tersebar.',
    points: 20,
  },
  {
    id: 'q_7a_3',
    bab: 7,
    topicId: 'bab7_a',
    topicLabel: 'Bab 7A • Periskop & Cermin',
    question:
      'Dara merangkai periskop menggunakan dua cermin datar yang dipasang miring menghadap lubang intip dengan sudut ...',
    options: ['15 derajat', '45 derajat', '90 derajat lurus', '180 derajat'],
    correctIndex: 1,
    explanation:
      'Cermin pada periskop dimiringkan 45° sehingga sinar datar dari objek memantul 90° ke bawah lalu 90° lagi ke mata pengamat.',
    points: 20,
  },
  {
    id: 'q_7a_4',
    bab: 7,
    topicId: 'bab7_a',
    topicLabel: 'Bab 7A • Hukum Pemantulan',
    question:
      'Jika seberkas sinar laser mengenai cermin datar dengan sudut datang 35° terhadap garis normal, berapakah sudut pantulnya?',
    options: ['17,5°', '35°', '55°', '70°'],
    correctIndex: 1,
    explanation:
      'Menurut Hukum Pemantulan Cahaya, besar sudut datang selalu sama dengan besar sudut pantul.',
    points: 25,
  },
  {
    id: 'q_7b_1',
    bab: 7,
    topicId: 'bab7_b',
    topicLabel: 'Bab 7B • Misteri Bayangan',
    question:
      'Saat bermain wayang bayangan dengan senter, Ian ingin memperbesar bayangan boneka kertas di tembok tanpa mengubah ukuran bonekanya. Cara yang paling tepat adalah ...',
    options: [
      'Mendekatkan boneka kertas ke arah lampu senter',
      'Menjauhkan boneka kertas hingga menempel ke tembok',
      'Mengganti senter dengan lampu warna hijau',
      'Menggunakan boneka dari plastik bening transparan',
    ],
    correctIndex: 0,
    explanation:
      'Semakin dekat benda gelap ke sumber cahaya, semakin besar bayangan yang terbentuk di layar.',
    points: 20,
  },
  {
    id: 'q_7b_2',
    bab: 7,
    topicId: 'bab7_b',
    topicLabel: 'Bab 7B • Jam Matahari & Kulminasi',
    question:
      'Di Kota Pontianak yang berada di garis khatulistiwa, terjadi "Hari Tanpa Bayangan" sekitar tanggal 21 Maret dan 23 September pukul 12 siang karena ...',
    options: [
      'Matahari berada di sebelah barat laut sehingga bayangan menghilang ke timur',
      'Matahari berada tepat di atas kepala (zenit) sehingga bayangan jatuh tegak lurus di bawah benda',
      'Seluruh awan menutupi cahaya matahari sepanjang bulan Maret',
      'Cahaya matahari tidak memantul di garis khatulistiwa',
    ],
    correctIndex: 1,
    explanation:
      'Saat peristiwa kulminasi utama di khatulistiwa, posisi Matahari tepat 90° di atas kepala (zenit).',
    points: 25,
  },
  {
    id: 'q_7b_3',
    bab: 7,
    topicId: 'bab7_b',
    topicLabel: 'Bab 7B • Sifat Cahaya & Bayangan',
    question:
      'Ayah menyalakan senter yang sangat terang, lalu menggantinya dengan senter yang agak redup di posisi dan jarak yang sama. Bagaimana perubahan ukuran bayangan gelas keramik di dinding?',
    options: [
      'Bayangan menjadi jauh lebih besar ketika senter sangat terang',
      'Bayangan menjadi jauh lebih kecil ketika senter redup',
      'Ukuran bayangan tetap sama, hanya tingkat ketajaman/kontras gelap-terangnya yang berubah',
      'Bayangan berubah bentuk menjadi lingkaran',
    ],
    correctIndex: 2,
    explanation:
      'Kecerahan sumber cahaya tidak mengubah ukuran bayangan; ukuran bayangan ditentukan oleh jarak dan sudut sumber cahaya.',
    points: 25,
  },
  {
    id: 'q_7c_1',
    bab: 7,
    topicId: 'bab7_c',
    topicLabel: 'Bab 7C • Dispersi & Pelangi',
    question:
      'Ketika cahaya senter putih melewati prisma kaca bening, cahaya terurai menjadi tujuh warna pelangi. Peristiwa penguraian cahaya ini disebut ...',
    options: ['Dispersi', 'Resonansi', 'Ekolokasi', 'Absorpsi'],
    correctIndex: 0,
    explanation:
      'Dispersi adalah penguraian cahaya putih (polikromatik) menjadi spektrum warna pelangi akibat pembiasan tiap warna berbeda.',
    points: 20,
  },
  {
    id: 'q_7c_2',
    bab: 7,
    topicId: 'bab7_c',
    topicLabel: 'Bab 7C • Cakram Newton & RGB',
    question:
      'Roda warna pelangi milik Newton jika diputar dengan kecepatan sangat tinggi akan terlihat mata berwarna ...',
    options: [
      'Hitam legam',
      'Putih atau abu-abu terang',
      'Biru tua saja',
      'Merah menyala',
    ],
    correctIndex: 1,
    explanation:
      'Putaran cepat membuat kesan 7 warna di mata menyatu menjadi warna asal penyusunnya, yaitu putih.',
    points: 20,
  },
  {
    id: 'q_7c_3',
    bab: 7,
    topicId: 'bab7_c',
    topicLabel: 'Bab 7C • Pencampuran Cahaya RGB',
    question:
      'Jika senter cahaya Merah dan senter cahaya Hijau disorotkan pada titik yang sama di layar putih, warna cahaya baru yang muncul adalah ...',
    options: ['Ungu (Magenta)', 'Biru muda (Cyan)', 'Kuning', 'Hitam'],
    correctIndex: 2,
    explanation:
      'Pada pencampuran warna cahaya aditif (RGB), Merah + Hijau = Kuning; Merah + Biru = Magenta; Hijau + Biru = Cyan.',
    points: 25,
  },

  // BAB 8 — BUNYI
  {
    id: 'q_8a_1',
    bab: 8,
    topicId: 'bab8_a',
    topicLabel: 'Bab 8A • Sumber & Nada Bunyi',
    question:
      'Amati keempat senar gitar berikut. Senar mana yang menghasilkan bunyi bernada PALING TINGGI saat dipetik?',
    options: [
      'Senar tebal, panjang, dan kendur',
      'Senar tipis, pendek (ditekan di fret dekat bodi), dan tegang',
      'Senar tebal, panjang, dan tegang',
      'Senar sedang yang tidak ditekan sama sekali',
    ],
    correctIndex: 1,
    explanation:
      'Senar tipis, pendek, dan kencang bergetar paling cepat (frekuensi tertinggi) sehingga nadanya paling tinggi.',
    points: 20,
  },
  {
    id: 'q_8a_2',
    bab: 8,
    topicId: 'bab8_a',
    topicLabel: 'Bab 8A • Pita Suara & Telinga',
    question:
      'Mengapa saat berbicara pelan leher terasa bergetar halus, lalu saat berteriak keras getarannya terasa lebih kuat?',
    options: [
      'Karena pita suara menghasilkan bunyi dengan bergetar; suara keras memiliki amplitudo getaran lebih besar',
      'Karena paru-paru memantulkan cahaya ke tenggorokan',
      'Karena pita suara berubah menjadi benda padat saat berteriak',
      'Karena gendang telinga memancarkan gelombang radio',
    ],
    correctIndex: 0,
    explanation:
      'Sumber bunyi manusia adalah pita suara yang bergetar. Amplitudo getaran yang lebih besar menghasilkan bunyi lebih keras.',
    points: 20,
  },
  {
    id: 'q_8a_3',
    bab: 8,
    topicId: 'bab8_a',
    topicLabel: 'Bab 8A • Bagian Telinga',
    question:
      'Urutan jalannya bunyi hingga terdengar oleh otak kita yang benar adalah ...',
    options: [
      'Gendang telinga -> Daun telinga -> Otak -> Tulang pendengaran',
      'Daun telinga -> Saluran telinga -> Gendang telinga -> Tulang pendengaran -> Rumah siput (koklea) -> Saraf ke otak',
      'Rumah siput -> Daun telinga -> Gendang telinga -> Otak',
      'Saluran telinga -> Tulang pendengaran -> Daun telinga -> Otak',
    ],
    correctIndex: 1,
    explanation:
      'Gelombang bunyi ditangkap daun telinga, masuk saluran telinga, menggetarkan gendang telinga, diteruskan tulang pendengaran ke koklea dan saraf pendengaran.',
    points: 25,
  },
  {
    id: 'q_8b_1',
    bab: 8,
    topicId: 'bab8_b',
    topicLabel: 'Bab 8B • Medium Perambatan Bunyi',
    question:
      'Banu memalu paku di dekat jam dinding besi yang panjangnya 100 meter. Temannya menempelkan telinga ke ujung besi, sedangkan temannya yang lain berdiri di udara terbuka pada jarak yang sama. Siapakah yang mendengar suara palu lebih dahulu?',
    options: [
      'Teman yang berdiri di udara terbuka',
      'Teman yang menempelkan telinga ke besi (benda padat)',
      'Keduanya mendengar pada detik yang persis sama',
      'Tidak ada yang mendengar karena besi meredam bunyi',
    ],
    correctIndex: 1,
    explanation:
      'Bunyi merambat ~5.100 m/s pada besi (padat), jauh lebih cepat daripada di udara (~343 m/s).',
    points: 25,
  },
  {
    id: 'q_8b_2',
    bab: 8,
    topicId: 'bab8_b',
    topicLabel: 'Bab 8B • Ruang Hampa & Astronaut',
    question:
      'Para astronaut di luar angkasa mengenakan Snoopy Cap yang dilengkapi pemancar radio agar tetap dapat mengobrol karena ...',
    options: [
      'Gelombang radio dapat merambat melalui ruang hampa udara, sedangkan gelombang bunyi tidak bisa',
      'Suara manusia terlalu nyaring jika didengar di ruang angkasa',
      'Snoopy Cap mengubah suara menjadi sinar laser warna hijau',
      'Di ruang angkasa bunyi merambat 10 kali lebih cepat dari udara',
    ],
    correctIndex: 0,
    explanation:
      'Di ruang hampa tidak ada partikel medium bagi bunyi, sedangkan gelombang radio (elektromagnetik) dapat merambat di ruang hampa.',
    points: 25,
  },
  {
    id: 'q_8b_3',
    bab: 8,
    topicId: 'bab8_b',
    topicLabel: 'Bab 8B • Telepon Kaleng & Jarak',
    question:
      'Saat ambulans melintas menjauhi sekolah, suara sirenenya terdengar makin lemah karena ...',
    options: [
      'Frekuensi sirene langsung berhenti',
      'Energi gelombang bunyi menyebar ke area lebih luas sehingga intensitas yang sampai ke telinga berkurang',
      'Udara menyerap seluruh suara sirene dalam 1 meter',
      'Cahaya matahari menghalangi gelombang bunyi sirene',
    ],
    correctIndex: 1,
    explanation:
      'Semakin jauh jarak dari sumber bunyi, gelombang menyebar ke ruang yang lebih luas sehingga intensitas suara melemah.',
    points: 20,
  },
  {
    id: 'q_8c_1',
    bab: 8,
    topicId: 'bab8_c',
    topicLabel: 'Bab 8C • Gema vs Gaung',
    question:
      'Saat berlatih paduan suara di aula kosong berdinding beton sempit, suara terdengar bertumpuk tidak jelas karena bunyi pantul tiba sebelum suara asli selesai. Peristiwa ini disebut ...',
    options: ['Gema', 'Gaung (kerdam)', 'Dispersi', 'Refraksi'],
    correctIndex: 1,
    explanation:
      'Gaung terjadi di ruang sempit ketika pantulan datang menimpa suara asli. Gema terjadi di area luas setelah suara asli selesai.',
    points: 20,
  },
  {
    id: 'q_8c_2',
    bab: 8,
    topicId: 'bab8_c',
    topicLabel: 'Bab 8C • Peredam & Ekolokasi',
    question:
      'Manakah pasangan bahan yang paling efektif dipasang pada dinding bioskop untuk meredam gaung?',
    options: [
      'Kaca tebal dan keramik licin',
      'Pelat besi dan kaca cermin',
      'Busa akustik berpori, karpet tebal, dan tirai kain',
      'Batu marmer dan lempengan aluminium',
    ],
    correctIndex: 2,
    explanation:
      'Benda lunak dan berpori menyerap energi gelombang bunyi dan mengubahnya menjadi energi panas sangat kecil sehingga pantulan berkurang.',
    points: 20,
  },
  {
    id: 'q_8c_3',
    bab: 8,
    topicId: 'bab8_c',
    topicLabel: 'Bab 8C • Ekolokasi & Sonar',
    question:
      'Kapal riset laut memancarkan pulsa bunyi ke dasar samudra dan menerima pantulannya kembali 2 detik kemudian (cepat rambat bunyi di air laut 1.500 m/s). Berapa kedalaman laut di titik tersebut?',
    options: ['750 meter', '1.500 meter', '3.000 meter', '4.500 meter'],
    correctIndex: 1,
    explanation:
      'Bunyi menempuh jarak bolak-balik (2 × kedalaman). Maka kedalaman = (1.500 × 2) / 2 = 1.500 meter.',
    points: 30,
  },
];

export const SPIN_WHEEL_SEGMENTS = [
  { id: 'seg_7a', label: 'Cahaya Lurus & Pantul', topicId: 'bab7_a' as const, multiplier: 1, color: '#F59E0B' },
  { id: 'seg_7b', label: 'Misteri Bayangan', topicId: 'bab7_b' as const, multiplier: 2, color: '#0284C7' },
  { id: 'seg_7c', label: 'Pelangi & RGB', topicId: 'bab7_c' as const, multiplier: 1, color: '#10B981' },
  { id: 'seg_8a', label: 'Getaran & Nada', topicId: 'bab8_a' as const, multiplier: 2, color: '#8B5CF6' },
  { id: 'seg_8b', label: 'Medium Rambat', topicId: 'bab8_b' as const, multiplier: 1, color: '#EF4444' },
  { id: 'seg_8c', label: 'Gema & Ekolokasi', topicId: 'bab8_c' as const, multiplier: 3, color: '#0D9488' },
];

export const MATCHING_DECKS: MatchingDeck[] = [
  {
    id: 'match_bab7',
    bab: 7,
    title: 'Bab 7: Sifat Cahaya, Benda & Warna',
    pairs: [
      { id: 'm7_1', left: 'Benda Bening', right: 'Meneruskan hampir seluruh cahaya (kaca jendela)' },
      { id: 'm7_2', left: 'Benda Buram', right: 'Meneruskan sebagian cahaya secara samar (kertas kalkir)' },
      { id: 'm7_3', left: 'Periskop', right: 'Menggunakan 2 cermin datar bersudut 45°' },
      { id: 'm7_4', left: 'Cermin Cembung', right: 'Dipasang di tikungan tajam agar pandangan luas' },
      { id: 'm7_5', left: 'Dispersi', right: 'Penguraian cahaya putih menjadi 7 warna pelangi' },
      { id: 'm7_6', left: 'Hari Tanpa Bayangan', right: 'Matahari tepat di atas kepala (kulminasi/zenit)' },
    ],
  },
  {
    id: 'match_bab8',
    bab: 8,
    title: 'Bab 8: Getaran, Medium & Pantulan Bunyi',
    pairs: [
      { id: 'm8_1', left: 'Frekuensi (Hz)', right: 'Menentukan tinggi-rendah nada bunyi' },
      { id: 'm8_2', left: 'Amplitudo', right: 'Menentukan kuat-lemah volume bunyi' },
      { id: 'm8_3', left: 'Medium Padat', right: 'Menghantarkan bunyi paling cepat (~5.100 m/s)' },
      { id: 'm8_4', left: 'Ruang Hampa', right: 'Bunyi tidak merambat; astronaut pakai radio' },
      { id: 'm8_5', left: 'Gaung (Kerdam)', right: 'Bunyi pantul di ruang sempit menimpa suara asli' },
      { id: 'm8_6', left: 'Ekolokasi', right: 'Kelelawar & lumba-lumba membaca pantulan bunyi' },
    ],
  },
  {
    id: 'match_campur',
    bab: 'campur',
    title: 'Tantangan Campuran: Alat & Fenomena Bab 7–8',
    pairs: [
      { id: 'mc_1', left: 'Prisma Kaca', right: 'Membelokkan dan menguraikan spektrum warna' },
      { id: 'mc_2', left: 'Busa Akustik & Karpet', right: 'Benda lunak berpori peredam gaung di studio' },
      { id: 'mc_3', left: 'Gendang Telinga', right: 'Selaput tipis penerima getaran bunyi' },
      { id: 'mc_4', left: 'Jam Matahari', right: 'Penunjuk waktu tradisional berbasis arah bayangan' },
      { id: 'mc_5', left: 'Sonar / Fathometer', right: 'Alat pengukur kedalaman laut memakai pantulan bunyi' },
      { id: 'mc_6', left: 'Cakram Newton', right: 'Roda 7 warna yang tampak putih saat diputar cepat' },
    ],
  },
];

export const WORD_SEARCH_PUZZLES: WordSearchPuzzle[] = [
  {
    id: 'ws_bab7',
    bab: 7,
    title: 'Misi Kata Bab 7: Rahasia Cahaya & Warna',
    words: [
      { word: 'CAHAYA', clue: 'Energi gelombang yang membuat mata bisa melihat benda' },
      { word: 'CERMIN', clue: 'Permukaan sangat rata penghasil pantulan teratur' },
      { word: 'PRISMA', clue: 'Kaca segitiga pengurai cahaya putih menjadi pelangi' },
      { word: 'PELANGI', clue: 'Lengkungan 7 warna setelah hujan saat ada sinar matahari' },
      { word: 'BAYANGAN', clue: 'Area gelap di belakang benda gelap yang menghalangi cahaya' },
      { word: 'PERISKOP', clue: 'Alat intip kapal selam berisi dua cermin miring 45°' },
      { word: 'DISPERSI', clue: 'Peristiwa penguraian cahaya putih menjadi warna spektrum' },
    ],
  },
  {
    id: 'ws_bab8',
    bab: 8,
    title: 'Misi Kata Bab 8: Dunia Bunyi & Ekolokasi',
    words: [
      { word: 'GETARAN', clue: 'Gerak bolak-balik sumber bunyi di sekitar titik setimbang' },
      { word: 'MEDIUM', clue: 'Zat perantara (padat, cair, gas) tempat bunyi merambat' },
      { word: 'GEMA', clue: 'Bunyi pantul di area luas yang terdengar setelah suara asli' },
      { word: 'GAUNG', clue: 'Bunyi pantul di ruang sempit yang menimpa suara asli' },
      { word: 'SONAR', clue: 'Teknologi pantulan bunyi untuk mengukur kedalaman laut' },
      { word: 'NADA', clue: 'Tinggi rendahnya bunyi berdasarkan frekuensi' },
      { word: 'TELINGA', clue: 'Indra pendengar manusia yang memiliki selaput gendang' },
    ],
  },
];

export const HANGAROO_BANK: HangarooEntry[] = [
  {
    id: 'hg_1',
    bab: 7,
    word: 'PERISKOP',
    hint: 'Alat optik kapal selam yang memakai dua cermin datar miring 45° untuk melihat di balik penghalang.',
    category: 'Bab 7 • Alat Optik',
  },
  {
    id: 'hg_2',
    bab: 7,
    word: 'DISPERSI',
    hint: 'Peristiwa penguraian cahaya putih melalui prisma kaca menjadi spektrum warna Me-Ji-Ku-Hi-Bi-Ni-U.',
    category: 'Bab 7 • Cahaya & Warna',
  },
  {
    id: 'hg_3',
    bab: 7,
    word: 'KULMINASI',
    hint: 'Peristiwa saat Matahari tepat di titik puncak zenit sehingga memicu Hari Tanpa Bayangan di Pontianak.',
    category: 'Bab 7 • Bayangan & Matahari',
  },
  {
    id: 'hg_4',
    bab: 7,
    word: 'TRANSLUSEN',
    hint: 'Istilah ilmiah untuk benda buram (seperti kertas kalkir) yang meneruskan sebagian cahaya.',
    category: 'Bab 7 • Sifat Benda',
  },
  {
    id: 'hg_5',
    bab: 7,
    word: 'BAYANGAN',
    hint: 'Ruang gelap yang terbentuk di belakang benda gelap karena cahaya merambat lurus.',
    category: 'Bab 7 • Cahaya',
  },
  {
    id: 'hg_6',
    bab: 7,
    word: 'PEMBIASAN',
    hint: 'Pembelokan arah rambat cahaya saat berpindah dari udara ke air atau kaca prisma.',
    category: 'Bab 7 • Sifat Cahaya',
  },
  {
    id: 'hg_7',
    bab: 8,
    word: 'EKOLOKASI',
    hint: 'Kemampuan kelelawar dan lumba-lumba mendeteksi mangsa lewat pantulan bunyi ultrasonik.',
    category: 'Bab 8 • Pantulan Bunyi',
  },
  {
    id: 'hg_8',
    bab: 8,
    word: 'FREKUENSI',
    hint: 'Banyaknya getaran tiap detik (Hz) yang menentukan tinggi-rendah nada bunyi.',
    category: 'Bab 8 • Nada Bunyi',
  },
  {
    id: 'hg_9',
    bab: 8,
    word: 'AMPLITUDO',
    hint: 'Simpangan getaran terbesar yang menentukan kuat atau lemahnya bunyi.',
    category: 'Bab 8 • Kuat Bunyi',
  },
  {
    id: 'hg_10',
    bab: 8,
    word: 'FATHOMETER',
    hint: 'Nama lain alat sonar pengukur kedalaman laut dengan memanfaatkan pantulan bunyi di air.',
    category: 'Bab 8 • Teknologi Sonar',
  },
  {
    id: 'hg_11',
    bab: 8,
    word: 'GENDANG',
    hint: 'Bagian telinga berupa selaput tipis peka yang bergetar saat menerima bunyi (kata depan: ... telinga).',
    category: 'Bab 8 • Indra Pendengar',
  },
  {
    id: 'hg_12',
    bab: 8,
    word: 'MEREDAM',
    hint: 'Fungsi benda lunak berpori seperti busa akustik dan karpet di dinding studio musik (... bunyi).',
    category: 'Bab 8 • Akustik',
  },
];

export const SIM_CHALLENGES: SimChallenge[] = [
  {
    id: 'sc_lurus_1',
    simId: 'lurus',
    bab: 7,
    title: 'Analisis Uji Kompetensi: 3 Layar Berlubang (Ian, Banu, Dara)',
    prompt:
      'Coba geser layar tengah pada simulasi "Cahaya Merambat Lurus" hingga cahaya terhenti. Mengapa pada jarak jauh berkas senter yang masih menembus ketiga lubang terlihat sedikit melebar namun tetap dalam satu garis lurus?',
    hint: 'Amati garis sumbu cahaya dari bohlam senter yang melewati lubang tengah.',
    rewardCoins: 30,
    kind: 'case_study',
    options: [
      'Berkas cahaya berasal dari satu titik sumber lalu menyebar lurus membentuk kerucut cahaya tanpa membelok',
      'Layar kedua memantulkan cahaya ke belakang lalu mengarahkannya ke samping',
      'Udara di ruang kelas melengkungkan berkas cahaya ke bawah',
      'Lubang pada layar ketiga berfungsi sebagai prisma kaca',
    ],
    correctIndex: 0,
    explanation:
      'Semua sinar dari sumber cahaya tetap merambat lurus; bentuk berkas melebar karena sinar dari titik senter menyebar lurus ke pinggir lubang.',
  },
  {
    id: 'sc_bayangan_60',
    simId: 'bayangan',
    bab: 7,
    title: 'Misi Eksperimen: Bayangan Tepat 60 cm',
    prompt:
      'Atur posisi senter dan benda di simulasi "Misteri Bayangan" hingga terbaca tinggi bayangan di layar sekitar 60 cm (58–62 cm), lalu jawab: apa kesimpulan utamamu?',
    hint: 'Dekatkan senter ke benda atau jauhkan benda dari layar.',
    rewardCoins: 35,
    kind: 'case_study',
    options: [
      'Mendekatkan benda ke sumber cahaya membuat bayangan di layar membesar drastis',
      'Memperbesar kecerahan senter saja sudah memperbesar ukuran bayangan menjadi 60 cm',
      'Menempelkan benda rapat ke layar menghasilkan bayangan paling besar',
      'Menggeser senter ke atas membuat bayangan menghilang',
    ],
    correctIndex: 0,
    explanation:
      'Ukuran bayangan membesar ketika jarak sumber cahaya ke benda semakin kecil dibanding jarak benda ke layar.',
  },
  {
    id: 'sc_cermin_periskop',
    simId: 'cermin',
    bab: 7,
    title: 'Analisis Periskop A vs Periskop B',
    prompt:
      'Mengapa periskop dengan susunan cermin 45° (menghadap sumber lalu menghadap mata) berhasil menampilkan gambar pohon di balik tembok, sedangkan jika salah satu cermin diputar sembarang (90° atau 0°) gambar menghilang?',
    hint: 'Aktifkan periskop di simulasi "Periskop & Cermin" dan amati sudut pantul 45°.',
    rewardCoins: 30,
    kind: 'case_study',
    options: [
      'Cermin 45° membelokkan berkas sinar tepat 90° ke bawah tabung lalu 90° lurus ke mata pengamat',
      'Cermin 45° menyerap sinar matahari dan menciptakan cahaya baru di dalam tabung',
      'Cermin pada periskop bersifat buram sehingga meneruskan gambar lewat dinding tembok',
      'Karena cermin datar memancarkan bunyi ekolokasi',
    ],
    correctIndex: 0,
    explanation:
      'Dua cermin datar bersudut 45° membelokkan berkas cahaya 90° dua kali berturut-turut sehingga sejajar masuk ke mata.',
  },
  {
    id: 'sc_matahari_pontianak',
    simId: 'matahari',
    bab: 7,
    title: 'Misteri Hari Tanpa Bayangan di Pontianak',
    prompt:
      'Pilih kota Pontianak pada simulasi "Jam Matahari", atur bulan ke Maret atau September dan jam ke 12:00. Apa yang terjadi pada panjang bayangan tongkat?',
    hint: 'Perhatikan angka panjang bayangan dan sudut matahari pada pembacaan simulasi.',
    rewardCoins: 35,
    kind: 'case_study',
    options: [
      'Panjang bayangan menjadi ~0 cm karena Matahari tepat di titik zenit (90°) di atas garis khatulistiwa',
      'Panjang bayangan mencapai 5 meter mengarah ke selatan',
      'Bayangan tetap panjang ke timur karena rotasi bulan',
      'Matahari terbenam pada pukul 12:00 siang di Pontianak',
    ],
    correctIndex: 0,
    explanation:
      'Pada titik balik ekuinoks Maret & September pukul 12:00, kota di ekuator seperti Pontianak mengalami kulminasi tepat di atas kepala (0 cm bayangan).',
  },
  {
    id: 'sc_medium_banu',
    simId: 'medium',
    bab: 8,
    title: 'Analisis Banu Memalu Jam Dinding vs Udara',
    prompt:
      'Uji balapan rambat bunyi di simulasi "Tempat Merambat Bunyi". Pada jarak 100 meter, bandingkan waktu tempuh bunyi di Besi (padat) dengan Udara (gas). Mengapa rel kereta atau pipa besi terdengar jauh lebih cepat?',
    hint: 'Klik tombol "Lombakan Semua!" di simulasi Tempat Merambat Bunyi.',
    rewardCoins: 30,
    kind: 'case_study',
    options: [
      'Partikel zat padat tersusun sangat rapat sehingga getaran merambat hampir 15 kali lebih cepat (~5.100 m/s vs 343 m/s)',
      'Karena besi berwarna mengkilap sehingga memantulkan cahaya bersama bunyi',
      'Karena udara menghentikan getaran setelah 10 meter',
      'Karena kecepatan bunyi di udara lebih cepat daripada di air dan besi',
    ],
    correctIndex: 0,
    explanation:
      'Kerapatan partikel zat padat memungkinkan tumbukan getaran berlangsung jauh lebih cepat dibanding cairan apalagi gas.',
  },
  {
    id: 'sc_gema_gaung',
    simId: 'gema',
    bab: 8,
    title: 'Analisis Ruang Studio & Tebing Gunung',
    prompt:
      'Bandingkan suara kata "HALO" pada jarak dinding 8 m (Gaung) dan 70 m (Gema) di simulasi "Gema vs Gaung". Apa perbedaan utama keduanya bagi pendengar?',
    hint: 'Coba ubah jarak dinding pada simulasi dan dengarkan/amati grafik gelombang pantulnya.',
    rewardCoins: 30,
    kind: 'case_study',
    options: [
      'Pada gema (jarak jauh), bunyi pantul terdengar jelas SETELAH suara asli selesai; pada gaung (ruang sempit), pantulan menimpa suara asli',
      'Gaung hanya terjadi di luar angkasa, sedangkan gema hanya terjadi di dalam air',
      'Gema merusak gendang telinga karena frekuensinya 0 Hz',
      'Gaung membuat suara terdengar dua kali setelah 10 detik',
    ],
    correctIndex: 0,
    explanation:
      'Waktu tempuh pantul di ruang sempit < 0,1 detik sehingga menumpuk dengan ucapan asli (gaung), sedangkan di tebing jauh pantulan datang terpisah jelas (gema).',
  },
  {
    id: 'sc_ekolokasi_kedalaman',
    simId: 'ekolokasi',
    bab: 8,
    title: 'Analisis Sonar Kapal & Kelelawar',
    prompt:
      'Pada simulasi "Ekolokasi & Sonar", nyalakan sonar kapal atau pindai kelelawar. Jika waktu tempuh bolak-balik sinyal sonar di air laut (1.500 m/s) adalah 0,4 detik, berapakah kedalaman dasar laut atau posisi objek tersebut?',
    hint: 'Ingat rumus kedalaman: s = (v × t_bolak_balik) / 2.',
    rewardCoins: 35,
    kind: 'case_study',
    options: ['300 meter', '600 meter', '1.500 meter', '150 meter'],
    correctIndex: 0,
    explanation:
      'Total jarak bolak-balik = 1.500 × 0,4 = 600 m. Karena pergi dan pulang, kedalaman = 600 / 2 = 300 meter.',
  },
];
