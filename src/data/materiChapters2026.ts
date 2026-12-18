import type { MateriChapter, SubjectId, TopicId } from '../types/app';

type ChapterSeed = {
  id: TopicId; subject: SubjectId; babNumber: number; title: string; badge: string; accentColor: string;
  subtitle: string; summary: string; sections: Array<{heading:string;body:string;points:string[]}>; facts:string[];
  questions:Array<{prompt:string;options:string[]}>;
};

const seeds: ChapterSeed[] = [
{ id:'bi_bab4',subject:'bahasa_indonesia',babNumber:4,title:'Belajar Berwirausaha',badge:'💡',accentColor:'#D97706',subtitle:'Membaca, memahami, dan menyampaikan gagasan tentang wirausaha',
summary:'Wirausaha dimulai dari kepekaan melihat kebutuhan, keberanian mencoba, kreativitas, dan sikap bertanggung jawab. Bahasa membantu kita memahami informasi, merancang produk, serta mempromosikan karya dengan santun.',
sections:[
{heading:'1. Mengenali gagasan dan informasi',body:'Saat membaca cerita atau teks tentang usaha, temukan tokoh, masalah, tujuan, dan tindakan yang dilakukan. Bedakan informasi yang tertulis langsung dengan simpulan yang kita buat berdasarkan petunjuk bacaan.',points:['Tentukan gagasan utama setiap paragraf.','Catat informasi penting seperti bahan, proses, harga, dan manfaat produk.','Gunakan konteks kalimat untuk menafsirkan kosakata atau ungkapan.']},
{heading:'2. Kreativitas dan proses berwirausaha',body:'Produk yang baik berangkat dari kebutuhan calon pengguna. Pembuat produk merencanakan ide, memilih bahan, membuat contoh, meminta masukan, memperbaiki, lalu mengenalkan produknya.',points:['Pilih masalah sederhana yang dapat dibantu oleh produk.','Buat rancangan dan perkirakan bahan serta biaya.','Jelaskan keunggulan produk dengan kalimat jujur dan mudah dipahami.']},
{heading:'3. Berkomunikasi tentang produk',body:'Deskripsi produk sebaiknya menyebutkan nama, fungsi, bahan, kelebihan, dan cara penggunaan. Promosi tidak boleh berisi klaim yang menyesatkan.',points:['Gunakan kalimat efektif dan kosakata yang tepat.','Sampaikan pendapat disertai alasan.','Hargai ide dan masukan teman.']}
],facts:['Wirausaha membutuhkan kreativitas, ketekunan, dan tanggung jawab.','Gagasan utama menunjukkan inti paragraf.','Promosi yang baik harus jujur dan jelas.'],
questions:[
{prompt:'Informasi yang paling tepat dicatat saat membaca teks proses membuat produk adalah ...',options:['Warna kesukaan penulis','Bahan, langkah pembuatan, dan manfaat produk','Jumlah tokoh dalam cerita saja','Pendapat yang tidak berkaitan']},
{prompt:'Mengapa pembuat produk perlu meminta masukan calon pengguna?',options:['Agar tidak perlu memperbaiki produk','Agar produk sesuai kebutuhan dan dapat diperbaiki','Agar harga selalu menjadi paling mahal','Agar pekerjaan berhenti lebih cepat']},
{prompt:'Sebuah iklan menyebut produk “pasti menyembuhkan semua penyakit” tanpa bukti. Sikap bahasa yang tepat adalah ...',options:['Membiarkannya karena menarik','Mengulang klaim agar terkenal','Mengganti dengan informasi manfaat yang benar dan dapat dibuktikan','Menambahkan janji yang lebih besar']}
]},
{ id:'bi_bab5',subject:'bahasa_indonesia',babNumber:5,title:'Cinta Indonesia',badge:'🇮🇩',accentColor:'#DC2626',subtitle:'Memahami teks informasi tentang Indonesia dan menyampaikan kebanggaan secara santun',
summary:'Rasa cinta Indonesia dapat tumbuh melalui pengetahuan tentang sejarah, tempat, budaya, dan kehidupan masyarakat. Pembaca perlu menemukan informasi penting, memahami kosakata, dan menyampaikan pengalaman secara runtut.',
sections:[
{heading:'1. Museum dan informasi sejarah',body:'Museum membantu masyarakat mengenal sejarah Indonesia melalui benda bersejarah, foto, dokumen, dan keterangan koleksi. Saat membaca teks atau label museum, temukan informasi tentang nama benda, asal, waktu, fungsi, dan nilai sejarahnya.',points:['Amati koleksi tanpa menyentuh atau merusaknya.','Baca label dan tata tertib untuk menemukan informasi penting.','Bedakan fakta sejarah dengan dugaan atau pendapat yang belum dibuktikan.']},
{heading:'2. Cerita rakyat dan budaya Indonesia',body:'Cerita rakyat merupakan bagian dari kekayaan budaya yang diwariskan antargenerasi. Cerita dapat menjelaskan asal-usul tempat atau kelompok masyarakat serta menyampaikan pesan tentang sikap dan tanggung jawab.',points:['Kenali tokoh, latar, urutan peristiwa, dan pesan cerita.','Hubungkan sebab dan akibat dari tindakan tokoh.','Hargai cerita rakyat dari berbagai daerah sebagai warisan budaya.']},
{heading:'3. Etika museum dan menulis pengalaman',body:'Pengunjung museum harus mematuhi aturan agar koleksi tetap terawat dan semua orang nyaman. Setelah berkunjung, pengalaman dapat ditulis secara runtut dengan memperhatikan huruf kapital, penulisan angka, dan kalimat sebab-akibat.',points:['Jangan menyentuh koleksi, makan-minum di area terlarang, atau membuang sampah sembarangan.','Gunakan huruf kapital untuk nama orang, tempat, dan awal kalimat.','Gunakan kata penghubung sebab-akibat, lalu ceritakan pengalaman secara berurutan.']}
],facts:['Museum menyimpan benda dan informasi yang membantu masyarakat mengenal sejarah.','Cerita rakyat merupakan bagian dari kekayaan budaya daerah.','Pengalaman berkunjung dapat ditulis runtut dengan huruf kapital, angka, dan sebab-akibat yang tepat.'],
questions:[
{prompt:'Untuk menemukan lokasi suatu tempat dalam teks, kata tanya yang paling sesuai adalah ...',options:['Mengapa','Di mana','Bagaimana perasaan','Berapa suka']},
{prompt:'Kalimat yang paling tepat untuk deskripsi tempat bersejarah adalah ...',options:['Tempat itu pokoknya bagus sekali','Bangunan itu berada di pusat kota dan memiliki bentuk atap bertingkat','Aku tidak tahu apa pun tentang tempat itu','Semua orang pasti menyukai tempat itu']},
{prompt:'Tindakan yang menunjukkan cinta terhadap peninggalan sejarah adalah ...',options:['Mencoret dinding bangunan','Membuang sampah di halaman','Mengikuti aturan kunjungan dan menjaga kebersihan','Mengambil bagian bangunan sebagai kenang-kenangan']}
]},
{ id:'bi_bab6',subject:'bahasa_indonesia',babNumber:6,title:'Sayangi Bumi',badge:'🌏',accentColor:'#16A34A',subtitle:'Memahami bacaan lingkungan dan menyampaikan ajakan menjaga bumi',
summary:'Teks tentang bumi mengajak pembaca memahami masalah lingkungan, menemukan gagasan utama, dan melakukan tindakan nyata. Bahasa persuasif digunakan untuk mengajak orang lain dengan alasan yang masuk akal.',
sections:[
{heading:'1. Memeriksa informasi dari berbagai teks',body:'Bab ini mengajak pembaca mengenali masalah lingkungan melalui artikel, cerita bergambar, dan infografik. Informasi perlu diperiksa dengan membandingkan isi bacaan dan bukti yang tersedia.',points:['Temukan gagasan utama dan data penting dalam teks atau infografik.','Periksa apakah informasi didukung fakta dan sumber yang dapat dipercaya.','Susun hubungan sebab-akibat, misalnya penebangan liar menyebabkan hutan gundul.']},
{heading:'2. Kosakata lingkungan dan imbuhan pe-an',body:'Kosakata lingkungan membantu kita menjelaskan keadaan bumi, seperti kekeringan, penghijauan, penebangan, dan pemilahan sampah. Imbuhan pe-an dapat membentuk kata benda yang menyatakan proses atau hal yang berkaitan dengan kata dasarnya.',points:['Gunakan kosakata sesuai konteks bacaan.','Pahami contoh kata seperti penghijauan dan pemilahan.','Perhatikan bentuk kata saat menyusun kalimat tentang lingkungan.']},
{heading:'3. Mengamati dan mempresentasikan kondisi bumi',body:'Pengamatan lingkungan membantu kita mengenali masalah dan menentukan tindakan yang sesuai. Contoh tindakan baik antara lain menanam pohon, menghemat air, memilah sampah, dan menjaga daerah resapan.',points:['Catat kondisi lingkungan yang diamati secara teliti.','Jelaskan masalah beserta sebab dan akibatnya.','Sampaikan hasil pengamatan dan usulan tindakan dengan runtut.']}
],facts:['Informasi lingkungan perlu diperiksa dari teks, artikel, dan infografik.','Imbuhan pe-an dapat membentuk kata yang menyatakan proses, seperti penghijauan dan pemilahan.','Pengamatan lingkungan perlu disertai penjelasan sebab-akibat dan tindakan nyata.'],
questions:[
{prompt:'Gagasan utama sebuah paragraf biasanya berisi ...',options:['Inti pembahasan paragraf','Contoh yang paling kecil','Nama penulis','Kalimat yang tidak berhubungan']},
{prompt:'Kalimat ajakan yang santun dan jelas adalah ...',options:['Kalian semua selalu salah!','Ayo kurangi sampah plastik dengan membawa tas belanja sendiri.','Jangan peduli pada sungai.','Buang saja sampah di mana pun.']},
{prompt:'Jika bacaan menjelaskan sampah menyumbat saluran lalu menyebabkan banjir, hubungan kedua peristiwa itu adalah ...',options:['Perbandingan','Sebab dan akibat','Urutan abjad','Persamaan bunyi']}
]},
{ id:'ipas_ipa_bab3',subject:'ipas',babNumber:3,title:'Harmoni dalam Ekosistem',badge:'🌿',accentColor:'#16A34A',subtitle:'Komponen ekosistem, hubungan makan-dimakan, dan keseimbangan alam',
summary:'Ekosistem adalah hubungan timbal balik antara makhluk hidup dan lingkungan tak hidup. Setiap organisme memiliki peran sehingga perubahan pada satu bagian dapat memengaruhi bagian lainnya.',
sections:[
{heading:'1. Mengenal ekosistem dan komponennya',body:'Ekosistem adalah hubungan antara makhluk hidup dan lingkungan tak hidup di suatu tempat. Makhluk hidup dapat dipelajari sebagai individu, kumpulan individu sejenis disebut populasi, tempat hidup disebut habitat, dan hubungan berbagai komponen membentuk ekosistem.',points:['Biotik meliputi tumbuhan, hewan, manusia, dan pengurai.','Abiotik meliputi air, tanah, udara, cahaya matahari, dan suhu.','Amati bagaimana komponen biotik dan abiotik saling memengaruhi.']},
{heading:'2. Rantai makanan dan jaring-jaring makanan',body:'Interaksi makan dan dimakan memindahkan energi dari satu organisme ke organisme lain. Rantai makanan menunjukkan satu jalur perpindahan energi, sedangkan beberapa rantai yang saling berhubungan membentuk jaring-jaring makanan.',points:['Produsen, seperti tumbuhan dan fitoplankton, membuat makanan melalui fotosintesis.','Konsumen memperoleh energi dengan memakan organisme lain.','Dekomposer menguraikan sisa makhluk hidup sehingga unsur hara kembali dimanfaatkan tumbuhan.']},
{heading:'3. Keseimbangan ekosistem dan peran manusia',body:'Jumlah organisme saling memengaruhi. Jika satu populasi berkurang, organisme yang memakannya dapat kekurangan sumber makanan. Bencana alam dan aktivitas manusia seperti penebangan liar, kebakaran, serta pencemaran dapat mengganggu keseimbangan.',points:['Jaring-jaring makanan membantu menjaga populasi tetap terkendali.','Kerusakan habitat dapat mendorong satwa mencari makanan ke permukiman.','Manusia dapat menjaga ekosistem dengan melindungi habitat dan mengurangi pencemaran.']}
],facts:['Ekosistem tersusun atas komponen biotik dan abiotik yang saling berinteraksi.','Produsen, konsumen, dan dekomposer memiliki peran dalam perpindahan energi dan daur ulang unsur hara.','Perubahan satu populasi dapat memengaruhi keseimbangan jaring-jaring makanan.'],
questions:[
{prompt:'Yang termasuk komponen abiotik adalah ...',options:['Rumput','Belalang','Cahaya matahari','Jamur']},
{prompt:'Dalam rantai padi → tikus → ular → elang, konsumen tingkat pertama adalah ...',options:['Padi','Tikus','Ular','Elang']},
{prompt:'Jika ular di sawah berkurang drastis, dampak yang mungkin terjadi adalah ...',options:['Populasi tikus dapat meningkat','Padi berubah menjadi hewan','Cahaya matahari hilang','Semua pengurai punah seketika']}
]},
{ id:'ipas_ipa_bab6',subject:'ipas',babNumber:6,title:'Perubahan pada Diriku',badge:'🌱',accentColor:'#0D9488',subtitle:'Pertumbuhan, pubertas, dan cara menjaga kesehatan diri',
summary:'Manusia mengalami pertumbuhan dan perkembangan sepanjang hidup. Masa pubertas merupakan tahap perubahan menuju dewasa yang terjadi secara bertahap dan waktunya dapat berbeda pada setiap orang.',
sections:[
{heading:'1. Memahami masa pubertas',body:'Pubertas adalah masa ketika tubuh anak bertumbuh dan berkembang menuju dewasa. Perubahan terjadi pada fisik, emosi, dan kehidupan sosial. Waktu mulai dan kecepatan perubahan tidak sama pada setiap orang.',points:['Pertumbuhan tinggi badan dan perubahan penampilan termasuk perubahan fisik.','Perubahan suasana hati dan rasa cemas dapat termasuk perubahan emosional.','Keinginan lebih dekat dengan teman sebaya termasuk perubahan sosial.']},
{heading:'2. Perubahan fisik, emosional, dan sosial',body:'Perubahan fisik dapat berupa pertumbuhan tubuh, munculnya jerawat, lebih mudah berkeringat, bau badan, tumbuh rambut halus di area tertentu, serta perubahan suara atau bentuk tubuh. Perubahan emosi dapat berupa suasana hati yang berubah, sedangkan perubahan sosial tampak pada hubungan dengan keluarga dan teman.',points:['Perubahan tubuh merupakan proses alami dan dapat berbeda pada setiap orang.','Kenali perasaan sendiri dan belajar mengelolanya dengan cara sehat.','Hargai teman yang mengalami perubahan lebih cepat atau lebih lambat.']},
{heading:'3. Menjaga kesehatan dan mengambil keputusan',body:'Masa pubertas adalah waktu untuk belajar merawat tubuh, mengelola emosi, dan mengambil keputusan yang bertanggung jawab. Jika merasa khawatir atau bingung, mintalah penjelasan dari orang tua, guru, atau tenaga kesehatan yang tepercaya.',points:['Jaga kebersihan tubuh, makan bergizi, tidur cukup, dan aktif bergerak.','Pilih pergaulan dan kegiatan yang aman serta positif.','Jangan membandingkan perubahan tubuh dengan teman atau menyebarkan informasi pribadi orang lain.']}
],facts:['Pubertas membawa perubahan fisik, emosional, dan sosial.','Waktu dan kecepatan perubahan pubertas berbeda pada setiap orang.','Kebersihan, gizi, tidur cukup, dan dukungan orang tepercaya membantu menjaga kesehatan selama pubertas.'],
questions:[
{prompt:'Contoh pertumbuhan yang dapat diukur adalah ...',options:['Bertambah tinggi badan','Menjadi lebih sabar','Memahami perasaan teman','Mampu bekerja sama']},
{prompt:'Pernyataan yang benar tentang pubertas adalah ...',options:['Semua orang mengalaminya pada usia yang sama','Pubertas merupakan perubahan bertahap menuju kematangan','Pubertas adalah penyakit','Perubahan tubuh selalu sama pada setiap orang']},
{prompt:'Seorang teman mengalami perubahan suara. Sikap terbaik adalah ...',options:['Menertawakannya','Menyebarkan cerita pribadi','Menghargai dan tidak mengejeknya','Memaksanya menjelaskan']}
]},
{ id:'ipas_ips_bab4',subject:'ipas',babNumber:4,title:'Air Sumber Kehidupan',badge:'💧',accentColor:'#0284C7',subtitle:'Siklus air, manfaat, ketersediaan, dan pelestarian sumber air',
summary:'Air terus bergerak melalui siklus alam dan menjadi kebutuhan seluruh makhluk hidup. Ketersediaan air bersih dipengaruhi kondisi lingkungan, penggunaan manusia, dan upaya menjaga sumber air.',
sections:[
{heading:'1. Tahapan siklus air',body:'Air bergerak terus-menerus melalui siklus air. Panas matahari menguapkan air dari permukaan bumi dan tumbuhan. Uap air mendingin menjadi titik air, membentuk awan, lalu turun sebagai hujan. Air hujan sebagian meresap ke tanah dan sebagian mengalir menuju sungai dan laut.',points:['Evaporasi: penguapan air; transpirasi: pelepasan uap air dari tumbuhan.','Kondensasi: pengembunan; presipitasi: jatuhnya hujan atau bentuk curah air lain.','Infiltrasi: penyerapan air ke dalam tanah.']},
{heading:'2. Fungsi dan faktor yang memengaruhi siklus air',body:'Siklus air menjaga ketersediaan air, mendistribusikan air ke berbagai wilayah, membantu mengatur pola cuaca, dan menjaga kestabilan suhu bumi. Perubahan iklim serta aktivitas manusia dapat memengaruhi tahapan siklus tersebut.',points:['Air dibutuhkan manusia, hewan, dan tumbuhan untuk hidup.','Air hujan yang meresap membantu mengisi cadangan air tanah.','Pencemaran dan perubahan lingkungan dapat mengganggu ketersediaan air bersih.']},
{heading:'3. Melestarikan ketersediaan air',body:'Ketersediaan air dapat dijaga dengan menggunakan air secara hemat, mencegah pencemaran, memperbanyak daerah resapan, dan melakukan reboisasi. Tindakan sederhana di rumah dan sekolah membantu menjaga siklus air.',points:['Hemat air dan perbaiki keran yang bocor.','Jangan membuang sampah atau limbah ke sungai.','Tanam pohon dan jaga tanah terbuka agar air dapat meresap.']}
],facts:['Siklus air meliputi evaporasi, transpirasi, kondensasi, presipitasi, dan infiltrasi.','Siklus air membantu menjaga ketersediaan air, pola cuaca, dan kestabilan suhu.','Hemat air, kurangi pencemaran, buat daerah resapan, dan lakukan reboisasi untuk menjaga ketersediaan air.'],
questions:[
{prompt:'Perubahan uap air menjadi titik-titik air yang membentuk awan disebut ...',options:['Evaporasi','Kondensasi','Infiltrasi','Transpirasi']},
{prompt:'Tindakan yang paling membantu menjaga daerah resapan air adalah ...',options:['Menutup tanah dengan beton seluruhnya','Menebang pohon di lereng','Menanam pohon dan menjaga ruang terbuka','Membuang sampah ke selokan']},
{prompt:'Air sungai terlihat jernih tetapi berada dekat pembuangan limbah. Kesimpulan yang tepat adalah ...',options:['Pasti aman diminum','Tetap perlu diuji atau diolah sebelum digunakan','Tidak mungkin mengandung kuman','Boleh diminum tanpa pemeriksaan']}
]},
{ id:'ipas_ips_bab5',subject:'ipas',babNumber:5,title:'Daerahku yang Bersejarah',badge:'🏛️',accentColor:'#A16207',subtitle:'Mengenal sumber sejarah, perubahan daerah, dan pelestarian warisan',
summary:'Sejarah daerah membantu kita memahami asal-usul, perubahan kehidupan, dan identitas masyarakat. Informasi sejarah diperoleh dengan membandingkan sumber dan memeriksa keandalannya.',
sections:[
{heading:'1. Peninggalan sejarah dan sumber informasi',body:'Peninggalan sejarah membantu kita memahami kehidupan masyarakat pada masa lalu dan hubungannya dengan keadaan sekarang. Informasi dapat diperoleh melalui pengamatan benda atau bangunan, buku, surat kabar, peta, foto, serta wawancara dengan orang yang mengetahui sejarah daerah.',points:['Amati bentuk, bahan, fungsi, dan lokasi peninggalan.','Bandingkan keterangan dari beberapa sumber.','Catat hasil pengamatan dan wawancara secara runtut.']},
{heading:'2. Warisan budaya benda dan tak benda',body:'Warisan budaya adalah kebiasaan atau adat yang diwariskan turun-temurun. Warisan budaya benda dapat dilihat dan diraba, sedangkan warisan budaya tak benda hidup dalam praktik masyarakat.',points:['Warisan benda: pakaian, bangunan, senjata, alat musik, alat produksi, dan makanan.','Warisan tak benda: musik, tarian, resep, adat istiadat, keterampilan, dan bahasa daerah.','Kenali nilai warisan budaya yang menjadi ciri khas daerah.']},
{heading:'3. Menyelidiki dan melestarikan sejarah daerah',body:'Sejarah daerah dapat dipelajari melalui studi literatur dan wawancara dengan orang tua, guru, atau tokoh masyarakat. Hasil penyelidikan dapat dibuat menjadi laporan dan dipresentasikan kepada teman.',points:['Jangan merusak atau mengambil benda peninggalan.','Hormati aturan di museum dan situs sejarah.','Dokumentasikan hasil penyelidikan agar sejarah daerah dikenal generasi berikutnya.']}
],facts:['Peninggalan sejarah membantu menjelaskan hubungan masa lalu dengan kehidupan sekarang.','Warisan budaya dapat berupa benda dan tak benda.','Studi literatur dan wawancara dapat membantu menyelidiki sejarah daerah.'],
questions:[
{prompt:'Contoh sumber sejarah berupa benda adalah ...',options:['Cerita yang belum diperiksa','Prasasti peninggalan masa lalu','Pendapat tanpa bukti','Iklan masa kini']},
{prompt:'Mengapa peneliti membandingkan beberapa sumber sejarah?',options:['Agar dapat memilih cerita paling menarik saja','Untuk memeriksa kesesuaian dan keandalan informasi','Agar tidak perlu membaca dokumen','Supaya semua sumber dianggap sama benar']},
{prompt:'Saat mengunjungi situs bersejarah, tindakan yang tepat adalah ...',options:['Mencoret batu peninggalan','Membawa pulang artefak','Mengikuti aturan dan tidak merusak benda','Memanjat bangunan rapuh']}
]},
{ id:'en_bab4',subject:'bahasa_inggris',babNumber:4,title:'A Market Day',badge:'🛍️',accentColor:'#D97706',subtitle:'Talking about things for sale, prices, and simple market conversations',
summary:'A market is a place where people buy and sell things. We can name products, ask about prices, describe quantities, and use polite expressions when speaking to sellers.',
sections:[
{heading:'1. Market vocabulary and price tags',body:'A market is a place where people buy and sell goods. In this chapter, learners identify items such as a pencil case and a book, read price tags, and describe the value of objects.',points:['Key words: sell, buy, price, and price tag.','Read numbers and prices in rupiah carefully.','Use adjectives such as cheap and expensive to describe value.']},
{heading:'2. Useful buying and selling phrases',body:'Buying and selling conversations use simple questions and responses. A buyer asks about an item or its price, while a seller explains the price and gives the goods.',points:['“How much is this pencil case?”','“It is five thousand rupiahs.”','“I would like to buy it, please.”']},
{heading:'3. Describing the value of objects',body:'Objects can be described by their features and price. Comparing two objects helps a buyer decide which one is suitable for their needs and budget.',points:['Use “cheap” for an item with a low price and “expensive” for a high price.','Describe an object with clear words, such as “a small blue pencil case”.','Use polite language when accepting or declining an offer.']}
],facts:['Ungkapan jual-beli digunakan untuk menanyakan barang dan harga dengan sopan.','Price tag menunjukkan harga barang yang dijual.','Kata cheap dan expensive dapat digunakan untuk menjelaskan nilai suatu benda.'],
questions:[
{prompt:'Which question asks about the price of apples?',options:['How old are the apples?','How much are the apples?','Where do apples sleep?','How many is the price?']},
{prompt:'Choose the correct phrase for two kilograms of rice.',options:['Two kilo rice','Two kilograms of rice','Two rice kilogramses','Two kilogram rice are']},
{prompt:'A seller says, “Here you are.” What is a polite reply?',options:['Thank you.','Go away.','Never mind you.','I am a chair.']}
]},
{ id:'en_bab5',subject:'bahasa_inggris',babNumber:5,title:'At the Library',badge:'📚',accentColor:'#2563EB',subtitle:'Library places, rules, and borrowing or returning books',
summary:'A library is a place to read, study, and borrow books. Visitors should understand signs, follow library rules, and use polite expressions when asking for help.',
sections:[
{heading:'1. Library places and book vocabulary',body:'A library is a place to read, study, and borrow books. Learners identify books and library facilities and talk about their favorite books.',points:['A librarian helps visitors find books.','A bookshelf is used to keep books.','A book can be borrowed and returned according to library rules.']},
{heading:'2. Saying what you can and cannot do',body:'Library rules explain actions that are allowed and not allowed. Visitors should keep quiet, care for books, and respect people who are reading.',points:['Use “can” to say what is allowed or possible.','Use “cannot” or “can’t” to say what is not allowed.','Follow signs and instructions in the library.']},
{heading:'3. Asking politely and borrowing books',body:'A polite request helps visitors ask for what they need. A borrower should ask permission, listen to the librarian, and return the book on time.',points:['“May I borrow this book, please?”','“Can you help me find this book?”','Say “please” and “thank you” when asking for help.']}
],facts:['Pengunjung perpustakaan perlu mengetahui hal yang boleh dan tidak boleh dilakukan.','Ungkapan permintaan seperti “May I borrow this book, please?” digunakan untuk meminta sesuatu dengan sopan.','Buku pinjaman harus dirawat dan dikembalikan sesuai aturan.'],
questions:[
{prompt:'Who helps visitors find books in a library?',options:['A farmer','A librarian','A pilot','A mechanic']},
{prompt:'What does “Be quiet” mean?',options:['Run quickly','Speak softly','Eat your lunch','Leave all books']},
{prompt:'Which sentence politely asks to borrow a book?',options:['Give me book now!','May I borrow this book?','I am book borrow.','Where you book?']}
]},
{ id:'en_bab6',subject:'bahasa_inggris',babNumber:6,title:'Reading a Lot of Stories',badge:'📖',accentColor:'#7C3AED',subtitle:'Understanding story characters, events, and preferences',
summary:'Stories help readers imagine events and learn from characters. Readers identify the setting, characters, problem, important events, and ending to understand the whole story.',
sections:[
{heading:'1. Two imaginative stories',body:'This chapter introduces “The Mouse Deer and the Crocodiles” and “The Boy Who Cried Wolf”. Readers identify the characters, setting, problem, and important events in each story.',points:['The mouse deer uses a plan to cross the river.','The boy repeatedly gives a false warning, so the villagers stop trusting him.','Think about whether a character’s actions are right and what consequences follow.']},
{heading:'2. Sequencing events and past tense',body:'Readers arrange story events in the correct order and notice past-tense verbs when telling what happened. Details from pictures and sentences help make a prediction.',points:['Recognize verb pairs such as see/saw, go/went, run/ran, and jump/jumped.','Arrange events from beginning to ending.','Use story clues to explain why a character acted in a certain way.']},
{heading:'3. Retelling and discussing stories',body:'After reading, learners retell or rewrite a story, discuss characters’ choices, and create a suitable ending. A good response refers to events in the story.',points:['Retell the story in sequence using past-tense verbs.','Explain the lesson or message from the characters’ actions.','Work with friends and listen to different interpretations.']}
],facts:['The Mouse Deer and the Crocodiles dan The Boy Who Cried Wolf adalah cerita imajinatif yang dipelajari dalam bab ini.','Kata kerja bentuk lampau digunakan untuk menceritakan peristiwa yang sudah terjadi.','Urutan peristiwa dan tindakan tokoh membantu pembaca memahami pesan cerita.'],
questions:[
{prompt:'Which story element tells where and when events happen?',options:['Setting','Title page','Price','Author’s address']},
{prompt:'A character cannot find the way home. This is an example of ...',options:['A setting','A problem','A book cover','An author']},
{prompt:'Which sentence gives an opinion with a reason?',options:['I like it.','The book is blue.','I like the story because the character helps her friends.','There are ten pages.']}
]},
{ id:'pai_bab6',subject:'pai',babNumber:6,title:'Hidup Damai dalam Kebersamaan',badge:'☪️',accentColor:'#0F766E',subtitle:'Memahami pesan Surah Ali ‘Imran/3:64 dan Al-Baqarah/2:256',
summary:'Islam mengajarkan dialog yang baik, ajakan kepada nilai tauhid, dan sikap tidak memaksakan keyakinan. Perbedaan perlu dihadapi dengan ilmu, adab, dan penghormatan.',
sections:[
{heading:'1. Membaca, menulis, dan menghafal ayat',body:'Pelajari Surah Ali ‘Imran/3:64 dan Al-Baqarah/2:256 dengan bimbingan guru. Kegiatan belajar meliputi membaca ayat dengan benar, menyalin tulisan Arab, memahami terjemahan, dan berlatih menghafalkannya.',points:['Perhatikan makhraj huruf dan panjang-pendek bacaan.','Salin ayat dengan memperhatikan huruf dan harakat.','Baca terjemahan dan ulangi hafalan sedikit demi sedikit.']},
{heading:'2. Terjemahan dan pesan pokok ayat',body:'Surah Ali ‘Imran/3:64 mengajak kepada kalimat yang sama, yaitu menyembah Allah dan tidak mempersekutukan-Nya. Surah Al-Baqarah/2:256 menegaskan bahwa tidak ada paksaan dalam agama. Pesan ayat dipahami dengan ilmu dan sikap yang bijaksana.',points:['Teguhkan ibadah hanya kepada Allah.','Sampaikan ajakan dengan hikmah, bukan paksaan.','Hormati kebebasan orang lain dalam menjalankan keyakinan.']},
{heading:'3. Menerapkan hidup damai',body:'Pesan kedua ayat dapat diterapkan dengan menjaga hubungan baik, menghormati perbedaan, dan bekerja sama dalam kegiatan sosial yang bermanfaat. Sikap damai tidak berarti mencampuradukkan ibadah atau keyakinan.',points:['Bertutur kata santun dan tidak menghina agama lain.','Bekerja sama dalam kebersihan, kemanusiaan, dan kebaikan.','Tetap teguh beribadah sambil menghormati orang lain.']}
],facts:['Ali ‘Imran/3:64 mengajak kepada tauhid.','Al-Baqarah/2:256 menyatakan tidak ada paksaan dalam agama.','Dialog dan kerja sama harus dilakukan dengan adab.'],
questions:[
{prompt:'Pesan utama Surah Al-Baqarah ayat 256 adalah ...',options:['Memaksakan keyakinan','Tidak ada paksaan dalam agama','Melarang semua bentuk dialog','Mengutamakan pertengkaran']},
{prompt:'Surah Ali ‘Imran ayat 64 mengajak kepada ...',options:['Menyembah Allah dan tidak mempersekutukan-Nya','Menyembah banyak tuhan','Menghina keyakinan lain','Menghindari semua percakapan']},
{prompt:'Contoh hidup damai dalam keberagaman adalah ...',options:['Memaksa teman mengikuti ibadah kita','Mengejek perbedaan','Bekerja sama dalam kegiatan sosial dan saling menghormati','Menolak berteman dengan siapa pun']}
]},
{ id:'pai_bab7',subject:'pai',babNumber:7,title:'Ketika Kehidupan Telah Berhenti',badge:'🌙',accentColor:'#475569',subtitle:'Makna Hari Akhir, peristiwa, dan hikmah keimanan',
summary:'Beriman kepada Hari Akhir berarti meyakini bahwa kehidupan dunia akan berakhir dan manusia dibangkitkan untuk mempertanggungjawabkan amalnya. Keyakinan ini mendorong perilaku bertanggung jawab.',
sections:[
{heading:'1. Makna Hari Akhir',body:'Hari Akhir adalah berakhirnya kehidupan dunia dan dimulainya kehidupan akhirat. Waktu terjadinya hanya diketahui Allah, sehingga manusia diperintahkan mempersiapkan diri dengan amal saleh.',points:['Kehidupan dunia bersifat sementara.','Setiap manusia bertanggung jawab atas perbuatannya.','Tidak seorang pun mengetahui waktu pasti kiamat.']},
{heading:'2. Peristiwa setelah kehidupan dunia',body:'Ajaran Islam menjelaskan bahwa manusia akan dibangkitkan, dikumpulkan, dan dimintai pertanggungjawaban atas amalnya. Peristiwa akhirat dipelajari berdasarkan keterangan Al-Qur’an dan hadis yang benar.',points:['Yaumul Ba‘ats: hari dibangkitkannya manusia.','Yaumul Mahsyar: hari manusia dikumpulkan.','Hisab: perhitungan amal; mizan berkaitan dengan penimbangan amal.']},
{heading:'3. Hikmah beriman',body:'Iman kepada Hari Akhir mengingatkan manusia untuk jujur, berbuat baik, menjauhi kezaliman, dan menggunakan waktu untuk hal bermanfaat.',points:['Berani bertanggung jawab atas kesalahan.','Tidak meremehkan kebaikan sekecil apa pun.','Menjaga hubungan baik dengan Allah dan sesama.']}
],facts:['Hari Akhir adalah akhir kehidupan dunia dan awal kehidupan akhirat.','Waktu kiamat hanya Allah yang mengetahui.','Iman kepada Hari Akhir mendorong amal saleh dan tanggung jawab.'],
questions:[
{prompt:'Siapa yang mengetahui waktu pasti terjadinya kiamat?',options:['Semua manusia','Hanya Allah','Para pedagang','Setiap anak']},
{prompt:'Yaumul Ba‘ats berarti ...',options:['Hari kebangkitan','Hari perdagangan','Hari kelahiran','Hari panen']},
{prompt:'Sikap yang mencerminkan iman kepada Hari Akhir adalah ...',options:['Berbuat curang saat tidak diawasi','Menghindari tanggung jawab','Jujur meskipun tidak ada yang melihat','Meremehkan hak orang lain']}
]},
{ id:'pai_bab8',subject:'pai',babNumber:8,title:'Senangnya Berteman',badge:'🤝',accentColor:'#0D9488',subtitle:'Persaudaraan, pertemanan lintas perbedaan, dan sikap saling menghargai',
summary:'Persaudaraan dalam Islam dibangun dengan kasih sayang, kepedulian, dan akhlak yang baik. Kita dapat berteman serta bekerja sama dengan siapa pun dalam kebaikan tanpa menghilangkan keyakinan masing-masing.',
sections:[
{heading:'1. Persaudaraan dalam Islam',body:'Ukhuwah mengajarkan umat untuk saling menyayangi, membantu, menjaga kehormatan, dan tidak menyakiti. Persaudaraan diwujudkan dalam tindakan nyata.',points:['Menolong teman yang kesulitan.','Tidak menyebarkan aib atau ejekan.','Memaafkan dan menyelesaikan perselisihan dengan baik.']},
{heading:'2. Berteman tanpa membedakan agama',body:'Islam mengajarkan umatnya untuk berbuat baik dan adil kepada orang lain. Perbedaan agama bukan alasan untuk memutus persahabatan. Pertemanan dan kerja sama dalam urusan sosial dapat dilakukan sambil tetap menjaga keyakinan serta menghormati ibadah masing-masing.',points:['Tidak memilih teman berdasarkan agama atau sukunya.','Tidak mengganggu teman yang sedang beribadah.','Bekerja sama dalam tugas, kebersihan, dan kegiatan kemanusiaan.']},
{heading:'3. Hikmah persahabatan',body:'Persahabatan yang sehat melatih empati, kejujuran, kerja sama, dan kemampuan menghargai perbedaan.',points:['Pilih teman yang saling mengajak pada kebaikan.','Berani menolak ajakan yang merugikan dengan santun.','Jadilah teman yang dapat dipercaya.']}
],facts:['Ukhuwah mengajarkan kasih sayang dan saling menolong.','Adil dan menghormati orang lain berlaku dalam keberagaman.','Persahabatan yang baik membawa manfaat dan akhlak terpuji.'],
questions:[
{prompt:'Contoh perilaku ukhuwah adalah ...',options:['Membiarkan teman kesusahan','Menolong teman yang membutuhkan','Menyebarkan rahasia teman','Mengejek kekurangan teman']},
{prompt:'Saat teman berbeda agama merayakan hari besarnya, sikap yang tepat adalah ...',options:['Menghina perayaannya','Memaksa mengikuti keyakinan kita','Menghormati dan tetap bersikap baik','Memutus semua pertemanan']},
{prompt:'Teman mengajak melakukan tindakan yang merugikan orang lain. Sebaiknya kita ...',options:['Ikut agar diterima','Menolak dengan santun dan mengajak pada hal baik','Merekam lalu menyebarkan','Memaksa teman bertengkar']}
]},
{ id:'pai_bab9',subject:'pai',babNumber:9,title:'Ibadah Haji dan Kurban',badge:'🕋',accentColor:'#92400E',subtitle:'Mengenal ketentuan, rangkaian ibadah haji, dan ibadah kurban',
summary:'Haji adalah ibadah ke Baitullah pada waktu dan tata cara tertentu bagi muslim yang mampu. Kurban merupakan ibadah menyembelih hewan tertentu pada waktu yang ditentukan sebagai bentuk ketaatan dan kepedulian.',
sections:[
{heading:'1. Ibadah haji',body:'Haji adalah berkunjung ke Baitullah untuk melaksanakan rangkaian ibadah tertentu pada waktu yang telah ditetapkan. Haji diwajibkan sekali seumur hidup bagi muslim yang memenuhi syarat mampu.',points:['Ihram dilakukan dengan niat memulai ibadah haji.','Wukuf di Arafah merupakan rukun haji yang sangat penting.','Rangkaian rukun lainnya meliputi tawaf ifadah, sa‘i, tahalul, dan tertib.']},
{heading:'2. Ibadah kurban',body:'Kurban adalah menyembelih hewan ternak tertentu pada Iduladha dan hari tasyrik sebagai bentuk ketaatan kepada Allah. Ibadah ini mengingatkan umat pada keteladanan Nabi Ibrahim dan Nabi Ismail serta mengajarkan kepedulian sosial.',points:['Hewan kurban harus termasuk hewan ternak yang dibolehkan dan memenuhi syarat.','Hewan harus cukup umur dan sehat sesuai ketentuan.','Daging kurban dibagikan kepada orang yang membutuhkan dan masyarakat.']},
{heading:'3. Hikmah haji dan kurban',body:'Haji melatih kesabaran, disiplin, persatuan, dan kesetaraan. Kurban mengajarkan keikhlasan, kepedulian, dan kesediaan berbagi.',points:['Jaga ketertiban dan kesehatan selama berhaji.','Rawat hewan dengan baik sebelum kurban.','Utamakan keikhlasan dan kepedulian kepada sesama.']}
],facts:['Wukuf di Arafah merupakan rukun haji.','Kurban dilakukan pada Iduladha dan hari tasyrik.','Haji dan kurban mengajarkan ketaatan serta kepedulian.'],
questions:[
{prompt:'Rukun haji yang dilaksanakan di Padang Arafah adalah ...',options:['Wukuf','Membeli oleh-oleh','Berkunjung ke pasar','Tidur di hotel']},
{prompt:'Ibadah kurban dilaksanakan pada ...',options:['Setiap hari tanpa waktu tertentu','Iduladha dan hari tasyrik','Hari pertama Ramadan','Hari Jumat saja']},
{prompt:'Hikmah berbagi daging kurban adalah ...',options:['Membuat orang lain iri','Menumbuhkan kepedulian dan kebersamaan','Menyimpan semua untuk diri sendiri','Membanggakan kekayaan']}
]},
{ id:'pai_bab10',subject:'pai',babNumber:10,title:'Keteladanan Khulafaurasyidin',badge:'⭐',accentColor:'#B45309',subtitle:'Meneladani kepemimpinan dan akhlak empat khalifah',
summary:'Khulafaurasyidin adalah empat khalifah pertama setelah Nabi Muhammad saw. Kisah mereka mengajarkan keimanan, kejujuran, keadilan, musyawarah, ilmu, dan kepedulian.',
sections:[
{heading:'1. Abu Bakar Ash-Shiddiq r.a.',body:'Abu Bakar Ash-Shiddiq adalah khalifah pertama setelah Rasulullah saw. Beliau dikenal jujur, setia, lembut, dan teguh dalam membela kebenaran. Kepemimpinannya membantu menjaga persatuan umat.',points:['Teladani kejujuran dan kesetiaan kepada kebenaran.','Bersikap lembut tetapi teguh ketika menghadapi masalah.','Peduli kepada orang yang membutuhkan.']},
{heading:'2. Umar bin Khattab r.a.',body:'Umar bin Khattab adalah khalifah kedua. Beliau dikenal tegas, berani, dan sangat memperhatikan keadilan. Pemimpin harus memastikan hak masyarakat terpenuhi dan tidak bertindak pilih kasih.',points:['Berlaku adil kepada semua orang.','Berani mengakui dan memperbaiki kesalahan.','Mendahulukan kepentingan masyarakat.']},
{heading:'3. Usman bin Affan dan Ali bin Abi Thalib r.a.',body:'Usman bin Affan adalah khalifah ketiga yang dikenal dermawan dan berjasa dalam pemeliharaan mushaf Al-Qur’an. Ali bin Abi Thalib adalah khalifah keempat yang dikenal berilmu, berani, dan bijaksana.',points:['Usman: teladani kedermawanan dan kepedulian terhadap Al-Qur’an.','Ali: teladani semangat menuntut ilmu dan kebijaksanaan.','Terapkan kejujuran, keadilan, kedermawanan, dan tanggung jawab.']}
],facts:['Abu Bakar: jujur, setia, dan teguh.','Umar: adil dan tegas.','Usman: dermawan; Ali: berilmu dan bijaksana.'],
questions:[
{prompt:'Khalifah yang dikenal sangat adil dan tegas adalah ...',options:['Abu Bakar','Umar bin Khattab','Usman bin Affan','Ali bin Abi Thalib']},
{prompt:'Usman bin Affan dikenal sebagai pribadi yang ...',options:['Dermawan','Suka berbohong','Tidak peduli umat','Menolak ilmu']},
{prompt:'Jika menjadi ketua kelas, teladan Ali bin Abi Thalib yang dapat diterapkan adalah ...',options:['Mengambil keputusan tanpa mendengar','Mencintai ilmu dan bersikap bijaksana','Membeda-bedakan teman','Menghindari tanggung jawab']}
]},
{ id:'pp_bab3',subject:'pancasila',babNumber:3,title:'Keragaman Budaya Indonesiaku',badge:'🎭',accentColor:'#E11D48',subtitle:'Mengenal, menghargai, dan melestarikan budaya Nusantara',
summary:'Indonesia memiliki keragaman suku, bahasa, adat, rumah, pakaian, tarian, lagu, dan alat musik daerah. Keragaman adalah kekayaan bangsa yang perlu dihargai dalam semangat Bhinneka Tunggal Ika.',
sections:[
{heading:'1. Budaya daerah Indonesia',body:'Indonesia memiliki keragaman budaya yang tampak dalam suku bangsa, bahasa daerah, pakaian tradisional, makanan dan minuman khas, senjata, rumah, tarian, alat musik, dan lagu daerah.',points:['Kenali contoh budaya dari berbagai daerah.','Cari tahu fungsi dan makna budaya bagi masyarakatnya.','Gunakan informasi yang tepat saat memperkenalkan budaya.']},
{heading:'2. Menghargai keragaman budaya',body:'Keragaman budaya merupakan kekayaan bangsa. Setiap warga perlu menghargai perbedaan dan menghindari sikap merendahkan budaya daerah lain.',points:['Bersikap terbuka saat mempelajari tradisi daerah lain.','Tidak mengejek bahasa, pakaian, makanan, atau kesenian daerah.','Bekerja sama dalam kegiatan yang melibatkan teman dari latar budaya berbeda.']},
{heading:'3. Menampilkan dan melestarikan budaya daerah',body:'Pelestarian budaya dapat dilakukan dengan mempelajari, mendokumentasikan, dan menampilkan seni daerah. Pertunjukan budaya di sekolah melatih kreativitas, kerja sama, dan rasa bangga terhadap Indonesia.',points:['Pilih pertunjukan seni daerah dan pelajari maknanya.','Bagi tugas dan berlatih bersama kelompok.','Tampilkan budaya dengan sikap hormat dan percaya diri.']}
],facts:['Keragaman budaya Indonesia tampak pada bahasa, pakaian, rumah, makanan, tarian, musik, dan lagu daerah.','Bhinneka Tunggal Ika mengajarkan persatuan di tengah perbedaan.','Pertunjukan seni daerah dapat menjadi salah satu cara melestarikan budaya.'],
questions:[
{prompt:'Semboyan yang mengajarkan persatuan dalam keberagaman adalah ...',options:['Tut Wuri Handayani','Bhinneka Tunggal Ika','Ing Ngarsa Sung Tuladha','Sekali Merdeka']},
{prompt:'Saat teman memperkenalkan tarian daerahnya, sikap yang tepat adalah ...',options:['Menertawakan gerakannya','Mendengarkan dan menghargai penjelasannya','Menyebut budaya sendiri paling baik','Melarang teman bercerita']},
{prompt:'Cara melestarikan budaya yang tepat adalah ...',options:['Mengubah cerita tradisi tanpa keterangan','Mempelajari dan mengikuti kegiatan budaya dengan hormat','Merusak alat musik tradisional','Mengejek bahasa daerah']}
]},
{ id:'pp_bab4',subject:'pancasila',babNumber:4,title:'Aku dan Lingkungan Sekitarku',badge:'🏡',accentColor:'#0E7490',subtitle:'Mengenali karakteristik daerah dan berpartisipasi menjaga lingkungan',
summary:'Lingkungan tempat tinggal memiliki karakteristik alam dan sosial yang beragam. Setiap warga dapat berpartisipasi menjaga lingkungan, memanfaatkan potensi daerah, dan menyelesaikan masalah bersama.',
sections:[
{heading:'1. Mengenal karakteristik wilayah tempat tinggal',body:'Tempat tinggal merupakan bagian dari wilayah kabupaten atau kota di Negara Kesatuan Republik Indonesia. Karakteristik wilayah dapat dikenali dari alamat, ciri lingkungan, pekerjaan penduduk, cuaca, fasilitas umum, dan tempat penting.',points:['Kenali nama kabupaten/kota dan kantor pemerintahannya.','Cari informasi tentang rumah sakit, ruang publik, tempat wisata, dan objek khas daerah.','Jelaskan ciri daerah berdasarkan hasil pengamatan dan sumber informasi.']},
{heading:'2. Gotong royong di lingkungan sekitar',body:'Gotong royong adalah usaha saling membantu untuk mencapai tujuan bersama. Praktiknya dapat dilakukan di rumah, sekolah, dan masyarakat untuk menjaga kebersihan, kenyamanan, serta hubungan antarwarga.',points:['Di rumah: membersihkan rumah bersama keluarga.','Di sekolah: menjaga kebersihan kelas dan membantu teman.','Di masyarakat: kerja bakti, membantu tetangga, dan merawat fasilitas umum.']},
{heading:'3. Merancang praktik gotong royong',body:'Warga dapat menyusun program sederhana untuk membuat daerah lebih baik. Kegiatan dapat berupa kerja bakti, kampanye kota bersih, permainan tradisional, atau program merawat fasilitas umum.',points:['Rancang kegiatan melalui persiapan, pelaksanaan, dan evaluasi.','Bagi tugas secara adil dan dengarkan pendapat anggota kelompok.','Buat kampanye kebersihan melalui poster, pidato, puisi, atau yel-yel.']}
],facts:['Karakteristik wilayah tempat tinggal dapat dikenali dari kondisi alam, pekerjaan warga, fasilitas, dan objek khas daerah.','Gotong royong merupakan usaha saling membantu untuk mencapai tujuan bersama.','Kerja bakti, permainan tradisional, dan kampanye kebersihan dapat memperkuat gotong royong.'],
questions:[
{prompt:'Kegiatan yang banyak berkaitan dengan wilayah pantai adalah ...',options:['Nelayan dan budidaya rumput laut','Menambang salju','Berkebun teh di lereng tinggi','Mengelola kebun apel pegunungan saja']},
{prompt:'Warga menemukan saluran air tersumbat sampah. Langkah awal yang tepat adalah ...',options:['Menyalahkan satu orang tanpa bukti','Bermusyawarah dan melakukan pembersihan dengan aman','Membiarkan sampai banjir','Membuang sampah tambahan']},
{prompt:'Mengapa karakteristik wilayah perlu dipahami sebelum merancang kegiatan warga?',options:['Agar kegiatan sesuai kondisi dan kebutuhan daerah','Agar semua daerah memiliki kegiatan sama','Supaya potensi alam diabaikan','Agar warga tidak ikut berpartisipasi']}
]}
];

const subjectLabels: Record<SubjectId,string> = {
  bahasa_indonesia:'Bahasa Indonesia', ipas:'IPAS', bahasa_inggris:'Bahasa Inggris',
  pai:'Pendidikan Agama Islam', pancasila:'Pendidikan Pancasila', fiqih:'Fiqih Islam',
};

export const CURRICULUM_2026_MATERI: MateriChapter[] = seeds.map((seed) => ({
  id:seed.id, subject:seed.subject, babNumber:seed.babNumber, title:seed.title,
  subtitle:seed.subtitle, kdLabel:`Kurikulum Kelas V • ${subjectLabels[seed.subject]} • Materi berdasarkan bab pilihan buku`,
  badge:seed.badge, accentColor:seed.accentColor, summary:seed.summary,
  sections:seed.sections.map((section)=>({...section})),
  keyFacts:seed.facts,
  activityTip:{title:'Aktivitas Belajar',steps:['Baca materi dan tandai informasi penting.','Diskusikan contoh yang dekat dengan kehidupan sehari-hari.','Kerjakan Pos Pemahaman dan periksa kembali alasan jawaban.']},
  diagramType:seed.id,
  checkpointQuestions:seed.questions.map((question,index)=>({...question,id:`${seed.id}_cp${index+1}`})),
}));
