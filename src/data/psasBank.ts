import type { PsasBankItem } from '../types/app';

export const PSAS_QUESTION_BANK: PsasBankItem[] = [
  // ==========================================
  // LEVEL MUDAH — Mengingat & Pemahaman Dasar
  // ==========================================
  {
    id: 'psas_1',
    sourceRef: 'PSAS PG No. 1',
    level: 'mudah',
    competency: 'Mengidentifikasi sifat fisik tokoh dalam teks naratif',
    narratives: [
      'Bacalah teks berikut: "Rino adalah anak kelas V yang rajin. Ia memiliki kulit sawo matang, rambut ikal, dan selalu datang tepat waktu ke sekolah." Yang termasuk ciri fisik Rino adalah ...',
      'Perhatikan kutipan cerita ini: "Rino duduk di kelas V dengan sikap disiplin. Kulitnya sawo matang, rambutnya ikal, dan ia tak pernah terlambat." Berdasarkan teks tersebut, gambaran fisik Rino tampak pada keterangan ...',
      'Dalam paragraf: "Rino siswa kelas V yang tekun. Ciri tubuhnya berkulit sawo matang dan berambut ikal, serta selalu tiba sebelum bel masuk berbunyi." Ciri fisik Rino sesuai bacaan yaitu ...',
    ],
    options: [
      'Kulit sawo matang dan rambut ikal',
      'Rajin belajar dan disiplin',
      'Selalu datang tepat waktu',
      'Suka menolong teman sekelas',
    ],
    correctIndex: 0,
    explanation:
      'Ciri fisik adalah ciri yang tampak secara lahiriah pada tubuh seseorang, yaitu kulit sawo matang dan rambut ikal.',
  },
  {
    id: 'psas_4',
    sourceRef: 'PSAS PG No. 4',
    level: 'mudah',
    competency: 'Menentukan sinonim (persamaan arti kata)',
    narratives: [
      'Cermati kalimat berikut: "Dito dikenal sebagai siswa yang rajin membaca buku di perpustakaan." Sinonim kata "rajin" adalah ...',
      'Dalam kalimat "Dito murid yang rajin menabung dan membaca di perpustakaan", kata yang memiliki arti sama (sinonim) dengan "rajin" ialah ...',
      'Persamaan makna atau sinonim dari kata "rajin" pada kalimat "Dito anak yang rajin belajar setiap sore" adalah ...',
    ],
    options: ['Giat', 'Malas', 'Lalai', 'Sombong'],
    correctIndex: 0,
    explanation:
      'Sinonim adalah persamaan makna kata. Sinonim kata rajin adalah giat atau tekun.',
  },
  {
    id: 'psas_5',
    sourceRef: 'PSAS PG No. 5',
    level: 'mudah',
    competency: 'Menentukan antonim (lawan kata)',
    narratives: [
      'Perhatikan kalimat ini: "Meskipun berasal dari keluarga sederhana, Mira tetap dermawan kepada teman-temannya." Antonim kata "dermawan" adalah ...',
      'Lawan kata (antonim) dari kata "dermawan" dalam kalimat "Mira anak yang sangat dermawan di kelasnya" ialah ...',
      '"Mira selalu dermawan membagi bekal kepada temannya." Kata yang berlawanan makna dengan "dermawan" adalah ...',
    ],
    options: ['Kikir', 'Murah hati', 'Ramah', 'Sopan'],
    correctIndex: 0,
    explanation:
      'Dermawan berarti suka memberi atau beramal. Lawan katanya (antonim) adalah kikir atau pelit.',
  },
  {
    id: 'psas_6',
    sourceRef: 'PSAS PG No. 6',
    level: 'mudah',
    competency: 'Mengidentifikasi ciri-ciri puisi akrostik',
    narratives: [
      'Puisi yang huruf awal setiap barisnya disusun membentuk sebuah kata atau nama tertentu dari atas ke bawah disebut ...',
      'Bila huruf pertama pada tiap larik puisi dirangkai vertikal sehingga terbaca menjadi sebuah kata (misalnya B-U-K-U), jenis puisi tersebut dinamakan ...',
      'Jenis puisi yang menjadikan huruf-huruf awal barisnya tersusun menjadi kata khusus secara tegak disebut ...',
    ],
    options: [
      'Puisi akrostik',
      'Puisi pantun',
      'Puisi bebas',
      'Puisi narasi',
    ],
    correctIndex: 0,
    explanation:
      'Puisi akrostik menggunakan huruf awal setiap baris untuk membentuk kata atau nama tertentu.',
  },
  {
    id: 'psas_8',
    sourceRef: 'PSAS PG No. 8',
    level: 'mudah',
    competency: 'Menggunakan kamus (KBBI) untuk mencari makna kata',
    narratives: [
      'Untuk mengetahui arti kata "tekun" secara baku dalam bahasa Indonesia, sumber rujukan yang paling tepat digunakan adalah ...',
      'Jika siswa kelas V ingin memeriksa makna resmi kata "tekun" sesuai kaidah bahasa Indonesia, ia sebaiknya membuka ...',
      'Rujukan utama untuk mencari arti baku dari kosakata "tekun" adalah ...',
    ],
    options: [
      'KBBI (Kamus Besar Bahasa Indonesia)',
      'Buku cerita bergambar',
      'Buku atlas geografi',
      'Ensiklopedia hewan laut',
    ],
    correctIndex: 0,
    explanation:
      'Kamus Besar Bahasa Indonesia (KBBI) adalah rujukan resmi arti kata bahasa Indonesia yang baku.',
  },
  {
    id: 'psas_9',
    sourceRef: 'PSAS PG No. 9',
    level: 'mudah',
    competency: 'Mengidentifikasi bagian-bagian buku',
    narratives: [
      'Bagian buku yang memuat daftar judul bab beserta nomor halamannya secara urut disebut ...',
      'Agar pembaca cepat menemukan halaman sebuah bab di dalam buku, bagian yang harus dilihat adalah ...',
      'Halaman awal buku yang menyajikan susunan bab dan letak halamannya dinamakan ...',
    ],
    options: [
      'Daftar isi',
      'Kata pengantar',
      'Sampul belakang',
      'Glosarium',
    ],
    correctIndex: 0,
    explanation:
      'Daftar isi membantu pembaca menelusuri judul bab dan subbab beserta nomor halamannya.',
  },
  {
    id: 'psas_13',
    sourceRef: 'PSAS PG No. 13',
    level: 'mudah',
    competency: 'Mengidentifikasi kata tanya dan fungsinya',
    narratives: [
      'Kata tanya yang tepat digunakan untuk menanyakan alasan atau sebab terjadinya suatu peristiwa adalah ...',
      'Untuk menggali informasi mengenai sebab munculnya suatu kejadian dalam wawancara, kata tanya yang dipakai yaitu ...',
      'Jika kamu ingin mengetahui alasan terjadinya banjir dalam teks berita, kalimat tanya diawali kata ...',
    ],
    options: ['Mengapa', 'Siapa', 'Di mana', 'Berapa'],
    correctIndex: 0,
    explanation:
      'Kata tanya "mengapa" menanyakan sebab atau alasan terjadinya suatu peristiwa.',
  },
  {
    id: 'psas_14',
    sourceRef: 'PSAS PG No. 14',
    level: 'mudah',
    competency: 'Mengidentifikasi kalimat tanya sesuai konteks',
    narratives: [
      'Perhatikan kalimat: "Sinta gemar membaca buku cerita di perpustakaan setiap hari Jumat." Kalimat tanya yang jawabannya "di perpustakaan" adalah ...',
      'Jawaban yang tersedia berbunyi: "di perpustakaan". Berdasarkan informasi "Sinta gemar membaca di perpustakaan setiap Jumat", pertanyaan yang sesuai ialah ...',
      'Kalimat tanya yang paling tepat untuk memperoleh jawaban keterangan tempat dari kalimat "Sinta gemar membaca buku cerita di perpustakaan setiap Jumat" adalah ...',
    ],
    options: [
      'Di mana Sinta gemar membaca buku cerita?',
      'Kapan Sinta gemar membaca buku cerita?',
      'Siapa yang gemar membaca buku cerita?',
      'Mengapa Sinta gemar membaca buku cerita?',
    ],
    correctIndex: 0,
    explanation:
      'Karena yang ditanyakan adalah keterangan tempat ("di perpustakaan"), kata tanya yang tepat adalah "Di mana".',
  },
  {
    id: 'psas_16',
    sourceRef: 'PSAS PG No. 16',
    level: 'mudah',
    competency: 'Menerapkan imbuhan me- pada kata dasar (peluluhan t)',
    narratives: [
      'Kata dasar "tulis" apabila diberi awalan (imbuhan) "me-" akan berubah bentuk menjadi ...',
      'Bentuk kata berimbuhan yang baku dari gabungan awalan "me-" dan kata dasar "tulis" adalah ...',
      'Imbuhan "me-" + "tulis" mengalami peluluhan konsonan awal sehingga menjadi kata ...',
    ],
    options: ['Menulis', 'Mentulis', 'Mengtulis', 'Melulis'],
    correctIndex: 0,
    explanation:
      'Huruf awal "t" pada kata dasar "tulis" luluh ketika bertemu awalan "me-", sehingga menjadi "menulis".',
  },
  {
    id: 'psas_18',
    sourceRef: 'PSAS PG No. 18',
    level: 'mudah',
    competency: 'Mengidentifikasi jenis hobi positif',
    narratives: [
      'Kegiatan positif yang dilakukan secara rutin untuk mengisi waktu luang dengan rasa senang disebut ...',
      'Aktivitas kegemaran seperti melukis, berkebun, atau bermain musik di waktu senggang dikenal dengan istilah ...',
      'Pilihan kegiatan menyenangkan yang dikerjakan di luar jam belajar wajib demi menyalurkan minat dan bakat adalah ...',
    ],
    options: ['Hobi', 'Tugas wajib', 'Hukuman', 'Kewajiban'],
    correctIndex: 0,
    explanation:
      'Hobi adalah kegiatan rekreasi atau kegemaran yang dilakukan pada waktu luang untuk menenangkan pikiran dan mengasah bakat.',
  },
  {
    id: 'psas_19',
    sourceRef: 'PSAS PG No. 19',
    level: 'mudah',
    competency: 'Menentukan imbuhan me- pada kata dasar tuang',
    narratives: [
      'Bentuk kata yang benar setelah kata dasar "tuang" diberi awalan "me-" adalah ...',
      'Dalam kalimat prosedur "Adik ... air hangat ke dalam gelas", kata dasar "tuang" berimbuhan "me-" yang tepat adalah ...',
      'Penulisan kata baku dari "me- + tuang" sesuai kaidah peluluhan huruf T yaitu ...',
    ],
    options: ['Menuang', 'Mentung', 'Mengtuang', 'Memtuang'],
    correctIndex: 0,
    explanation:
      'Sama seperti tulis -> menulis, kata dasar "tuang" berawalan t luluh menjadi "menuang".',
  },

  // ==========================================
  // LEVEL SEDANG — Aplikasi & Pemahaman Konteks
  // ==========================================
  {
    id: 'psas_2',
    sourceRef: 'PSAS PG No. 2',
    level: 'sedang',
    competency: 'Mengidentifikasi sifat nonfisik (karakter) tokoh',
    narratives: [
      'Dari teks tentang Rino ("Rino anak kelas V yang rajin, berkulit sawo matang, berambut ikal, dan selalu datang tepat waktu"), manakah yang merupakan sifat nonfisik Rino?',
      'Berbeda dari warna kulit atau jenis rambut, sifat nonfisik menggambarkan watak/kepribadian tokoh. Pada deskripsi Rino tersebut, sifat nonfisiknya adalah ...',
      'Berdasarkan cerita Rino yang selalu datang tepat waktu dan rajin, manakah pasangan pernyataan yang menunjukkan sifat nonfisik?',
    ],
    options: [
      'Rajin dan disiplin',
      'Kulit sawo matang',
      'Rambut ikal hitam',
      'Tinggi badan sedang',
    ],
    correctIndex: 0,
    explanation:
      'Sifat nonfisik berkaitan dengan watak, sikap, dan perilaku tokoh, yaitu rajin dan disiplin.',
  },
  {
    id: 'psas_3',
    sourceRef: 'PSAS PG No. 3',
    level: 'sedang',
    competency: 'Menentukan amanat teks naratif',
    narratives: [
      'Bacalah cuplikan ini: "Setiap hari, Nisa membantu ibunya merapikan dagangan sebelum berangkat sekolah. Ia tidak pernah mengeluh karena ingin meringankan pekerjaan orang tuanya." Amanat dari teks tersebut adalah ...',
      'Kisah Nisa bercerita bahwa sebelum pergi ke sekolah, ia selalu ikhlas menolong ibunya membereskan dagangan tanpa mengeluh. Pesan moral yang dapat diteladani dari cerita Nisa ialah ...',
      'Nilai keteladanan atau amanat yang disampaikan oleh pengarang melalui sikap Nisa membantu ibunya setiap pagi adalah ...',
    ],
    options: [
      'Kita harus rajin membantu orang tua dengan ikhlas',
      'Kita harus berdagang sebelum masuk kelas',
      'Kita boleh mengeluh jika pekerjaan terasa berat',
      'Kita sebaiknya bangun siang agar tidak lelah',
    ],
    correctIndex: 0,
    explanation:
      'Amanat adalah pesan kebaikan cerita. Tokoh Nisa mengajarkan sikap ikhlas membantu orang tua.',
  },
  {
    id: 'psas_7',
    sourceRef: 'PSAS PG No. 7',
    level: 'sedang',
    competency: 'Melengkapi puisi akrostik secara runtut',
    narratives: [
      'Amati puisi akrostik kata "BUKU" berikut:\nB = Banyak ilmu di dalamnya\nU = Untuk membuka cakrawala dunia\nK = Kita baca setiap hari\nU = ...\nBaris terakhir yang paling tepat untuk melengkapi huruf U adalah ...',
      'Sebuah puisi akrostik bertema "BUKU" sudah memiliki baris B, U, K. Agar maknanya menyatu dengan manfaat membaca dan dimulai dengan huruf U, larik penutup yang tepat adalah ...',
      'Lengkapi akrostik "BUKU" di bawah ini:\nB: Banyak ilmu di dalamnya\nU: Untuk membuka cakrawala dunia\nK: Kita baca setiap hari\nU: [ ... ]\nPilihan baris yang sesuai aturan akrostik dan isi puisi yaitu ...',
    ],
    options: [
      'Usaha kecil demi masa depan cerah',
      'Membeli mainan baru di toko',
      'Bermain bola di halaman rumah',
      'Tidur siang di atas kasur empuk',
    ],
    correctIndex: 0,
    explanation:
      'Baris akrostik terakhir wajib diawali huruf U dan selaras dengan tema manfaat membaca buku.',
  },
  {
    id: 'psas_10',
    sourceRef: 'PSAS PG No. 10',
    level: 'sedang',
    competency: 'Mengurutkan alur penerbitan buku',
    narratives: [
      'Urutan proses pembuatan sebuah buku hingga terbit dan siap dibaca masyarakat yang benar adalah ...',
      'Sebelum sampai di rak toko buku, sebuah karya melewati beberapa tahap. Manakah susunan alur penerbitan buku yang runtut dari awal hingga akhir?',
      'Perhatikan proses penerbitan berikut: mencetak, menulis naskah, mendesain ilustrasi/tata letak, dan menyunting. Urutan yang benar dari langkah pertama adalah ...',
    ],
    options: [
      'Menulis naskah -> Menyunting -> Membuat ilustrasi & tata letak -> Mencetak -> Menerbitkan',
      'Mencetak -> Menulis naskah -> Menyunting -> Menerbitkan',
      'Menerbitkan -> Mengilustrasi -> Menyunting -> Menulis naskah',
      'Menyunting -> Menerbitkan -> Menulis naskah -> Mencetak',
    ],
    correctIndex: 0,
    explanation:
      'Naskah ditulis penulis, diperiksa/disunting editor, dilengkapi ilustrasi & tata letak, dicetak percetakan, lalu diterbitkan.',
  },
  {
    id: 'psas_11',
    sourceRef: 'PSAS PG No. 11',
    level: 'sedang',
    competency: 'Mengenal profesi dalam penerbitan buku',
    narratives: [
      'Profesi dalam dunia penerbitan buku yang bertugas menggambar dan menciptakan visual pendukung isi cerita disebut ...',
      'Ketika membaca buku cerita anak bergambar, orang yang merancang gambar tokoh dan suasana cerita dikenal sebagai ...',
      'Dalam tim penerbitan buku, ahli yang bertanggung jawab membuat gambar ilustrasi agar isi buku lebih menarik adalah ...',
    ],
    options: ['Ilustrator', 'Editor', 'Desainer grafis sampul', 'Distributor'],
    correctIndex: 0,
    explanation:
      'Ilustrator bertugas menggambar ilustrasi cerita; editor menyunting bahasa/isi naskah; distributor menyalurkan buku.',
  },
  {
    id: 'psas_12',
    sourceRef: 'PSAS PG No. 12',
    level: 'sedang',
    competency: 'Mengenali majas metafora dan maknanya',
    narratives: [
      'Perhatikan kalimat: "Bagus dijuluki bintang kelas karena prestasi dan sikap teladannya." Kalimat tersebut menggunakan majas ...',
      'Ungkapan kiasan "bintang kelas" pada kalimat "Bagus adalah bintang kelas di sekolah kami" termasuk jenis majas ...',
      'Gaya bahasa yang membandingkan sesuatu secara langsung tanpa kata penghubung "seperti/bagaikan", misalnya pada kalimat "Bagus merupakan bintang kelas", disebut majas ...',
    ],
    options: ['Metafora', 'Personifikasi', 'Hiperbola', 'Simile'],
    correctIndex: 0,
    explanation:
      'Metafora membandingkan langsung suatu hal dengan hal lain secara kiasan (contoh: bintang kelas, kutu buku, buah tangan).',
  },
  {
    id: 'psas_15',
    sourceRef: 'PSAS PG No. 15',
    level: 'sedang',
    competency: 'Mengidentifikasi contoh kalimat bermajas personifikasi',
    narratives: [
      'Manakah di antara kalimat berikut yang menggunakan majas personifikasi (mengumpamakan benda mati seolah hidup seperti manusia)?',
      'Majas personifikasi memberikan sifat manusia kepada benda tidak bernyawa. Kalimat yang mengandung majas personifikasi ialah ...',
      'Pilihlah satu kalimat yang menunjukkan majas personifikasi dengan tepat!',
    ],
    options: [
      'Angin malam berbisik lembut di antara dedaunan',
      'Rafi merupakan bintang lapangan di tim sepak bola',
      'Suaranya menggelegar membelah angkasa',
      'Ibu membeli buku tulis di koperasi sekolah',
    ],
    correctIndex: 0,
    explanation:
      'Kata "berbisik lembut" adalah sifat manusia yang disematkan pada benda mati ("angin malam"), sehingga merupakan majas personifikasi.',
  },
  {
    id: 'psas_17',
    sourceRef: 'PSAS PG No. 17',
    level: 'sedang',
    competency: 'Memahami aturan peluluhan imbuhan me- (KPTS)',
    narratives: [
      'Kata dasar "sapu" mendapat imbuhan "me-" yang tepat menjadi ...',
      'Perhatikan kata dasar berawalan huruf S berikut: "sapu". Jika digabungkan dengan awalan "me-", bentuk bakunya adalah ...',
      'Sesuai aturan peluluhan konsonan K-P-T-S yang diikuti huruf vokal, gabungan "me- + sapu" berubah menjadi ...',
    ],
    options: ['Menyapu', 'Mensapu', 'Mesapu', 'Mengsapu'],
    correctIndex: 0,
    explanation:
      'Huruf awal "s" pada kata dasar "sapu" luluh menjadi "ny" saat diberi awalan "me-", menjadi "menyapu".',
  },
  {
    id: 'psas_21',
    sourceRef: 'PSAS PG No. 21',
    level: 'sedang',
    competency: 'Membaca informasi tersurat dalam infografik',
    hasInfografik: true,
    narratives: [
      'Perhatikan infografik "Manfaat Hobi Positif untuk Siswa" di atas! Berdasarkan infografik tersebut, tujuan utama adanya gambar infografik tersebut adalah untuk menunjukkan ...',
      'Amati data pada infografik di samping! Isi pokok yang disampaikan melalui infografik "Manfaat Hobi Positif untuk Siswa" adalah ...',
      'Berdasarkan kartu infografik hobi siswa tersebut, hal utama yang dijelaskan kepada pembaca ialah ...',
    ],
    options: [
      'Manfaat hobi positif bagi siswa',
      'Cara membeli peralatan melukis mahal',
      'Jenis makanan sehat untuk sarapan',
      'Jadwal pelajaran matematika kelas 5',
    ],
    correctIndex: 0,
    explanation:
      'Judul dan tiga poin utama infografik menjelaskan manfaat memiliki hobi positif bagi siswa.',
  },
  {
    id: 'psas_22',
    sourceRef: 'PSAS PG No. 22',
    level: 'sedang',
    competency: 'Menarik informasi pendukung dari infografik',
    hasInfografik: true,
    narratives: [
      'Berdasarkan infografik "Manfaat Hobi Positif untuk Siswa", selain mengurangi stres dan meningkatkan keterampilan, manfaat ketiga yang tertulis adalah ...',
      'Lihat kembali tiga poin pada infografik hobi! Salah satu manfaat hobi positif yang tercantum secara langsung di infografik tersebut yaitu ...',
      'Manakah pernyataan yang sesuai dengan daftar isi infografik "Manfaat Hobi Positif untuk Siswa"?',
    ],
    options: [
      'Menambah pertemanan dengan sesama penyuka hobi',
      'Membuat siswa lupa mengerjakan tugas sekolah',
      'Menambah biaya belanja buku tiap minggu',
      'Mengurangi waktu istirahat di malam hari',
    ],
    correctIndex: 0,
    explanation:
      'Pada infografik tertulis jelas tiga poin: Mengurangi Stres, Meningkatkan Keterampilan, dan Menambah Pertemanan.',
  },

  // ==========================================
  // LEVEL WNI SULIT — Analisis Mendalam, HOTS & Variasi Kisi-Kisi
  // ==========================================
  {
    id: 'psas_20',
    sourceRef: 'PSAS PG No. 20',
    level: 'wni_sulit',
    competency: 'Menentukan kata dasar & analisis imbuhan me- tanpa peluluhan',
    narratives: [
      'Perhatikan kalimat: "Ayah memotong ranting pohon agar halaman rumah tampak rapi." Kata dasar dari kata berimbuhan "memotong" serta alasan perubahan bunyinya adalah ...',
      'Dalam kalimat "Ayah memotong dahan kering di kebun", bentuk dasar kata "memotong" dan kaidah pembentukannya yang benar ialah ...',
      'Analisislah pembentukan kata "memotong" pada kalimat "Ayah memotong dahan pohon": kata dasarnya adalah ...',
    ],
    options: [
      'Potong; huruf p luluh karena bertemu awalan me- sehingga menjadi memotong',
      'Motong; huruf m bertambah tanpa ada konsonan yang luluh',
      'Tong; mendapat sisipan emo- di bagian tengah kata',
      'Potong; huruf p tetap dipertahankan menjadi mempotong',
    ],
    correctIndex: 0,
    explanation:
      'Kata dasar "potong" berawalan huruf P (termasuk KPTS) dan huruf keduanya vokal (o), sehingga luluh menjadi "memotong".',
  },
  {
    id: 'psas_23',
    sourceRef: 'PSAS PG No. 23',
    level: 'wni_sulit',
    competency: 'Mengidentifikasi unsur kalimat efektif dan fungsi imbuhan',
    narratives: [
      'Manakah kalimat berikut yang menggunakan imbuhan me- secara BAKU sesuai aturan EYD dan kaidah peluluhan KPTS?',
      'Bacalah keempat kalimat di bawah ini dengan cermat! Kalimat yang seluruh kata berimbuhannya baku tanpa kesalahan peluluhan ialah ...',
      'Guru memeriksa tugas mengarang siswa kelas V. Kalimat mana yang penulisan kata berimbuhan "me-" nya paling tepat?',
    ],
    options: [
      'Lani menyiram tanaman bunga di halaman setiap pagi',
      'Kakak sedang mensapu debu di teras belakang rumah',
      'Adi mentulis surat undangan ulang tahun untuk sahabatnya',
      'Petani itu memcangkul tanah sawah sebelum hujan turun',
    ],
    correctIndex: 0,
    explanation:
      'Bentuk baku: menyiram (me-+siram, benar), sedangkan mensapu -> menyapu, mentulis -> menulis, memcangkul -> mencangkul.',
  },
  {
    id: 'psas_24',
    sourceRef: 'PSAS PG No. 24',
    level: 'wni_sulit',
    competency: 'Menghubungkan isi infografik dengan kesimpulan logis',
    hasInfografik: true,
    narratives: [
      'Simak kembali infografik "Manfaat Hobi Positif untuk Siswa" di atas. Jika seorang siswa merasa bosan setelah ujian lalu bergabung dengan klub melukis di sekolah, dampak mana saja yang langsung ia peroleh sekaligus sesuai infografik?',
      'Berdasarkan isi infografik hobi siswa, manakah kesimpulan analisis yang paling tepat saat seorang murid rutin mengikuti ekstrakurikuler hobi positif bersama teman sebayanya?',
      'Kaitkan ilustrasi infografik dengan situasi nyata: "Budi stres menghadapi banyak tugas, lalu ia rutin bermain bulu tangkis bersama teman barunya." Hal tersebut membuktikan kombinasi manfaat infografik berupa ...',
    ],
    options: [
      'Mengurangi stres sekaligus meningkatkan keterampilan dan menambah pertemanan',
      'Hanya membuang waktu belajar tanpa menambah keterampilan apa pun',
      'Membuat siswa hanya mahir berbicara tanpa pernah berlatih keterampilan',
      'Menghilangkan kebutuhan siswa terhadap buku pelajaran di kelas',
    ],
    correctIndex: 0,
    explanation:
      'Mengikuti kegiatan hobi secara bersama-sama memenuhi ketiga pilar manfaat infografik: mengurangi stres, mengasah keterampilan, dan memperluas pertemanan.',
  },
  {
    id: 'psas_25',
    sourceRef: 'PSAS PG No. 25 & Kisi-Kisi Uraian',
    level: 'wni_sulit',
    competency: 'Menganalisis kesalahan penulisan & menyunting kalimat majas',
    narratives: [
      'Perhatikan dua kalimat berikut:\n(1) "Ibu membawa buah tangan dari Bandung untuk kami."\n(2) "Kamarnya berantakan bagaikan kapal pecah."\nAnalisis yang tepat mengenai penggunaan majas pada kedua kalimat di atas adalah ...',
      'Bandingkan kedua kutipan:\nKalimat 1: "Ibu membawa buah tangan dari Bandung."\nKalimat 2: "Suara bel sekolah memanggil siswa masuk ke kelas."\nPernyataan paling tepat mengenai jenis majas keduanya adalah ...',
      'Analisislah perbedaan gaya bahasa:\n(A) "Buah tangan" dalam "Ayah membawakan buah tangan"\n(B) "Ombak berlari mengejar pantai"\nKesimpulan analisis yang benar adalah ...',
    ],
    options: [
      'Kalimat pertama bermakna kiasan langsung (metafora: buah tangan = oleh-oleh), sedangkan kalimat kedua memberi sifat manusia/perumpamaan (personifikasi/asosiasi)',
      'Keduanya tidak mengandung majas sama sekali karena bermakna sebenarnya (denotatif)',
      'Buah tangan berarti tangan manusia yang terbuat dari buah-buahan segar',
      'Kalimat kedua termasuk puisi akrostik karena memiliki rima di akhir kata',
    ],
    correctIndex: 0,
    explanation:
      'Metafora/idiom ("buah tangan" = oleh-oleh) membandingkan/mengkiaskan secara langsung, sedangkan "ombak berlari" atau "bel memanggil" menghidupkan benda mati (personifikasi).',
  },
  {
    id: 'psas_wni_26',
    sourceRef: 'Adaptasi PSAS Isian & Kisi-Kisi No. 10–12',
    level: 'wni_sulit',
    competency: 'Mengevaluasi peran editor vs ilustrator vs penulis dan peluluhan konsonan rangkap',
    narratives: [
      'Perhatikan dua pernyataan tentang dunia perbukuan dan kaidah imbuhan:\n(1) Naskah cerita selesai ditulis, tetapi masih banyak salah ketik dan kalimat kurang runtut -> diserahkan ke ...\n(2) Kata dasar "kritik" dan "proses" jika diberi awalan "me-" menjadi ...\nPasangan jawaban yang paling tepat adalah ...',
      'Pada proses penerbitan buku, siapa yang bertugas memeriksa kelogisan alur serta memperbaiki ejaan naskah, dan bagaimana penulisan baku dari "me- + kritik" (awal kata konsonan rangkap kr-)?',
      'Tentukan kombinasi paling akurat: (i) profesi penyunting bahasa/ejaan buku; dan (ii) bentuk baku gabungan imbuhan "me- + proses" (konsonan rangkap pr-):',
    ],
    options: [
      'Editor; serta "mengkritik" / "memproses" (konsonan rangkap kr-/pr- tidak luluh)',
      'Ilustrator; serta "mengritik" / "memroses" (konsonan pertama wajib luluh)',
      'Distributor; serta "mekritik" / "meproses" (tidak memakai sengau)',
      'Pencetak; serta "mengkritikkan" tanpa peran penyunting',
    ],
    correctIndex: 0,
    explanation:
      'Editor bertugas menyunting ejaan dan isi naskah. Selain itu, kata berawalan gugus konsonan (kr-, pr-, tr-, st-) TIDAK luluh: mengkritik, memproses.',
  },
  {
    id: 'psas_wni_27',
    sourceRef: 'Adaptasi PSAS Uraian & Kisi-Kisi No. 13–17',
    level: 'wni_sulit',
    competency: 'Menentukan kalimat tanya analitis dan peluluhan K-P-T-S',
    narratives: [
      'Bacalah teks singkat berikut: "Warga Desa Sukamaju bergotong royong membersihkan selokan pada Minggu pagi karena hujan deras semalam membuat air meluap ke jalan." Jika seorang wartawan cilik ingin menggali alasan warga bekerja bakti sekaligus cara kerjanya, pasangan kalimat tanya yang paling tepat adalah ...',
      'Berdasarkan informasi "Setiap Minggu pagi warga Sukamaju membersihkan selokan akibat luapan hujan semalam", pertanyaan mana yang menggali aspek sebab sekaligus proses kejadian?',
      'Untuk mewawancarai ketua RT mengenai latar belakang penyebab dan proses kerja bakti pembersihan selokan tersebut, dua pertanyaan efektif yang harus diajukan ialah ...',
    ],
    options: [
      '"Mengapa warga membersihkan selokan?" dan "Bagaimana warga mengatur pembagian tugas saat bergotong royong?"',
      '"Siapa nama kepala desa?" dan "Berapa harga cangkul di pasar?"',
      '"Kapan hari Minggu berikutnya?" dan "Di mana warga membeli sarapan?"',
      '"Apakah selokan itu panjang?" dan "Berapa jumlah rumah di kota lain?"',
    ],
    correctIndex: 0,
    explanation:
      'Kata tanya "Mengapa" menggali sebab/alasan (karena luapan hujan semalam), sedangkan "Bagaimana" menggali cara/proses pelaksanaan.',
  },
  {
    id: 'psas_wni_28',
    sourceRef: 'Adaptasi PSAS HOTS & Kisi-Kisi Bab 1–3',
    level: 'wni_sulit',
    competency: 'Menelaah antonim, sinonim, dan bagian pelengkap buku nonfiksi',
    narratives: [
      'Seorang siswa sedang membaca buku pengetahuan tentang tata surya. Ia menemukan istilah asing "ekuinoks" di halaman 45. Bagian di akhir buku manakah yang harus ia buka untuk menemukan definisi ringkas istilah tersebut, dan apakah antonim dari kata "asing" dalam konteks kalimat itu?',
      'Ketika menemukan kosakata teknis di tengah buku pelajaran, bagian khusus di akhir buku yang memuat daftar kata sulit beserta penjelasannya disebut ..., sedangkan lawan kata "asing" (tidak dikenal) yaitu ...',
      'Pasangan tepat antara bagian buku berisi daftar istilah beserta artinya dan sinonim dari kata "penjelas/penerang" adalah ...',
    ],
    options: [
      'Glosarium; lawan kata asing adalah akrab / dikenal / lokal',
      'Daftar isi; lawan kata asing adalah aneh',
      'Sampul depan; lawan kata asing adalah baru',
      'Kata pengantar; lawan kata asing adalah langka',
    ],
    correctIndex: 0,
    explanation:
      'Glosarium adalah kamus ringkas istilah-istilah khusus di bagian akhir buku, dan antonim kata "asing" adalah dikenal/akrab.',
  },
];
