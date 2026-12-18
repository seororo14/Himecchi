import { MateriChapter } from '../types/app';
import { CURRICULUM_2026_MATERI } from './materiChapters2026';

export const LEGACY_MATERI_CHAPTERS: MateriChapter[] = [
  // =========================================================================
  // PENDIDIKAN PANCASILA (BAB 1 - BAB 4)
  // =========================================================================
  {
    id: 'pkn_bab1',
    subject: 'pancasila',
    babNumber: 1,
    title: 'Pancasila dalam Kehidupanku',
    subtitle: 'Sejarah Kelahiran, Nilai Keteladanan, dan Pembiasaan Pancasila',
    kdLabel: 'KD: Memahami sejarah kelahiran Pancasila serta meneladani dan membiasakan perilaku Pancasila',
    badge: '🇮🇩',
    accentColor: '#E11D48',
    summary:
      'Pancasila lahir melalui tiga fase sejarah bangsa Indonesia: perintisan, perumusan oleh BPUPK & Panitia Sembilan, serta pengesahan oleh PPKI pada 18 Agustus 1945 sebagai dasar negara dan pandangan hidup.',
    sections: [
      {
        heading: 'A. Sejarah Kelahiran Pancasila',
        body: 'Rumusan Pancasila lahir dari musyawarah para pendiri bangsa. Pada sidang pertama BPUPK (Dokuritsu Junbi Cosakai) tanggal 1 Juni 1945, Ir. Soekarno menyampaikan pidato gagasan lima prinsip dasar negara yang dinamai Pancasila dan diperingati setiap tahun sebagai Hari Lahir Pancasila.',
        points: [
          '1 Juni 1945: Ir. Soekarno mengusulkan lima sila dasar negara dalam sidang BPUPK (Dokuritsu Junbi Cosakai).',
          '22 Juni 1945: Panitia Sembilan merumuskan naskah Piagam Jakarta (Jakarta Charter).',
          '18 Agustus 1945: PPKI mengesahkan UUD NRI Tahun 1945 beserta rumusan resmi Pancasila sebagai dasar negara.',
          'Pancasila menjadi "meja statis" (pemersatu keragaman bangsa) sekaligus "bintang penuntun" (leitstar) arah cita-cita Indonesia; lagu Garuda Pancasila diciptakan oleh Prohar Sudharnoto.',
        ],
      },
      {
        heading: 'B. Meneladani Perilaku Pancasila',
        body: 'Para tokoh pendiri bangsa mewariskan enam nilai utama keteladanan yang menjadi pegangan bangsa dalam hidup beragama, bermasyarakat, dan bernegara.',
        points: [
          'Beriman & Bertakwa kepada Tuhan YME: beribadah khusyuk sesuai agama masing-masing dan menolong teman yang berbeda agama atau suku.',
          'Berakhlak Mulia: menghormati orang tua, guru, teman sebaya, dan berbicara santun.',
          'Nasionalisme & Patriotisme: bangga memakai produk dalam negeri, cinta tanah air, dan rela berkorban demi bangsa.',
          'Gotong Royong & Musyawarah Mufakat: kerja bakti, ronda malam, piket kelas, serta berdiskusi adil dengan menerima keputusan secara lapang dada.',
        ],
      },
      {
        heading: 'C. Membiasakan Perilaku Pancasila',
        body: 'Pembiasaan nilai Pancasila sebaiknya dimulai dari lingkungan terdekat—yaitu keluarga di rumah—lalu bertahap dari kebiasaan sangat kecil menuju target yang lebih besar di sekolah dan masyarakat.',
        points: [
          'Di rumah: berdoa sebelum beraktivitas, merapikan tempat tidur dan buku setelah belajar, serta membantu orang tua.',
          'Di sekolah: tidak membedakan teman, tertib piket kelas, mengikuti upacara bendera, dan bermusyawarah memilih ketua kelas.',
          'Kartu Pancasila membantu memantau kemajuan sikap dari langkah kecil menjadi kebiasaan baik setiap hari.',
        ],
      },
    ],
    keyFacts: [
      '1 Juni = Hari Lahir Pancasila (pidato Ir. Soekarno di sidang BPUPK).',
      'BPUPK dalam bahasa Jepang disebut Dokuritsu Junbi Cosakai.',
      '22 Juni 1945 = Piagam Jakarta dirumuskan Panitia Sembilan; 18 Agustus 1945 = disahkan PPKI.',
      'Pancasila sebagai pandangan hidup berarti pedoman arah bersikap sehari-hari bangsa Indonesia.',
    ],
    activityTip: {
      title: 'Tantangan Teladan Hidupku',
      steps: [
        'Tentukan satu kebiasaan sangat kecil di rumah hari ini (contoh: langsung merapikan buku setelah belajar).',
        'Praktikkan satu sikap musyawarah adil bersama teman saat kerja kelompok tanpa memaksakan kehendak.',
        'Pilih produk lokal petani atau perajin Indonesia saat berbelanja sebagai wujud cinta tanah air.',
      ],
    },
    diagramType: 'pkn_bab1',
    checkpointQuestions: [
      {
        id: 'pkn1_cp1',
        prompt: 'Tanggal berapakah Panitia Sembilan berhasil merumuskan naskah Piagam Jakarta dalam sejarah lahirnya Pancasila?',
        options: ['1 Juni 1945', '22 Juni 1945', '17 Agustus 1945', '18 Agustus 1945'],
        correctIndex: 1,
        explanation: 'Panitia Sembilan merumuskan Piagam Jakarta pada tanggal 22 Juni 1945, sedangkan 1 Juni 1945 adalah pidato Soekarno dan 18 Agustus 1945 adalah pengesahan PPKI.',
      },
      {
        id: 'pkn1_cp2',
        prompt: 'Istilah lain BPUPK dalam bahasa Jepang yang dibentuk untuk mempersiapkan kemerdekaan Indonesia adalah...',
        options: ['Panitia Sembilan', 'Dokuritsu Junbi Cosakai', 'Dokuritsu Junbi Inkai', 'Leitstar Merdeka'],
        correctIndex: 1,
        explanation: 'BPUPK (Badan Penyelidik Usaha-Usaha Persiapan Kemerdekaan) dalam bahasa Jepang disebut Dokuritsu Junbi Cosakai, sedangkan PPKI disebut Dokuritsu Junbi Inkai.',
      },
      {
        id: 'pkn1_cp3',
        prompt: 'Made memilih membeli mangga hasil panen petani lokal di pasar tradisional. Sikap Made menunjukkan nilai keteladanan...',
        options: ['Nasionalisme dan cinta produk dalam negeri', 'Individualisme ekonomi', 'Materialisme modern', 'Persaingan bebas'],
        correctIndex: 0,
        explanation: 'Membeli dan bangga menggunakan produk lokal buatan petani atau perajin Indonesia mencerminkan jiwa nasionalisme dan cinta tanah air.',
      },
    ],
  },
  {
    id: 'pkn_bab2',
    subject: 'pancasila',
    babNumber: 2,
    title: 'Norma dalam Kehidupanku',
    subtitle: 'Macam Norma, Hak dan Kewajiban, serta Musyawarah Mufakat',
    kdLabel: 'KD: Mengidentifikasi macam norma, hak dan kewajiban, serta menerapkan musyawarah dengan etika yang baik',
    badge: '⚖️',
    accentColor: '#0D9488',
    summary:
      'Norma adalah aturan atau kaidah yang mengatur perilaku manusia di masyarakat agar tercipta ketertiban. Ada 4 macam norma: Agama, Kesusilaan, Kesopanan, dan Hukum yang selalu berjalan bersama hak, kewajiban, dan musyawarah.',
    sections: [
      {
        heading: 'A. Empat Macam Norma di Masyarakat',
        body: 'Setiap norma memiliki sumber dan sanksi yang berbeda, namun semuanya bertujuan menjaga keharmonisan hidup bersama.',
        points: [
          'Norma Agama: bersumber dari wahyu Tuhan/kitab suci; pelanggarnya mendapat dosa dan siksaan di akhirat (contoh: rajin beribadah, menjauhi larangan Tuhan).',
          'Norma Kesusilaan: bersumber dari hati nurani manusia; menuntun bersikap jujur dan bertanggung jawab; sanksinya rasa bersalah, menyesal, dan dikucilkan.',
          'Norma Kesopanan: bersumber dari pergaulan dan kebiasaan masyarakat setempat sehingga bersifat relatif; sanksinya teguran, cemoohan, atau rasa malu (contoh: mencium tangan orang tua, mempersilakan lansia duduk, tidak bersendawa keras di restoran).',
          'Norma Hukum: bersumber dari peraturan perundang-undangan negara yang dibuat lembaga berwenang; sanksinya tegas dan memaksa berupa denda atau penjara/kurungan (contoh: memakai helm dan SIM, tidak menyebar hoaks atau ujaran kebencian di media sosial).',
        ],
      },
      {
        heading: 'B. Keseimbangan Hak dan Kewajiban',
        body: 'Hak adalah segala sesuatu yang pantas kita terima, sedangkan kewajiban adalah tugas atau tanggung jawab yang harus dilaksanakan terlebih dahulu. Di mana ada kewajiban, di situ akan timbul hak.',
        points: [
          'Di rumah: kewajiban membantu orang tua dan merapikan kamar; hak mendapat kasih sayang, makan, dan tempat tinggal layak.',
          'Di sekolah: kewajiban menaati tata tertib, belajar tekun, dan mengerjakan piket; hak mendapat bimbingan guru dan nilai hasil belajar.',
          'Di masyarakat & media sosial: kewajiban menjaga kebersihan serta memeriksa kebenaran informasi sebelum membagikan agar tidak melanggar UU.',
        ],
      },
      {
        heading: 'C. Arti Penting & Etika Musyawarah',
        body: 'Musyawarah adalah pembahasan bersama untuk mencapai kata mufakat sebagai pengamalan sila keempat Pancasila.',
        points: [
          'Etika musyawarah: mengangkat tangan terlebih dahulu dan menunggu giliran dipersilakan berbicara.',
          'Menyampaikan usulan dengan bahasa yang santun, adil, dan tidak menyinggung perasaan orang lain.',
          'Menerima hasil keputusan bersama dengan lapang dada dan melaksanakannya penuh tanggung jawab walau usulan kita belum terpilih.',
        ],
      },
    ],
    keyFacts: [
      '4 Norma: Agama (kitab suci -> dosa), Kesusilaan (hati nurani -> menyesal), Kesopanan (kebiasaan/relatif -> malu/teguran), Hukum (undang-undang -> denda/penjara).',
      'Menyebarkan hoaks atau ujaran kebencian di grup chat/media sosial melanggar Norma Hukum.',
      'Kejujuran bersumber dari hati nurani sehingga termasuk Norma Kesusilaan.',
      'Musyawarah merupakan cerminan langsung sila ke-4 Pancasila.',
    ],
    activityTip: {
      title: 'Simulasi Pohon Norma & Musyawarah',
      steps: [
        'Kelompokkan peraturan di rumah dan di sekolah ke dalam 4 cabang Pohon Norma.',
        'Lakukan kewajibanmu di rumah terlebih dahulu sebelum meminta hak bermain.',
        'Praktikkan angkat tangan dan mendengar aktif saat berdiskusi memilih permainan atau tugas kelompok.',
      ],
    },
    diagramType: 'pkn_bab2',
    checkpointQuestions: [
      {
        id: 'pkn2_cp1',
        prompt: 'Norma kesopanan disebut bersifat relatif di tengah masyarakat karena...',
        options: [
          'Hanya berlaku bagi anak sekolah dasar',
          'Aturannya bisa berbeda-beda antara satu daerah atau kelompok masyarakat dengan kelompok lain',
          'Sanksinya berupa kurungan penjara dari polisi',
          'Tidak memiliki sanksi apa pun bagi pelanggarnya',
        ],
        correctIndex: 1,
        explanation: 'Norma kesopanan lahir dari kebiasaan setempat, sehingga ukuran sopan di suatu daerah atau budaya bisa berbeda dengan kelompok masyarakat lain.',
      },
      {
        id: 'pkn2_cp2',
        prompt: 'Dimas takut dimarahi lalu berbohong bahwa hasil ulangan belum dibagikan guru. Perilaku Dimas melanggar...',
        options: ['Norma agama saja', 'Norma kesusilaan', 'Norma lalu lintas', 'Norma olahraga'],
        correctIndex: 1,
        explanation: 'Kejujuran bersumber dari suara hati nurani manusia, sehingga berbohong merupakan pelanggaran Norma Kesusilaan.',
      },
      {
        id: 'pkn2_cp3',
        prompt: 'Manakah yang merupakan contoh sikap paling tepat saat mengikuti musyawarah pemilihan ketua kelas?',
        options: [
          'Langsung memotong pembicaraan teman jika tidak setuju',
          'Mengangkat tangan sebelum berbicara dan menerima keputusan akhir dengan lapang dada',
          'Meninggalkan kelas karena calon jagoan kita kalah suara',
          'Memaksa semua teman mengikuti pilihan pribadi',
        ],
        correctIndex: 1,
        explanation: 'Etika bermusyawarah menuntut kita mengangkat tangan, berbicara santun saat dipersilakan, dan menerima hasil mufakat dengan lapang dada.',
      },
    ],
  },
  {
    id: 'pkn_bab3',
    subject: 'pancasila',
    babNumber: 3,
    title: 'Keragaman Budaya Indonesiaku',
    subtitle: 'Bhinneka Tunggal Ika, Ragam Budaya Daerah, dan Pelestariannya',
    kdLabel: 'KD: Mengenal keragaman suku, bahasa, budaya daerah di Indonesia serta menjaga persatuan dalam Bhinneka Tunggal Ika',
    badge: '🌺',
    accentColor: '#7C3AED',
    summary:
      'Indonesia merupakan negara majemuk dengan 1.340 suku bangsa, 718 bahasa daerah, dan 38 provinsi yang dipersatukan oleh semboyan Bhinneka Tunggal Ika serta Bahasa Indonesia.',
    sections: [
      {
        heading: 'A. Kekayaan Suku, Bahasa, dan Semboyan Pemersatu',
        body: 'Keragaman budaya adalah anugerah Tuhan Yang Maha Esa yang membuat bangsa Indonesia kaya sekaligus tangguh jika saling menghormati.',
        points: [
          'Indonesia memiliki sekitar 1.340 suku bangsa dan 718 bahasa daerah yang tersebar di 38 provinsi.',
          'Semboyan negara Bhinneka Tunggal Ika berarti "Berbeda-beda tetapi tetap satu jua".',
          'Bahasa Indonesia berperan sebagai bahasa nasional dan bahasa pemersatu antarsuku yang memiliki sapaan daerah beragam, misalnya Lampung ("Nyow kabar?" / "Kabar wawai") dan Madura ("De remmah kabherreh?").',
        ],
      },
      {
        heading: 'B. Ragam Budaya Nusantara di Berbagai Provinsi',
        body: 'Setiap daerah di Nusantara memiliki kuliner khas, rumah adat, senjata tradisional, tarian, alat musik, dan lagu daerah yang unik.',
        points: [
          'Gorontalo: Binte Buluhuta (makanan), rumah adat Dulohupa, Tari Saronde, alat musik Polopalo, lagu Hulandalo Lipu\'u.',
          'Maluku: Ikan Kuah Pala Banda & Air Guraka, Parang Salawaku, rumah Baileo, Tari Cakelele, alat musik Tahuri, lagu Rasa Sayange.',
          'Lampung: Seruit/Pandap & Es Serbat Kweni, Badik Lampung, rumah Nuwou Sesat, Tari Sembah, Kulintang Pring.',
          'Kalimantan Utara & Jawa Timur & NTT: Lawa/Mandau/Baloy/Jatung Utang (Kaltara); Sate Madura/Clurit/Joglo/Tari Jaranan/Bonang (Jatim); Se\'i/Musalaki/Sasando (NTT).',
        ],
      },
      {
        heading: 'C. Melestarikan Budaya dan Sikap Toleransi',
        body: 'Seperti pesan KH. Abdurrahman Wahid, semakin tinggi ilmu seseorang maka semakin besar rasa toleransinya terhadap sesama.',
        points: [
          'Cara melestarikan budaya: menyelenggarakan pentas seni daerah, pameran busana adat, membuat buku mini budaya, dan mempelajari tari atau lagu daerah.',
          'Menghormati pertunjukan budaya daerah lain tanpa merendahkan atau mengejek logat maupun adat teman.',
          'Mengenal lagu-lagu daerah (Yamko Rambe Yamko, Gundul Pacul) dan lagu perjuangan (Dari Sabang Sampai Merauke ciptaan R. Suharjo, Satu Nusa Satu Bangsa ciptaan L. Manik).',
        ],
      },
    ],
    keyFacts: [
      'Indonesia memiliki 1.340 suku bangsa, 718 bahasa daerah, dan 38 provinsi.',
      'Rumah adat Dulohupa (Gorontalo), Baileo (Maluku), Nuwou Sesat (Lampung), Baloy (Kaltara), Musalaki (NTT), Joglo (Jatim/Jateng).',
      'Sasando adalah alat musik petik tradisional dari Nusa Tenggara Timur (NTT); Polopalo dari Gorontalo.',
      'Parang Salawaku berasal dari Maluku, sedangkan Mandau dari Kalimantan Utara.',
    ],
    activityTip: {
      title: 'Buku Mini Budaya Nusantara',
      steps: [
        'Catat nama suku, rumah adat, dan makanan khas dari daerah tempat tinggalmu atau kampung orang tuamu.',
        'Pelajari satu sapaan ramah dari bahasa daerah teman sekelasmu.',
        'Dengarkan satu lagu daerah seperti Rasa Sayange atau Gundul Pacul bersama keluarga.',
      ],
    },
    diagramType: 'pkn_bab3',
    checkpointQuestions: [
      {
        id: 'pkn3_cp1',
        prompt: 'Pasangan rumah adat, makanan khas, dan alat musik yang berasal dari Provinsi Maluku adalah...',
        options: [
          'Rumah Baileo, Ikan Kuah Pala Banda, dan alat musik Tahuri',
          'Rumah Dulohupa, Binte Buluhuta, dan Polopalo',
          'Rumah Nuwou Sesat, Seruit, dan Kulintang Pring',
          'Rumah Baloy, Lawa, dan Jatung Utang',
        ],
        correctIndex: 0,
        explanation: 'Maluku memiliki rumah adat Baileo, kuliner Ikan Kuah Pala Banda & Air Guraka, Tari Cakelele, Parang Salawaku, dan alat musik Tahuri.',
      },
      {
        id: 'pkn3_cp2',
        prompt: 'Berapakah kekayaan suku bangsa dan bahasa daerah yang dimiliki Indonesia menurut materi Keragaman Budaya?',
        options: [
          '38 suku bangsa dan 100 bahasa daerah',
          '1.340 suku bangsa dan 718 bahasa daerah',
          '500 suku bangsa dan 34 bahasa daerah',
          '718 suku bangsa dan 1.340 provinsi',
        ],
        correctIndex: 1,
        explanation: 'Indonesia memiliki sekitar 1.340 suku bangsa dan 718 bahasa daerah di 38 provinsi yang disatukan semboyan Bhinneka Tunggal Ika.',
      },
      {
        id: 'pkn3_cp3',
        prompt: 'Alat musik petik berdawai khas Provinsi Nusa Tenggara Timur (NTT) yang dimainkan dengan resonansi daun lontar adalah...',
        options: ['Bonang', 'Polopalo', 'Sasando', 'Jatung Utang'],
        correctIndex: 2,
        explanation: 'Sasando adalah alat musik tradisional kebanggaan Nusa Tenggara Timur (NTT) beserta rumah adat Musalaki dan Tari Bonet/Woleka.',
      },
    ],
  },
  {
    id: 'pkn_bab4',
    subject: 'pancasila',
    babNumber: 4,
    title: 'Aku dan Lingkungan Sekitarku',
    subtitle: 'Karakteristik Wilayah, Ikon Daerah dalam NKRI, dan Gotong Royong',
    kdLabel: 'KD: Mengenal karakteristik wilayah kabupaten/kota dalam NKRI serta mempraktikkan gotong royong di lingkungan sekitar',
    badge: '🏞️',
    accentColor: '#0284C7',
    summary:
      'Setiap wilayah kabupaten/kota di Indonesia memiliki ciri geografis dan ikon khas yang memperkaya Negara Kesatuan Republik Indonesia (NKRI), dan dijaga bersama melalui semangat gotong royong.',
    sections: [
      {
        heading: 'A. Mengenal Lima Karakteristik Wilayah',
        body: 'Lingkungan tempat tinggal kita berada dalam wilayah kabupaten atau kota yang memiliki bentang alam berbeda-beda.',
        points: [
          'Pantai/Pesisir: berpasir berbatasan langsung dengan laut; menjadi habitat kepiting, udang, dan penyu/kura-kura laut.',
          'Kota: dipenuhi bangunan tinggi, pertokoan, jalan padat, dan tingkat polusi udara yang lebih tinggi.',
          'Sawah: lahan berlumpur dan tergenang air yang diolah petani untuk menanam padi.',
          'Desa: dekat dengan alam serta umumnya memiliki pekerjaan homogen seperti bertani, beternak, atau menangkap ikan.',
          'Pegunungan: memiliki lereng curam dan suhu yang makin dingin serta lembap seiring bertambahnya ketinggian.',
        ],
      },
      {
        heading: 'B. Wilayah Kabupaten/Kota dalam NKRI & Ikon Daerah',
        body: 'Kabupaten/kota adalah bagian tak terpisahkan dari NKRI yang berdiri atas berkat rahmat Tuhan Yang Maha Esa sesuai Alinea ke-3 Pembukaan UUD NRI Tahun 1945.',
        points: [
          'Monumen Nasional (Monas) menjadi ikon kebanggaan DKI Jakarta; Gedung Sate berada di Bandung, Jawa Barat.',
          'Candi Borobudur terletak di Magelang, Jawa Tengah; Jembatan Suramadu menghubungkan Surabaya dan Pulau Madura di Jawa Timur.',
          'Jam Gadang berada di Bukittinggi, Sumatera Barat; Patung Garuda Wisnu Kencana (GWK) di Bali; serta Simpang Lima Gumul di Kediri.',
        ],
      },
      {
        heading: 'C. Gotong Royong & Permainan Tradisional Nusantara',
        body: 'Gotong royong adalah jati diri bangsa Indonesia untuk menjaga kebersihan dan kerukunan wilayah, seperti melalui gerakan Kotaku Bersih.',
        points: [
          'Kerja bakti membersihkan selokan, memilah sampah, dan menanam pohon membuat lingkungan kabupaten/kota sehat dan nyaman.',
          'Permainan tradisional seperti egrang, congklak, dan gasing mengajarkan kekompakan, kelincahan, serta kebersamaan tanpa gawai.',
        ],
      },
    ],
    keyFacts: [
      'Alinea ke-3 Pembukaan UUD 1945 menegaskan kemerdekaan Indonesia "Atas berkat rahmat Allah Yang Maha Kuasa...".',
      'Ikon daerah: Monas (Jakarta), Gedung Sate (Bandung), Borobudur (Magelang/Jateng), Suramadu (Jatim), Jam Gadang (Bukittinggi/Sumbar), GWK (Bali).',
      '5 karakter wilayah: pantai, kota, sawah, desa, dan pegunungan.',
      'Egrang, congklak, dan gasing melestarikan kebersamaan permainan tradisional anak Indonesia.',
    ],
    activityTip: {
      title: 'Aksi Kotaku Bersih',
      steps: [
        'Amati apakah lingkungan rumahmu termasuk ciri wilayah pantai, kota, desa, sawah, atau pegunungan.',
        'Lakukan aksi bersih selokan atau halaman bersama keluarga pada akhir pekan.',
        'Ajak teman mencoba permainan tradisional seperti congklak atau egrang di halaman.',
      ],
    },
    diagramType: 'pkn_bab4',
    checkpointQuestions: [
      {
        id: 'pkn4_cp1',
        prompt: 'Pasangan ikon khas daerah dan wilayah asalnya di Indonesia yang paling tepat adalah...',
        options: [
          'Jam Gadang di Bali dan Gedung Sate di Yogyakarta',
          'Jam Gadang di Bukittinggi (Sumatera Barat) dan Gedung Sate di Bandung (Jawa Barat)',
          'Candi Borobudur di DKI Jakarta dan Monas di Surabaya',
          'Jembatan Suramadu di Kalimantan Utara dan GWK di Maluku',
        ],
        correctIndex: 1,
        explanation: 'Jam Gadang berada di Bukittinggi (Sumatera Barat), Gedung Sate di Bandung (Jawa Barat), Borobudur di Jawa Tengah, Monas di Jakarta, Suramadu di Jawa Timur, dan GWK di Bali.',
      },
      {
        id: 'pkn4_cp2',
        prompt: 'Manakah ciri khas lingkungan wilayah sawah dibandingkan pegunungan?',
        options: [
          'Lahan berlumpur dan digenangi air khusus untuk membudidayakan tanaman padi',
          'Berpasir putih langsung menghadap samudra lepas',
          'Dipenuhi gedung pencakar langit serta kemacetan kendaraan',
          'Terdiri atas puncak berlereng sangat terjal dan bersalju',
        ],
        correctIndex: 0,
        explanation: 'Wilayah sawah merupakan area pertanian berlumpur yang digenangi air secara teratur untuk menanam padi.',
      },
      {
        id: 'pkn4_cp3',
        prompt: 'Permainan tradisional yang menguji keseimbangan berjalan di atas dua batang bambu berpijakan kaki adalah...',
        options: ['Congklak', 'Egrang', 'Gasing', 'Catur'],
        correctIndex: 1,
        explanation: 'Egrang dimainkan dengan berjalan menggunakan dua tongkat bambu berpijakan tinggi, sedangkan congklak memakai papan berlubang dan gasing diputar.',
      },
    ],
  },

  // =========================================================================
  // FIQIH (BAB 1 - BAB 6)
  // =========================================================================
  {
    id: 'fq_bab1',
    subject: 'fiqih',
    babNumber: 1,
    title: 'Makanan dan Minuman Halal',
    subtitle: 'Hukum Asal Halal-Thoyyib, Hewan Halal Air & Darat, serta Hewan Haram',
    kdLabel: 'KD: Memahami hukum makanan dan minuman yang halal serta jenis hewan yang halal dan haram dikonsumsi',
    badge: '🍽️',
    accentColor: '#16A34A',
    summary:
      'Dalam Islam, hukum asal seluruh makanan dan minuman adalah halal atau boleh (mubah) selama tidak ada dalil yang mengharamkannya, serta wajib memenuhi syarat halal dan thoyyib (baik dan bergizi).',
    sections: [
      {
        heading: 'A. Hukum Asal dan Makna Halal-Thoyyib',
        body: 'Allah Swt. memerintahkan manusia makan makanan yang halal lagi baik (QS. Al-Baqarah: 168 & 172) serta menjadikan niat makan agar tubuh kuat beribadah bernilai pahala.',
        points: [
          'Halal artinya dibolehkan oleh syariat Islam, baik dari cara memperolehnya maupun zatnya.',
          'Thoyyib artinya baik, sehat, bersih, dan bergizi bagi tubuh sehingga tidak membahayakan kesehatan.',
          'Hukum asal makanan dan minuman menurut Islam adalah halal/boleh (mubah) berdasarkan QS. Al-Baqarah: 29, kecuali jika ada dalil yang mengharamkannya.',
          'Jika seseorang makan dan minum diniatkan supaya kuat menjalankan ibadah kepada Allah, aktivitas tersebut bernilai ibadah.',
        ],
      },
      {
        heading: 'B. Hewan Air, Dua Alam, dan Hewan Ternak',
        body: 'Semua hewan yang hidup murni di laut/air halal dimakan bahkan tanpa disembelih (seperti ikan, cumi-cumi, udang, dan gurita), kecuali hewan beracun atau hidup di tempat najis/kotoran.',
        points: [
          'Ikan lele yang dipelihara dan diberi makan pelet ikan (bukan kotoran) hukumnya halal dikonsumsi.',
          'Ular laut beracun, katak/kodok, dan buaya tidak halal dikonsumsi; sementara kepiting dan kura-kura yang bukan najis/beracun dibolehkan dalam uraian kitab.',
          'Hewan ternak darat seperti sapi, kambing, domba, unta, dan ayam halal setelah disembelih sesuai syariat.',
        ],
      },
      {
        heading: 'C. Tujuh Golongan Hewan yang Haram',
        body: 'Rasulullah saw. menetapkan kelompok hewan tertentu yang haram dimakan zatnya.',
        points: [
          'Babi (QS. Al-An\'am: 145); hewan bertaring tajam pemangsa (singa, harimau, serigala, anjing, kucing).',
          'Burung bercakar tajam penerkam (elang, rajawali, burung hantu) dan pemakan bangkai (burung nasar, gagak).',
          'Hewan yang disunnahkan dibunuh (ular, kalajengking, tikus, gagak), keledai jinak dan bighal, serta hewan menjijikkan/kotor (kecoa, lalat, kutu, ulat).',
        ],
      },
    ],
    keyFacts: [
      'Halal = dibolehkan syariat; Thoyyib = baik, sehat, dan bergizi.',
      'Makan-minum diniatkan agar kuat beribadah bernilai ibadah.',
      'Ikan lele yang diberi pelet ikan hukumnya halal, tetapi ular laut haram.',
      'Contoh hewan haram: babi, singa (bertaring), elang (bercakar), tikus/kalajengking, keledai jinak.',
    ],
    activityTip: {
      title: 'Detektif Label Halal & Thoyyib',
      steps: [
        'Ucapkan Basmalah dan niatkan makan setiap hari agar tubuh kuat belajar dan beribadah.',
        'Periksa logo Halal MUI/BPJPH dan tanggal kedaluwarsa (syarat thoyyib) sebelum membeli jajanan.',
        'Bedakan daftar hewan air yang halal dan hewan bertaring/bercakar yang haram bersama orang tua.',
      ],
    },
    diagramType: 'fq_bab1',
    checkpointQuestions: [
      {
        id: 'fq1_cp1',
        prompt: 'Perintah makan makanan yang halal dan thoyyib menuntut makanan memiliki sifat thoyyib, yaitu...',
        options: [
          'Mahal harganya dan bermerek luar negeri',
          'Baik, bersih, sehat, dan bergizi bagi tubuh',
          'Berasa sangat pedas dan mengandung pewarna buatan',
          'Dimakan tanpa membaca doa terlebih dahulu',
        ],
        correctIndex: 1,
        explanation: 'Thoyyib artinya baik, sehat, aman, dan bergizi bagi kesehatan tubuh sesuai QS. Al-Baqarah: 168.',
      },
      {
        id: 'fq1_cp2',
        prompt: 'Di antara hewan laut atau air berikut ini, manakah yang tidak boleh dikonsumsi karena mengandung racun/berbahaya?',
        options: ['Cumi-cumi', 'Udang laut', 'Ular laut', 'Gurita'],
        correctIndex: 2,
        explanation: 'Hewan laut umumnya halal kecuali yang beracun atau membahayakan tubuh seperti ular laut.',
      },
      {
        id: 'fq1_cp3',
        prompt: 'Ikan lele yang dipelihara peternak dengan diberi pakan pelet ikan (bukan kotoran) hukumnya...',
        options: ['Haram mutlak', 'Makruh ringan', 'Halal dimakan', 'Syubhat'],
        correctIndex: 2,
        explanation: 'Lele termasuk hewan air yang halal dikonsumsi selama tidak diberi makan kotoran atau najis (jallaalah), melainkan diberi pelet ikan yang bersih.',
      },
    ],
  },
  {
    id: 'fq_bab2',
    subject: 'fiqih',
    babNumber: 2,
    title: 'Makanan dan Minuman Memabukkan',
    subtitle: 'Pengertian Khamr, Bahaya Narkotika, dan Sikap Tegas Menolak',
    kdLabel: 'KD: Memahami pengertian khamr dan benda memabukkan, dampaknya, serta cara bersikap tegas menolaknya',
    badge: '🚫',
    accentColor: '#DC2626',
    summary:
      'Khamr secara bahasa berarti menutup, dan secara istilah adalah segala sesuatu yang memabukkan serta menutup akal sehat. Hukumnya haram baik diminum sedikit maupun banyak.',
    sections: [
      {
        heading: 'A. Definisi dan Hukum Khamr & Narkotika',
        body: 'Rasulullah saw. bersabda: "Setiap yang memabukkan adalah khamr, dan setiap khamr adalah haram" serta "Apa yang banyaknya memabukkan, maka sedikitnya pun haram" (HR. Ahmad).',
        points: [
          'Khamr secara bahasa artinya menutup (menutup kejernihan akal); secara istilah adalah segala sesuatu yang memabukkan dan menghilangkan akal.',
          'Air perasan atau air tape beras ketan yang disimpan terlalu lama hingga 5 bulan dan memabukkan berubah menjadi khamr yang haram diminum.',
          'Dua sumber benda memabukkan: tumbuhan alami (ganja, kecubung, getah opium) dan olahan (minuman fermentasi anggur/kurma/jagung serta narkotika/psikotropika seperti sabu-sabu, heroin, dan ekstasi).',
          'Narkotika dan psikotropika hukumnya haram karena dampaknya semakna dengan khamr: merusak dan menutup akal.',
        ],
      },
      {
        heading: 'B. Dampak Buruk di Empat Aspek Kehidupan',
        body: 'QS. Al-Maidah ayat 91 menegaskan bahwa setan menggunakan khamr untuk menimbulkan permusuhan, kebencian, dan menghalangi manusia dari salat serta mengingat Allah.',
        points: [
          'Dampak Agama: menimbulkan permusuhan dan kebencian antar sesama, melalaikan zikir dan salat.',
          'Dampak Kesehatan: meningkatkan tekanan darah, merusak sel saraf dan akal, serta merusak paru-paru, jantung, hati, dan ginjal.',
          'Dampak Sosial & Psikologis: mudah stres, emosional, kehilangan fokus hidup, dijauhi masyarakat, dan memicu tindak kriminal.',
          'Dampak Ekonomi: pemborosan harta dan menjadikan pelaku pemalas sehingga tidak produktif.',
        ],
      },
      {
        heading: 'C. Sikap Tegas Menolak dan Pencegahan',
        body: 'Seorang pelajar muslim wajib membentengi diri agar tidak pernah mencoba barang memabukkan sedikit pun.',
        points: [
          'Jika ditawari oleh teman atau orang asing: tolak dengan sopan namun tegas, lalu segera menjauh.',
          'Jika mengetahui teman dekat mengonsumsi minuman keras: nasihati dengan baik dan jauhi perbuatannya agar tidak ikut terjerumus.',
          'Langkah pencegahan utama: memperkuat ilmu agama, menjaga salat, serta memilih pergaulan dan lingkungan yang baik.',
        ],
      },
    ],
    keyFacts: [
      'Arti bahasa kata khamr adalah "menutup" (menutup akal sehat).',
      'Hukum khamr adalah haram sedikit maupun banyak.',
      'Contoh tumbuhan memabukkan: daun ganja, buah kecubung, dan getah opium.',
      'Cara membentengi diri terbaik adalah memperkuat ilmu agama dan memilih lingkungan pergaulan yang baik.',
    ],
    activityTip: {
      title: 'Latihan Kalimat Tolak Tegas & Sopan',
      steps: [
        'Latih mengucapkan penolakan tegas seperti "Maaf, saya tidak mau dan ajaran agama melarangnya."',
        'Catat bahaya khamr bagi jantung, saraf, dan keharmonisan pertemanan.',
        'Pilih kelompok belajar dan sahabat yang selalu mengingatkan kepada kebaikan dan salat tepat waktu.',
      ],
    },
    diagramType: 'fq_bab2',
    checkpointQuestions: [
      {
        id: 'fq2_cp1',
        prompt: 'Secara istilah syariat Islam, pengertian yang tepat mengenai khamr adalah...',
        options: [
          'Semua minuman manis yang dibuat dari buah anggur segar',
          'Segala sesuatu yang memabukkan serta dapat menutup atau menghilangkan akal sehat',
          'Minuman tradisional hangat yang diminum saat musim hujan',
          'Air tape ketan baru jadi yang tidak memabukkan',
        ],
        correctIndex: 1,
        explanation: 'Khamr secara bahasa berarti menutup, dan secara istilah berarti segala sesuatu yang memabukkan serta menutup akal sehat.',
      },
      {
        id: 'fq2_cp2',
        prompt: 'Menurut hadis Nabi Muhammad saw., bagaimana hukum meminum khamr walaupun hanya satu teguk kecil?',
        options: [
          'Halal selama tidak sampai mabuk',
          'Makruh bila tidak dilihat orang lain',
          'Tetap haram baik dalam jumlah sedikit maupun banyak',
          'Diperbolehkan untuk menjaga pergaulan teman',
        ],
        correctIndex: 2,
        explanation: 'Nabi bersabda bahwa apa yang banyaknya memabukkan maka sedikitnya pun tetap haram.',
      },
      {
        id: 'fq2_cp3',
        prompt: 'Apabila seseorang mengajakmu mencicipi minuman beralkohol dengan alasan hanya sedikit saja, sikap terbaikmu adalah...',
        options: [
          'Mencobanya sekali demi menghormati teman',
          'Menolaknya dengan sopan dan tegas lalu segera menjauh',
          'Diam saja lalu ikut meminumnya',
          'Menyimpannya di dalam tas sekolah',
        ],
        correctIndex: 1,
        explanation: 'Kita harus menolak ajakan keburukan dengan sopan namun tegas dan menjauhi lingkungan yang menjerumuskan.',
      },
    ],
  },
  {
    id: 'fq_bab3',
    subject: 'fiqih',
    babNumber: 3,
    title: 'Makanan Haram',
    subtitle: 'Bangkai, Darah, Najis, Jallaalah, Rokok, Harta Batil, dan Rukhshah Darurat',
    kdLabel: 'KD: Mengklasifikasikan makanan haram lidzatihi dan lighairihi beserta pengecualian bangkai halal serta keadaan darurat',
    badge: '⚠️',
    accentColor: '#EA580C',
    summary:
      'Makanan dapat haram karena zatnya sendiri (haram lidzatihi) maupun karena cara memperoleh atau keadaannya (haram lighairihi). Namun terdapat dua bangkai halal (ikan & belalang), dua darah halal (hati & limpa), dan keringanan saat kondisi darurat.',
    sections: [
      {
        heading: 'A. Bangkai Hewan & Pengecualian Istimewa',
        body: 'QS. Al-Maidah ayat 3 menyebutkan berbagai sebab hewan darat menjadi bangkai yang haram dimakan karena mati tanpa sembelihan syar\'i.',
        points: [
          'Macam bangkai haram: tercekik (Al-Munkhoniqoh), terpukul (Al-Mauqudzah), jatuh dari tempat tinggi (Al-Mutaroddiyah), ditanduk hewan lain (An-Nathihah), diterkam hewan buas, tersengat listrik, potongan tubuh dari hewan hidup, atau disembelih tanpa menyebut nama Allah/untuk berhala.',
          'DUA BANGKAI HALAL (HR. Ibnu Majah): bangkai ikan dan bangkai belalang boleh dimakan tanpa disembelih.',
          'DUA DARAH HALAL: hati dan limpa hewan halal boleh dimakan, sedangkan darah yang mengalir (marus/saren) hukumnya haram.',
        ],
      },
      {
        heading: 'B. Benda Najis, Hewan Jallaalah, dan Rokok',
        body: 'Makanan bersih dapat menjadi haram jika bercampur najis, atau hewan pemakan kotoran, maupun benda yang meracuni tubuh.',
        points: [
          'Benda najis haram dikonsumsi: darah mengalir, kotoran/tinja, air kencing, dan makanan/air sedikit yang tercampur najis hingga berubah rasa, bau, atau warnanya.',
          'Hewan Jallaalah: hewan halal yang mayoritas makanannya berasal dari kotoran atau benda najis (daging dan susunya haram hingga hewan tersebut dikurung dan diberi makanan suci beberapa hari).',
          'Rokok hukumnya haram karena mengandung ribuan bahan kimia beracun serta nikotin berbahaya bagi perokok dan orang di sekitarnya (kaidah: Laa dharara wa laa dhiraar).',
        ],
      },
      {
        heading: 'C. Harta Batil & Keringanan Keadaan Darurat',
        body: 'Makanan yang zatnya halal seperti roti atau daging akan berubah haram jika diperoleh dengan cara batil.',
        points: [
          'Haram lighairihi meliputi hasil mencuri, merampok, korupsi, judi/taruhan, memakan harta nadzar/zakat yang bukan haknya, atau mengambil tanpa izin pemilik.',
          'Keadaan Darurat (Rukhshah): apabila tersesat di hutan tanpa makanan lain dan terancam meninggal dunia, memakan secukupnya makanan haram (seperti daging babi) dibolehkan sekadar mempertahankan nyawa.',
        ],
      },
    ],
    keyFacts: [
      '2 Bangkai Halal: Ikan & Belalang; 2 Darah Halal: Hati & Limpa.',
      'Jallaalah adalah hewan halal yang sebagian besar makanannya berupa kotoran atau benda najis.',
      'Makanan halal hasil mencuri atau tanpa izin pemiliknya berstatus haram lighairihi.',
      'Dalam keadaan darurat mengancam nyawa tanpa ada makanan halal sama sekali, boleh makan sekadar menyelamatkan nyawa.',
    ],
    activityTip: {
      title: 'Peta Perbedaan Bangkai & Haram Lighairihi',
      steps: [
        'Hafalkan pasangan istimewa hadis: 2 bangkai halal (ikan & belalang) dan 2 darah halal (hati & limpa).',
        'Pastikan selalu meminta izin sebelum memakan bekal atau buah di kebun milik orang lain.',
        'Jauhi asap rokok di tempat umum demi menjaga kesehatan paru-paru dan jantung.',
      ],
    },
    diagramType: 'fq_bab3',
    checkpointQuestions: [
      {
        id: 'fq3_cp1',
        prompt: 'Hewan halal seperti ayam atau kambing yang sebagian besar makanannya berasal dari kotoran atau najis sehingga dagingnya haram sebelum dikarantina disebut...',
        options: ['Al-Mutaroddiyah', 'Jallaalah', 'Rukhshah', 'Bighal'],
        correctIndex: 1,
        explanation: 'Hewan jallaalah adalah hewan yang mayoritas makanannya kotoran/najis, sehingga daging atau susunya haram hingga diberi makanan bersih selama beberapa hari.',
      },
      {
        id: 'fq3_cp2',
        prompt: 'Menurut hadis riwayat Ibnu Majah, dua jenis bangkai yang tetap halal dimakan tanpa disembelih adalah...',
        options: [
          'Ayam dan sapi',
          'Ikan dan belalang',
          'Kambing dan kelinci',
          'Burung puyuh dan bebek',
        ],
        correctIndex: 1,
        explanation: 'Nabi Muhammad saw. menegaskan adanya dua bangkai yang halal (ikan dan belalang) serta dua darah yang halal (hati dan limpa).',
      },
      {
        id: 'fq3_cp3',
        prompt: 'Jika seseorang tersesat di hutan belantara dan terancam meninggal karena kelaparan sementara hanya ada daging babi, maka hukum memakannya sekadar bertahan hidup adalah...',
        options: [
          'Tetap haram meskipun nyawa melayang',
          'Halal karena kondisi darurat (rukhshah) sekadar menyelamatkan nyawa',
          'Wajib dimakan sebanyak-banyaknya',
          'Makruh bila dimakan siang hari',
        ],
        correctIndex: 1,
        explanation: 'Berdasarkan QS. Al-Baqarah: 173, keadaan darurat yang mengancam jiwa membolehkan makan secukupnya tanpa berlebih-lebihan.',
      },
    ],
  },
  {
    id: 'fq_bab4',
    subject: 'fiqih',
    babNumber: 4,
    title: 'Sembelihan dalam Islam',
    subtitle: 'Arti Adz-Dzakaah, Teknik Ikhtiyari vs Idhthirari, Alat, dan Adab',
    kdLabel: 'KD: Memahami pengertian adz-dzakaah, kewajiban menyembelih, tata cara ikhtiyari & idhthirari, dan syarat alat sembelihan',
    badge: '🔪',
    accentColor: '#059669',
    summary:
      'Adz-Dzakaah berarti sempurnanya sesuatu—yakni hilangnya ruh hewan darat dengan sempurna melalui penyembelihan syar\'i yang membaca Basmalah dan memakai alat tajam selain kuku serta gigi.',
    sections: [
      {
        heading: 'A. Pengertian dan Kewajiban Sembelihan',
        body: 'Hewan darat yang halal tidak boleh dimakan apabila mati tanpa disembelih secara syar\'i. Kata penyembelihan dalam fikih disebut adz-dzakaah.',
        points: [
          'Secara bahasa, adz-dzakaah berarti sempurnanya sesuatu (hilangnya ruh hewan dengan sempurna dan cepat agar daging suci dan sehat).',
          'Sembelihan wajib dilakukan untuk hewan darat seperti sapi, kambing, domba, unta, ayam, dan burung halal sebelum dikonsumsi.',
          'Wajib membaca "Bismillah" (Basmalah) tepat ketika akan menyembelih; sunnah menghadapkan hewan ke arah kiblat serta menajamkan pisau di tempat tersembunyi.',
        ],
      },
      {
        heading: 'B. Tata Cara Ikhtiyari (Dzabh & Nahr) vs Idhthirari (\'Aqr)',
        body: 'Syariat Islam membedakan cara menyembelih sesuai kondisi jinak atau liarnya hewan yang dihadapi.',
        points: [
          'Sembelihan Ikhtiyari (hewan jinak terkendali) terbagi 2: (1) Dzabh = memotong kerongkongan (jalur makan), tenggorokan (jalur napas), dan dua urat leher pada sapi, kambing, ayam, atau burung.',
          '(2) Nahr = menusuk/menikam pangkal leher bagian bawah (labbah) lalu membiarkan darah mengalir hingga mati, khusus bagi unta.',
          'Sembelihan Idhthirari / Darurat (\'Aqr): apabila hewan berontak liar sulit ditangkap atau terperosok ke sumur/lubang, penyembelih boleh melukai bagian tubuh mana saja yang mematikan disertai bacaan Basmalah.',
        ],
      },
      {
        heading: 'C. Syarat Alat Sembelihan Sesuai Hadis',
        body: 'Rasulullah saw. berpesan agar berbuat ihsan (baik) kepada hewan sembelihan dengan memakai alat setajam mungkin.',
        points: [
          'Alat boleh berupa besi, baja, batu tajam, kaca, atau bambu runcing yang mampu mengalirkan darah dengan cepat.',
          'DILARANG menyembelih menggunakan kuku dan gigi (termasuk tulang), sebagaimana sabda Nabi saw. dalam HR. Bukhari dan Muslim.',
        ],
      },
    ],
    keyFacts: [
      'Adz-Dzakaah berarti sempurnanya sesuatu / hilangnya ruh hewan dengan sempurna.',
      'Dzabh untuk sapi, kambing, dan ayam; Nahr (tikam pangkal leher) khusus unta; \'Aqr untuk hewan liar/jatuh ke lubang.',
      'Alat sembelihan wajib tajam dan mengalirkan darah, tetapi TIDAK boleh memakai kuku dan gigi.',
      'Hewan halal yang sengaja disembelih tanpa membaca Basmalah menjadi haram dikonsumsi.',
    ],
    activityTip: {
      title: 'Mengenal Adab Kasih Sayang Saat Kurban',
      steps: [
        'Ingat prinsip ihsan: jangan mengasah pisau di hadapan hewan agar hewan tidak ketakutan.',
        'Bedakan istilah Dzabh (leher atas untuk kambing/sapi/ayam), Nahr (pangkal leher unta), dan \'Aqr (hewan liar).',
        'Amati pelaksanaan penyembelihan hewan kurban Iduladha bersama keluarga untuk mengenali urat leher yang dipotong.',
      ],
    },
    diagramType: 'fq_bab4',
    checkpointQuestions: [
      {
        id: 'fq4_cp1',
        prompt: 'Menurut bahasa, kata sembelihan (adz-dzakaah) mengandung arti...',
        options: [
          'Menguliti daging hewan di pasar',
          'Sempurnanya sesuatu atau hilangnya ruh hewan secara sempurna',
          'Memasak hewan laut dengan api besar',
          'Mengikat kaki hewan ternak di kandang',
        ],
        correctIndex: 1,
        explanation: 'Adz-dzakaah secara bahasa artinya sempurnanya sesuatu, yakni matinya hewan secara sempurna sesuai syariat.',
      },
      {
        id: 'fq4_cp2',
        prompt: 'Benda berikut ini TIDAK BOLEH digunakan sebagai alat penyembelih hewan berdasarkan hadis Nabi saw., yaitu...',
        options: ['Pisau baja tajam', 'Potongan besi runcing', 'Kuku dan gigi', 'Batu tajam'],
        correctIndex: 2,
        explanation: 'Dalam HR. Bukhari, Nabi membolehkan menyembelih dengan alat apa saja yang mengalirkan darah dan disebut nama Allah, selain kuku dan gigi.',
      },
      {
        id: 'fq4_cp3',
        prompt: 'Menyembelih hewan liar yang kabur tidak terkendali atau jatuh ke dalam lubang dengan cara melukai bagian tubuh mana saja disebut teknik...',
        options: ['Nahr', 'Dzabh', '\'Aqr (Idhthirari)', 'Wadajain'],
        correctIndex: 2,
        explanation: 'Teknik darurat melukai bagian tubuh hewan liar/terperosok yang sulit dijangkau lehernya disebut \'Aqr (sembelihan idhthirari).',
      },
    ],
  },
  {
    id: 'fq_bab5',
    subject: 'fiqih',
    babNumber: 5,
    title: 'Berpakaian dan Berhias',
    subtitle: 'Kriteria Pakaian Islami, Batas Aurat Laki-Laki & Wanita, serta Mahram',
    kdLabel: 'KD: Memahami adab dan kriteria berpakaian serta berhias, batas aurat laki-laki & wanita, dan larangan isbal/sutra',
    badge: '👘',
    accentColor: '#4F46E5',
    summary:
      'Hukum asal berpakaian dan berhias adalah mubah (QS. Al-A\'raf: 26 & 32) selama memenuhi kriteria menutup aurat, sopan, tidak sombong, dan menjaga identitas sebagai muslim.',
    sections: [
      {
        heading: 'A. Hukum Asal dan Sepuluh Kriteria Berpakaian Islami',
        body: 'Allah menganugerahkan pakaian sebagai penutup aurat sekaligus perhiasan indah yang tetap harus patuh pada batas syariat.',
        points: [
          'Menutup aurat dengan pakaian yang tidak tipis menerawang serta tidak ketat menampakkan lekuk tubuh.',
          'Tidak tasyabbuh (menyerupai pakaian khas lawan jenis atau ciri khas agama lain), dan bukan pakaian syuhrah (mencari sensasi/ketenaran).',
          'Laki-laki diharamkan memakai perhiasan emas maupun kain sutra, serta dilarang isbal (memanjangkan celana/sarung melebihi mata kaki karena sombong atau tanpa alasan).',
          'Dilarang bertato, mencabut alis, merenggangkan gigi, menyambung rambut (wig), berpakaian bergambar makhluk bernyawa atau lambang salib, serta dilarang berlebihan hingga sombong.',
        ],
      },
      {
        heading: 'B. Batas Aurat Laki-Laki dan Perempuan',
        body: 'Setiap muslim wajib mengetahui batas aurat yang harus dijaga di hadapan orang yang bukan mahram.',
        points: [
          'Aurat Laki-Laki: bagian tubuh antara pusar sampai lutut (termasuk paha berdasarkan HR. at-Tirmidzi).',
          'Aurat Wanita di depan laki-laki non-mahram: seluruh anggota tubuh kecuali wajah dan telapak tangan (QS. An-Nuur: 31).',
          'Tiga golongan mahram: karena hubungan nasab/darah (ayah, paman, saudara laki-laki), hubungan susuan, dan hubungan pernikahan (suami, ayah mertua).',
        ],
      },
      {
        heading: 'C. Syarat Busana Muslimah & Kebersihan Diri',
        body: 'Saat keluar rumah atau bertemu orang lain, busana wanita muslimah wajib menutup sempurna namun tetap nyaman dan bersih.',
        points: [
          'Hijab muslimah hendaknya longgar, tebal tidak transparan, tidak menyerupai pakaian laki-laki, tidak memakai parfum menyengat di tempat umum, dan tidak bertujuan pamer.',
          'Berhias diri untuk kerapian seperti menyisir rambut, memotong kuku secara rutin, serta menjaga kebersihan baju sangat dianjurkan Islam.',
        ],
      },
    ],
    keyFacts: [
      'Aurat laki-laki berada di antara pusar dan lutut.',
      'Aurat perempuan di hadapan laki-laki bukan mahram adalah seluruh tubuh kecuali wajah dan telapak tangan.',
      'Laki-laki dilarang memakai perhiasan emas, kain sutra, dan melakukan isbal (celana di bawah mata kaki).',
      'Berpakaian tidak boleh ditujukan untuk kesombongan (HR. Ibnu Majah).',
    ],
    activityTip: {
      title: 'Cek Kerapian Berpakaian Harian',
      steps: [
        'Pastikan pakaian yang kamu kenakan hari ini bersih, longgar, dan menutup aurat dengan sopan.',
        'Bagi siswa laki-laki, biasakan memakai celana atau sarung tidak melebihi mata kaki (tidak isbal).',
        'Bagi siswi perempuan, pastikan kerudung dan busana menutup leher, lengan, serta kaki dengan nyaman.',
      ],
    },
    diagramType: 'fq_bab5',
    checkpointQuestions: [
      {
        id: 'fq5_cp1',
        prompt: 'Batasan aurat laki-laki menurut syariat Islam adalah bagian tubuh...',
        options: [
          'Dari leher sampai dada saja',
          'Di antara pusar hingga lutut',
          'Seluruh tubuh kecuali wajah',
          'Hanya telapak kaki dan tangan',
        ],
        correctIndex: 1,
        explanation: 'Aurat laki-laki berada di antara pusar dan lutut, dan paha termasuk bagian dari aurat yang wajib ditutup.',
      },
      {
        id: 'fq5_cp2',
        prompt: 'Di hadapan laki-laki yang bukan mahram, batas aurat perempuan menurut Islam meliputi...',
        options: [
          'Seluruh anggota tubuh kecuali wajah dan telapak tangan',
          'Dari bahu sampai lutut saja',
          'Hanya bagian kepala dan rambut',
          'Dari pusar sampai mata kaki',
        ],
        correctIndex: 0,
        explanation: 'Aurat perempuan di depan non-mahram adalah seluruh tubuh kecuali wajah dan kedua telapak tangan.',
      },
      {
        id: 'fq5_cp3',
        prompt: 'Manakah kebiasaan berpakaian berikut yang sesuai dengan adab Islam?',
        options: [
          'Laki-laki memakai celana tidak melebihi mata kaki (tidak isbal)',
          'Laki-laki memakai gelang emas untuk pamer',
          'Memanjangkan celana menyapu lantai agar terlihat mewah',
          'Menggunakan pakaian ketat yang menerawang',
        ],
        correctIndex: 0,
        explanation: 'Laki-laki dianjurkan memakai celana atau kain tidak melebihi mata kaki (menghindari isbal) serta dilarang memakai emas dan sutra.',
      },
    ],
  },
  {
    id: 'fq_bab6',
    subject: 'fiqih',
    babNumber: 6,
    title: 'Menghindari Tasyabbuh',
    subtitle: 'Larangan Tasyabbuh, Tato, Mencabut Alis (An-Namshu), dan Qaza\'',
    kdLabel: 'KD: Memahami pengertian tasyabbuh beserta hukum larangan menato, mencabut alis, dan potongan rambut qaza\'',
    badge: '🛡️',
    accentColor: '#9333EA',
    summary:
      'Tasyabbuh adalah meniru atau menyerupai suatu kaum lain maupun lawan jenis dalam ciri khas, gaya berpakaian, akidah, maupun perbuatan yang terlarang dalam Islam—termasuk larangan bertato, mencabut alis, dan qaza\'.',
    sections: [
      {
        heading: 'A. Pengertian dan Hukum Tasyabbuh',
        body: 'Rasulullah saw. bersabda: "Barang siapa menyerupai suatu kaum, maka ia termasuk golongan mereka" (HR. Ahmad & Abu Daud).',
        points: [
          'Tasyabbuh artinya usaha atau perbuatan seseorang untuk menyerupai orang/kaum lain dalam hal akidah, ibadah, akhlak, simbol agama, atau penampilan khas mereka.',
          'Tasyabbuh terhadap lawan jenis—yaitu laki-laki menyerupai perempuan atau perempuan menyerupai laki-laki dalam cara berpakaian dan berdandan—hukumnya haram dan dilaknat (HR. Bukhari & Abu Daud).',
          'Pelajar muslim harus percaya diri dengan jati diri Islami tanpa ikut-ikutan tren yang melanggar syariat.',
        ],
      },
      {
        heading: 'B. Larangan Bertato dan Mencabut Alis (An-Namshu)',
        body: 'Mengubah ciptaan Allah Swt. secara permanen atau menyakiti diri demi gaya hidup tanpa alasan kesehatan adalah perbuatan yang dilaknat.',
        points: [
          'Tato (membuat gambar permanen di kulit dengan jarum dan tinta): hukumnya haram, baik bagi pembuat tato maupun orang yang meminta ditato (HR. Bukhari & Muslim).',
          'An-Namshu (mencabut atau mencukur alis agar tipis atau melengkung): hukumnya haram, kecuali sekadar memotong bulu berlebih yang mengganggu penglihatan.',
          'Termasuk larangan serupa dalam hadis adalah merenggangkan gigi dan menyambung rambut dengan rambut palsu demi kecantikan buatan.',
        ],
      },
      {
        heading: 'C. Hukum Potongan Rambut Qaza\'',
        body: 'Islam juga mengatur adab kerapian rambut agar tidak mengikuti gaya mencukur sebagian kepala yang dilarang Nabi saw.',
        points: [
          'Qaza\' adalah mencukur gundul sebagian rambut kepala dan membiarkan sebagian rambut lainnya panjang tidak merata.',
          'Qaza\' memiliki 4 bentuk: mencukur acak di beberapa tempat, mencukur bagian tengah dan menyisakan pinggir, mencukur bagian samping kanan-kiri dan menyisakan jambul tengah (seperti gaya mohawk), serta mencukur bagian depan/belakang saja.',
          'Hukum qaza\' adalah makruh, namun berubah menjadi haram apabila dilakukan dengan niat tasyabbuh meniru gaya orang non-muslim atau figur yang tidak baik.',
        ],
      },
    ],
    keyFacts: [
      'Tasyabbuh artinya menyerupai orang/kaum lain atau menyerupai lawan jenis -> hukumnya Haram.',
      'Menato tubuh dan mencabut/mencukur alis (An-Namshu) hukumnya Haram dan dilaknat dalam hadis shahih.',
      'Qaza\' adalah mencukur sebagian rambut kepala dan membiarkan sebagian lain tetap panjang.',
      'Hukum Qaza\' adalah makruh, dan menjadi haram jika disertai niat tasyabbuh.',
    ],
    activityTip: {
      title: 'Bangga Jati Diri Muslim',
      steps: [
        'Rapikan rambut dengan potongan merata dan sopan tanpa pola qaza\'.',
        'Pilih model busana yang sesuai kodrat laki-laki atau perempuan serta bersih saat beribadah.',
        'Syukuri wajah dan bentuk alis pemberian Allah tanpa mencabut atau menatonya.',
      ],
    },
    diagramType: 'fq_bab6',
    checkpointQuestions: [
      {
        id: 'fq6_cp1',
        prompt: 'Pengertian tasyabbuh yang benar dalam pelajaran Fiqih adalah...',
        options: [
          'Usaha seseorang untuk menyerupai kaum lain atau lawan jenis dalam ciri khas dan perilaku terlarang',
          'Kegiatan berteman dengan tetangga yang ramah',
          'Kebiasaan berbagi makanan halal dengan keluarga',
          'Mencuci pakaian kotor agar bersih saat salat',
        ],
        correctIndex: 0,
        explanation: 'Tasyabbuh adalah meniru atau menyerupai kaum lain dalam simbol/ibadah/akhlak maupun menyerupai lawan jenis, yang dilarang keras dalam Islam.',
      },
      {
        id: 'fq6_cp2',
        prompt: 'Hukum seorang laki-laki berdandan dan berpakaian menyerupai wanita atau sebaliknya seorang wanita bergaya seperti laki-laki adalah...',
        options: ['Mubah agar unik', 'Haram dan dilarang', 'Sunnah muakkad', 'Wajib dilakukan'],
        correctIndex: 1,
        explanation: 'Berdasarkan hadis riwayat Bukhari, laki-laki yang menyerupai wanita dan wanita yang menyerupai laki-laki hukumnya haram.',
      },
      {
        id: 'fq6_cp3',
        prompt: 'Model potongan rambut dengan cara mencukur gundul sebagian sisi kepala dan membiarkan sebagian lain panjang (seperti mencukur samping dan menyisakan tengah) disebut...',
        options: ['Isbal', 'Adz-Dzakaah', 'Qaza\'', 'Thoyyib'],
        correctIndex: 2,
        explanation: 'Mencukur sebagian rambut kepala sambil membiarkan sebagian lainnya tidak merata disebut Qaza\'.',
      },
    ],
  },
 ];

// Hanya 17 bab pilihan yang aktif pada kurikulum baru; data lama tetap tersedia sebagai arsip.
export const MATERI_CHAPTERS: MateriChapter[] = [...CURRICULUM_2026_MATERI];
