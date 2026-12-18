import type { MateriChapter, SubjectId, TopicId } from '../types/app';

type ChapterSeed = {
  id: TopicId; subject: SubjectId; babNumber: number; title: string; badge: string; accentColor: string;
  subtitle: string; summary: string; sections: Array<{heading:string;body:string;points:string[]}>; facts:string[];
  questions:Array<{prompt:string;options:string[];correctIndex:number;explanation:string}>;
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
{prompt:'Informasi yang paling tepat dicatat saat membaca teks proses membuat produk adalah ...',options:['Warna kesukaan penulis','Bahan, langkah pembuatan, dan manfaat produk','Jumlah tokoh dalam cerita saja','Pendapat yang tidak berkaitan'],correctIndex:1,explanation:'Informasi bahan, langkah, dan manfaat membantu pembaca memahami proses serta fungsi produk.'},
{prompt:'Mengapa pembuat produk perlu meminta masukan calon pengguna?',options:['Agar tidak perlu memperbaiki produk','Agar produk sesuai kebutuhan dan dapat diperbaiki','Agar harga selalu menjadi paling mahal','Agar pekerjaan berhenti lebih cepat'],correctIndex:1,explanation:'Masukan pengguna membantu menemukan kekurangan dan menyesuaikan produk dengan kebutuhan.'},
{prompt:'Sebuah iklan menyebut produk “pasti menyembuhkan semua penyakit” tanpa bukti. Sikap bahasa yang tepat adalah ...',options:['Membiarkannya karena menarik','Mengulang klaim agar terkenal','Mengganti dengan informasi manfaat yang benar dan dapat dibuktikan','Menambahkan janji yang lebih besar'],correctIndex:2,explanation:'Promosi harus jujur, tidak berlebihan, dan didukung informasi yang benar.'}
]},
{ id:'bi_bab5',subject:'bahasa_indonesia',babNumber:5,title:'Cinta Indonesia',badge:'🇮🇩',accentColor:'#DC2626',subtitle:'Memahami teks informasi tentang Indonesia dan menyampaikan kebanggaan secara santun',
summary:'Rasa cinta Indonesia dapat tumbuh melalui pengetahuan tentang sejarah, tempat, budaya, dan kehidupan masyarakat. Pembaca perlu menemukan informasi penting, memahami kosakata, dan menyampaikan pengalaman secara runtut.',
sections:[
{heading:'1. Membaca teks informasi',body:'Teks informasi menyajikan fakta atau penjelasan mengenai suatu topik. Pembaca dapat menemukan informasi tersurat dengan mencermati kalimat, judul, subjudul, keterangan gambar, dan data.',points:['Gunakan kata tanya apa, siapa, kapan, di mana, mengapa, dan bagaimana.','Bedakan fakta yang dinyatakan teks dengan pendapat pribadi.','Buat ringkasan menggunakan gagasan utama.']},
{heading:'2. Mendeskripsikan tempat dan pengalaman',body:'Deskripsi tempat menjelaskan ciri yang dapat diamati, misalnya letak, bentuk, suasana, fungsi, dan keunikan. Pengalaman pribadi disampaikan dengan urutan yang jelas.',points:['Gunakan kata sifat yang tepat dan tidak berlebihan.','Susun peristiwa berdasarkan urutan waktu.','Pilih kalimat efektif agar informasi mudah dipahami.']},
{heading:'3. Menunjukkan cinta tanah air',body:'Mengenal kekayaan Indonesia menumbuhkan rasa bangga sekaligus tanggung jawab. Sikap cinta tanah air diwujudkan dengan menghargai perbedaan, menjaga lingkungan, dan merawat peninggalan budaya maupun sejarah.',points:['Hormati simbol dan identitas bangsa.','Jaga kebersihan tempat bersejarah.','Ceritakan keunikan daerah dengan bahasa yang santun.']}
],facts:['Teks informasi memuat fakta yang dapat diperiksa.','Deskripsi menjelaskan ciri objek secara jelas.','Cinta Indonesia tampak dalam tindakan merawat warisan bangsa.'],
questions:[
{prompt:'Untuk menemukan lokasi suatu tempat dalam teks, kata tanya yang paling sesuai adalah ...',options:['Mengapa','Di mana','Bagaimana perasaan','Berapa suka'],correctIndex:1,explanation:'Kata tanya “di mana” digunakan untuk menemukan lokasi.'},
{prompt:'Kalimat yang paling tepat untuk deskripsi tempat bersejarah adalah ...',options:['Tempat itu pokoknya bagus sekali','Bangunan itu berada di pusat kota dan memiliki bentuk atap bertingkat','Aku tidak tahu apa pun tentang tempat itu','Semua orang pasti menyukai tempat itu'],correctIndex:1,explanation:'Kalimat deskriptif menyampaikan ciri yang konkret dan dapat diamati.'},
{prompt:'Tindakan yang menunjukkan cinta terhadap peninggalan sejarah adalah ...',options:['Mencoret dinding bangunan','Membuang sampah di halaman','Mengikuti aturan kunjungan dan menjaga kebersihan','Mengambil bagian bangunan sebagai kenang-kenangan'],correctIndex:2,explanation:'Merawat kebersihan dan menaati aturan membantu melestarikan tempat bersejarah.'}
]},
{ id:'bi_bab6',subject:'bahasa_indonesia',babNumber:6,title:'Sayangi Bumi',badge:'🌏',accentColor:'#16A34A',subtitle:'Memahami bacaan lingkungan dan menyampaikan ajakan menjaga bumi',
summary:'Teks tentang bumi mengajak pembaca memahami masalah lingkungan, menemukan gagasan utama, dan melakukan tindakan nyata. Bahasa persuasif digunakan untuk mengajak orang lain dengan alasan yang masuk akal.',
sections:[
{heading:'1. Memahami bacaan lingkungan',body:'Saat membaca teks tentang lingkungan, kenali topik, gagasan utama, informasi pendukung, sebab-akibat, dan solusi yang ditawarkan penulis.',points:['Tandai kalimat utama dan rincian pendukung.','Hubungkan sebab dengan akibat yang dijelaskan.','Rangkum isi bacaan tanpa mengubah makna.']},
{heading:'2. Kosakata dan kalimat ajakan',body:'Kosakata lingkungan antara lain sampah, daur ulang, pencemaran, konservasi, dan sumber daya. Kalimat ajakan mendorong pembaca melakukan sesuatu, misalnya menggunakan kata mari atau ayo.',points:['Pilih kata sesuai konteks.','Sertakan alasan atau manfaat dalam ajakan.','Hindari kalimat yang menyalahkan tanpa memberi solusi.']},
{heading:'3. Menyusun pesan persuasif',body:'Pesan persuasif yang baik menyebutkan masalah, alasan pentingnya perubahan, dan tindakan yang dapat dilakukan. Pesan harus singkat, jelas, dan dapat dilaksanakan.',points:['Tentukan sasaran pembaca.','Pilih satu tindakan nyata, misalnya membawa botol minum sendiri.','Periksa kembali ejaan dan kejelasan kalimat.']}
],facts:['Gagasan utama adalah inti pembahasan.','Kalimat ajakan bertujuan mendorong tindakan.','Pesan lingkungan perlu disertai langkah nyata.'],
questions:[
{prompt:'Gagasan utama sebuah paragraf biasanya berisi ...',options:['Inti pembahasan paragraf','Contoh yang paling kecil','Nama penulis','Kalimat yang tidak berhubungan'],correctIndex:0,explanation:'Gagasan utama menyatakan inti yang dijelaskan oleh kalimat-kalimat pendukung.'},
{prompt:'Kalimat ajakan yang santun dan jelas adalah ...',options:['Kalian semua selalu salah!','Ayo kurangi sampah plastik dengan membawa tas belanja sendiri.','Jangan peduli pada sungai.','Buang saja sampah di mana pun.'],correctIndex:1,explanation:'Kalimat tersebut mengajak pembaca melakukan tindakan konkret dengan alasan yang jelas.'},
{prompt:'Jika bacaan menjelaskan sampah menyumbat saluran lalu menyebabkan banjir, hubungan kedua peristiwa itu adalah ...',options:['Perbandingan','Sebab dan akibat','Urutan abjad','Persamaan bunyi'],correctIndex:1,explanation:'Sampah yang menyumbat saluran merupakan sebab, sedangkan banjir dapat menjadi akibatnya.'}
]},
{ id:'ipas_ipa_bab3',subject:'ipas',babNumber:3,title:'Harmoni dalam Ekosistem',badge:'🌿',accentColor:'#16A34A',subtitle:'Komponen ekosistem, hubungan makan-dimakan, dan keseimbangan alam',
summary:'Ekosistem adalah hubungan timbal balik antara makhluk hidup dan lingkungan tak hidup. Setiap organisme memiliki peran sehingga perubahan pada satu bagian dapat memengaruhi bagian lainnya.',
sections:[
{heading:'1. Komponen ekosistem',body:'Komponen biotik adalah makhluk hidup seperti tumbuhan, hewan, manusia, jamur, dan bakteri. Komponen abiotik adalah unsur tak hidup seperti air, tanah, udara, cahaya matahari, dan suhu.',points:['Produsen membuat makanan sendiri, umumnya melalui fotosintesis.','Konsumen memperoleh energi dengan memakan organisme lain.','Pengurai menguraikan sisa makhluk hidup dan mengembalikan unsur hara.']},
{heading:'2. Rantai dan jaring-jaring makanan',body:'Rantai makanan menunjukkan perpindahan energi melalui proses makan dan dimakan. Beberapa rantai makanan yang saling berhubungan membentuk jaring-jaring makanan.',points:['Arah panah menunjukkan aliran energi dari organisme yang dimakan ke pemakan.','Organisme dapat memiliki lebih dari satu sumber makanan.','Matahari merupakan sumber energi utama bagi sebagian besar ekosistem.']},
{heading:'3. Menjaga keseimbangan ekosistem',body:'Keseimbangan ekosistem dapat terganggu oleh perburuan, pencemaran, kerusakan habitat, atau masuknya spesies asing. Menjaga habitat dan menggunakan sumber daya secara bijak membantu memulihkannya.',points:['Hilangnya satu populasi dapat memengaruhi populasi lain.','Keanekaragaman hayati mendukung kestabilan ekosistem.','Pelestarian dilakukan dengan menjaga habitat dan mengurangi pencemaran.']}
],facts:['Biotik = makhluk hidup; abiotik = benda tak hidup.','Produsen, konsumen, dan pengurai memiliki peran berbeda.','Jaring-jaring makanan terdiri atas beberapa rantai makanan yang saling terkait.'],
questions:[
{prompt:'Yang termasuk komponen abiotik adalah ...',options:['Rumput','Belalang','Cahaya matahari','Jamur'],correctIndex:2,explanation:'Cahaya matahari merupakan faktor tak hidup dalam ekosistem.'},
{prompt:'Dalam rantai padi → tikus → ular → elang, konsumen tingkat pertama adalah ...',options:['Padi','Tikus','Ular','Elang'],correctIndex:1,explanation:'Tikus memakan produsen (padi), sehingga menjadi konsumen tingkat pertama.'},
{prompt:'Jika ular di sawah berkurang drastis, dampak yang mungkin terjadi adalah ...',options:['Populasi tikus dapat meningkat','Padi berubah menjadi hewan','Cahaya matahari hilang','Semua pengurai punah seketika'],correctIndex:0,explanation:'Berkurangnya pemangsa dapat membuat populasi mangsa seperti tikus meningkat.'}
]},
{ id:'ipas_ipa_bab6',subject:'ipas',babNumber:6,title:'Perubahan pada Diriku',badge:'🌱',accentColor:'#0D9488',subtitle:'Pertumbuhan, pubertas, dan cara menjaga kesehatan diri',
summary:'Manusia mengalami pertumbuhan dan perkembangan sepanjang hidup. Masa pubertas merupakan tahap perubahan menuju dewasa yang terjadi secara bertahap dan waktunya dapat berbeda pada setiap orang.',
sections:[
{heading:'1. Pertumbuhan dan perkembangan',body:'Pertumbuhan dapat diukur, misalnya bertambah tinggi dan berat badan. Perkembangan berkaitan dengan kematangan kemampuan tubuh, pikiran, emosi, dan hubungan sosial.',points:['Perubahan terjadi secara bertahap.','Setiap orang memiliki laju pertumbuhan yang berbeda.','Gizi seimbang, tidur cukup, dan aktivitas fisik mendukung pertumbuhan.']},
{heading:'2. Mengenal masa pubertas',body:'Pubertas adalah masa ketika tubuh mulai matang secara reproduksi. Perubahan dapat meliputi tinggi badan, bentuk tubuh, kulit, rambut, suara, serta perubahan emosi.',points:['Perubahan fisik merupakan bagian wajar dari pertumbuhan.','Waktu mulai pubertas berbeda pada tiap individu.','Jaga kebersihan tubuh dan gunakan informasi kesehatan yang tepercaya.']},
{heading:'3. Menjaga diri dan menghargai orang lain',body:'Menghadapi perubahan perlu sikap positif, menjaga privasi, dan bertanya kepada orang dewasa tepercaya atau tenaga kesehatan jika ada kekhawatiran.',points:['Mandi teratur dan mengganti pakaian bersih.','Menghargai tubuh sendiri dan tidak mengejek perubahan teman.','Menjaga batas pribadi dan meminta bantuan bila merasa tidak aman.']}
],facts:['Pertumbuhan dapat diukur; perkembangan mencakup kematangan fungsi.','Pubertas terjadi pada waktu berbeda bagi setiap orang.','Kebersihan, gizi, tidur, dan dukungan orang tepercaya penting.'],
questions:[
{prompt:'Contoh pertumbuhan yang dapat diukur adalah ...',options:['Bertambah tinggi badan','Menjadi lebih sabar','Memahami perasaan teman','Mampu bekerja sama'],correctIndex:0,explanation:'Tinggi badan dapat diukur dan menjadi salah satu tanda pertumbuhan fisik.'},
{prompt:'Pernyataan yang benar tentang pubertas adalah ...',options:['Semua orang mengalaminya pada usia yang sama','Pubertas merupakan perubahan bertahap menuju kematangan','Pubertas adalah penyakit','Perubahan tubuh selalu sama pada setiap orang'],correctIndex:1,explanation:'Pubertas merupakan proses alami dan waktunya berbeda-beda.'},
{prompt:'Seorang teman mengalami perubahan suara. Sikap terbaik adalah ...',options:['Menertawakannya','Menyebarkan cerita pribadi','Menghargai dan tidak mengejeknya','Memaksanya menjelaskan'],correctIndex:2,explanation:'Setiap orang mengalami perubahan dengan waktu berbeda; kita harus saling menghargai.'}
]},
{ id:'ipas_ips_bab4',subject:'ipas',babNumber:4,title:'Air Sumber Kehidupan',badge:'💧',accentColor:'#0284C7',subtitle:'Siklus air, manfaat, ketersediaan, dan pelestarian sumber air',
summary:'Air terus bergerak melalui siklus alam dan menjadi kebutuhan seluruh makhluk hidup. Ketersediaan air bersih dipengaruhi kondisi lingkungan, penggunaan manusia, dan upaya menjaga sumber air.',
sections:[
{heading:'1. Siklus air',body:'Panas matahari menyebabkan penguapan air dari laut, danau, sungai, serta tumbuhan. Uap air mendingin dan mengalami kondensasi membentuk awan. Air kemudian turun sebagai hujan dan mengalir atau meresap ke tanah.',points:['Evaporasi adalah penguapan air.','Kondensasi adalah perubahan uap air menjadi titik air.','Presipitasi adalah jatuhnya air dari awan, misalnya hujan.']},
{heading:'2. Air bagi kehidupan',body:'Air digunakan untuk minum, memasak, kebersihan, pertanian, industri, dan habitat organisme. Air yang tampak jernih belum tentu aman diminum karena dapat mengandung kuman atau zat terlarut.',points:['Gunakan air sesuai kebutuhan.','Lindungi sungai, danau, mata air, dan daerah resapan.','Pengolahan air perlu disesuaikan dengan sumber dan kualitasnya.']},
{heading:'3. Menjaga ketersediaan air',body:'Pencemaran dan penggunaan berlebihan dapat mengurangi ketersediaan air bersih. Hemat air, menanam pohon, menjaga daerah resapan, dan tidak membuang limbah ke sungai merupakan tindakan penting.',points:['Tutup keran saat tidak digunakan.','Gunakan kembali air yang masih layak untuk keperluan nonminum.','Laporkan pencemaran kepada orang dewasa atau petugas terkait.']}
],facts:['Siklus air digerakkan terutama oleh energi matahari dan gravitasi.','Air bersih penting bagi manusia dan ekosistem.','Daerah resapan membantu mengisi cadangan air tanah.'],
questions:[
{prompt:'Perubahan uap air menjadi titik-titik air yang membentuk awan disebut ...',options:['Evaporasi','Kondensasi','Infiltrasi','Transpirasi'],correctIndex:1,explanation:'Kondensasi adalah proses pendinginan uap air menjadi titik air.'},
{prompt:'Tindakan yang paling membantu menjaga daerah resapan air adalah ...',options:['Menutup tanah dengan beton seluruhnya','Menebang pohon di lereng','Menanam pohon dan menjaga ruang terbuka','Membuang sampah ke selokan'],correctIndex:2,explanation:'Vegetasi dan tanah terbuka membantu air meresap ke dalam tanah.'},
{prompt:'Air sungai terlihat jernih tetapi berada dekat pembuangan limbah. Kesimpulan yang tepat adalah ...',options:['Pasti aman diminum','Tetap perlu diuji atau diolah sebelum digunakan','Tidak mungkin mengandung kuman','Boleh diminum tanpa pemeriksaan'],correctIndex:1,explanation:'Kejernihan tidak menjamin air bebas mikroorganisme atau zat pencemar.'}
]},
{ id:'ipas_ips_bab5',subject:'ipas',babNumber:5,title:'Daerahku yang Bersejarah',badge:'🏛️',accentColor:'#A16207',subtitle:'Mengenal sumber sejarah, perubahan daerah, dan pelestarian warisan',
summary:'Sejarah daerah membantu kita memahami asal-usul, perubahan kehidupan, dan identitas masyarakat. Informasi sejarah diperoleh dengan membandingkan sumber dan memeriksa keandalannya.',
sections:[
{heading:'1. Sumber informasi sejarah',body:'Sumber sejarah dapat berupa benda peninggalan, bangunan, dokumen, foto, peta, cerita lisan, dan catatan. Setiap sumber memberi petunjuk, tetapi perlu diperiksa asal dan konteksnya.',points:['Sumber primer berasal dari masa atau pelaku peristiwa.','Sumber sekunder menjelaskan peristiwa berdasarkan sumber lain.','Bandingkan beberapa sumber agar informasi lebih kuat.']},
{heading:'2. Perubahan daerah dari masa ke masa',body:'Daerah dapat berubah karena pertumbuhan penduduk, perdagangan, teknologi, transportasi, bencana, dan kebijakan. Perubahan dapat membawa manfaat sekaligus tantangan.',points:['Bandingkan foto atau peta lama dengan keadaan sekarang.','Catat perubahan bangunan, pekerjaan, jalan, dan lingkungan.','Dengarkan cerita warga dengan tetap memeriksa bukti.']},
{heading:'3. Melestarikan warisan sejarah',body:'Warisan sejarah memiliki nilai pendidikan dan identitas. Pelestarian dilakukan dengan menjaga bangunan, merawat benda, mendokumentasikan cerita, dan berkunjung sesuai aturan.',points:['Jangan merusak atau mengambil benda peninggalan.','Hormati aturan di museum dan situs sejarah.','Bagikan informasi sejarah yang telah diperiksa kebenarannya.']}
],facts:['Sumber sejarah dapat berupa benda, tulisan, gambar, dan cerita lisan.','Membandingkan sumber membantu memeriksa informasi.','Pelestarian menjaga identitas dan pengetahuan generasi berikutnya.'],
questions:[
{prompt:'Contoh sumber sejarah berupa benda adalah ...',options:['Cerita yang belum diperiksa','Prasasti peninggalan masa lalu','Pendapat tanpa bukti','Iklan masa kini'],correctIndex:1,explanation:'Prasasti merupakan peninggalan benda bertulis yang dapat menjadi sumber sejarah.'},
{prompt:'Mengapa peneliti membandingkan beberapa sumber sejarah?',options:['Agar dapat memilih cerita paling menarik saja','Untuk memeriksa kesesuaian dan keandalan informasi','Agar tidak perlu membaca dokumen','Supaya semua sumber dianggap sama benar'],correctIndex:1,explanation:'Perbandingan sumber membantu menguji informasi dan mengurangi kekeliruan.'},
{prompt:'Saat mengunjungi situs bersejarah, tindakan yang tepat adalah ...',options:['Mencoret batu peninggalan','Membawa pulang artefak','Mengikuti aturan dan tidak merusak benda','Memanjat bangunan rapuh'],correctIndex:2,explanation:'Situs sejarah harus dijaga agar tetap dapat dipelajari oleh generasi berikutnya.'}
]},
{ id:'en_bab4',subject:'bahasa_inggris',babNumber:4,title:'A Market Day',badge:'🛍️',accentColor:'#D97706',subtitle:'Talking about things for sale, prices, and simple market conversations',
summary:'A market is a place where people buy and sell things. We can name products, ask about prices, describe quantities, and use polite expressions when speaking to sellers.',
sections:[
{heading:'1. Market vocabulary',body:'Learn the names of common goods and places in a market. Countable nouns can be counted one by one, while some uncountable nouns are measured by amount or container.',points:['Examples: vegetables, fruit, rice, eggs, fish, and bread.','Use “How much is ...?” to ask the price of one item or an amount.','Use “How many ...?” for countable plural nouns.']},
{heading:'2. Buying and selling expressions',body:'A short conversation often includes a greeting, a question about an item, the price, and a polite response. “Here you are” and “Thank you” make the interaction friendly.',points:['“How much are the apples?”','“They are ten thousand rupiahs a kilogram.”','“I would like two kilos, please.”']},
{heading:'3. Describing goods',body:'Use adjectives such as fresh, sweet, ripe, cheap, and expensive to describe products. Put common adjectives before the noun, for example “fresh vegetables”.',points:['Use a clear number and unit when stating quantity.','Listen carefully to the seller’s answer.','Be polite even when you decide not to buy.']}
],facts:['How much asks about price or uncountable amount.','How many asks about countable quantities.','Adjectives can describe quality, size, and condition.'],
questions:[
{prompt:'Which question asks about the price of apples?',options:['How old are the apples?','How much are the apples?','Where do apples sleep?','How many is the price?'],correctIndex:1,explanation:'“How much are the apples?” is a natural way to ask their price.'},
{prompt:'Choose the correct phrase for two kilograms of rice.',options:['Two kilo rice','Two kilograms of rice','Two rice kilogramses','Two kilogram rice are'],correctIndex:1,explanation:'Use the plural unit “kilograms” after the number two.'},
{prompt:'A seller says, “Here you are.” What is a polite reply?',options:['Thank you.','Go away.','Never mind you.','I am a chair.'],correctIndex:0,explanation:'“Thank you” is a polite response when receiving an item.'}
]},
{ id:'en_bab5',subject:'bahasa_inggris',babNumber:5,title:'At the Library',badge:'📚',accentColor:'#2563EB',subtitle:'Library places, rules, and borrowing or returning books',
summary:'A library is a place to read, study, and borrow books. Visitors should understand signs, follow library rules, and use polite expressions when asking for help.',
sections:[
{heading:'1. Places and objects',body:'A library may have bookshelves, reading tables, a librarian desk, a computer area, and a return box. Books are arranged so readers can find them easily.',points:['A librarian helps visitors find books.','A bookshelf is used to keep books.','A library card may be needed to borrow books.']},
{heading:'2. Library rules and signs',body:'Signs give short instructions. “Be quiet” asks people to speak softly. “No food or drinks” means visitors should not eat or drink in that area.',points:['Keep books clean and return them on time.','Do not write or draw on library books.','Respect other people who are reading.']},
{heading:'3. Borrowing and returning',body:'Use polite questions to ask whether a book is available and how long it can be borrowed. Return the book by its due date.',points:['“May I borrow this book?”','“Where can I return the book?”','“When is the due date?”']}
],facts:['A librarian helps readers use library services.','Signs communicate rules and instructions.','Borrowed books should be returned on time and in good condition.'],
questions:[
{prompt:'Who helps visitors find books in a library?',options:['A farmer','A librarian','A pilot','A mechanic'],correctIndex:1,explanation:'A librarian helps visitors find books and use library services.'},
{prompt:'What does “Be quiet” mean?',options:['Run quickly','Speak softly','Eat your lunch','Leave all books'],correctIndex:1,explanation:'“Be quiet” asks visitors to keep their voices low.'},
{prompt:'Which sentence politely asks to borrow a book?',options:['Give me book now!','May I borrow this book?','I am book borrow.','Where you book?'],correctIndex:1,explanation:'“May I ...?” is a polite way to make a request.'}
]},
{ id:'en_bab6',subject:'bahasa_inggris',babNumber:6,title:'Reading a Lot of Stories',badge:'📖',accentColor:'#7C3AED',subtitle:'Understanding story characters, events, and preferences',
summary:'Stories help readers imagine events and learn from characters. Readers identify the setting, characters, problem, important events, and ending to understand the whole story.',
sections:[
{heading:'1. Parts of a story',body:'A story usually has characters, a setting, a sequence of events, a problem, and a resolution. The setting tells where and when the story happens.',points:['Character: a person or animal in the story.','Setting: the time and place.','Problem and resolution: the challenge and how it is solved.']},
{heading:'2. Reading for meaning',body:'Readers use details in the text to understand what characters do and why. A prediction should be based on clues, not only guesses.',points:['Find key events in order.','Use dialogue and actions to understand characters.','Retell the story using your own words.']},
{heading:'3. Sharing reading preferences',body:'You can express an opinion about a story and give a reason. “I like this story because ...” is more informative than saying only “It is good”.',points:['Name the character or event you like.','Give a reason from the story.','Listen respectfully to different opinions.']}
],facts:['Setting tells where and when a story happens.','A resolution explains how the problem is solved.','A good opinion includes a reason.'],
questions:[
{prompt:'Which story element tells where and when events happen?',options:['Setting','Title page','Price','Author’s address'],correctIndex:0,explanation:'The setting tells the time and place of a story.'},
{prompt:'A character cannot find the way home. This is an example of ...',options:['A setting','A problem','A book cover','An author'],correctIndex:1,explanation:'A problem is a challenge faced by a character.'},
{prompt:'Which sentence gives an opinion with a reason?',options:['I like it.','The book is blue.','I like the story because the character helps her friends.','There are ten pages.'],correctIndex:2,explanation:'The sentence states a preference and supports it with a reason.'}
]},
{ id:'pai_bab6',subject:'pai',babNumber:6,title:'Hidup Damai dalam Kebersamaan',badge:'☪️',accentColor:'#0F766E',subtitle:'Memahami pesan Surah Ali ‘Imran/3:64 dan Al-Baqarah/2:256',
summary:'Islam mengajarkan dialog yang baik, ajakan kepada nilai tauhid, dan sikap tidak memaksakan keyakinan. Perbedaan perlu dihadapi dengan ilmu, adab, dan penghormatan.',
sections:[
{heading:'1. Membaca dan memahami ayat',body:'Pelajari Surah Ali ‘Imran ayat 64 dan Surah Al-Baqarah ayat 256 dengan bimbingan guru. Perhatikan makhraj, panjang-pendek bacaan, serta ketepatan tulisan dan harakat.',points:['Dengarkan contoh bacaan yang benar.','Latih membaca perlahan dan memperhatikan tajwid yang dipelajari.','Tuliskan ayat dengan teliti sesuai contoh buku.']},
{heading:'2. Pesan pokok ayat',body:'Surah Ali ‘Imran ayat 64 mengajak ahli kitab kepada kalimat yang sama, yaitu menyembah Allah dan tidak mempersekutukan-Nya. Surah Al-Baqarah ayat 256 menegaskan tidak ada paksaan dalam beragama.',points:['Sampaikan ajakan dengan hikmah dan cara yang baik.','Keyakinan tidak boleh dipaksakan kepada orang lain.','Hormati hak orang lain untuk menjalankan keyakinannya.']},
{heading:'3. Membangun hidup damai',body:'Hidup damai tumbuh melalui sikap saling menghormati, bekerja sama dalam kebaikan, dan menyelesaikan perbedaan tanpa kekerasan.',points:['Bertutur kata santun.','Bekerja sama dalam kegiatan sosial yang baik.','Tetap teguh pada keyakinan sambil menghormati orang lain.']}
],facts:['Ali ‘Imran/3:64 mengajak kepada tauhid.','Al-Baqarah/2:256 menyatakan tidak ada paksaan dalam agama.','Dialog dan kerja sama harus dilakukan dengan adab.'],
questions:[
{prompt:'Pesan utama Surah Al-Baqarah ayat 256 adalah ...',options:['Memaksakan keyakinan','Tidak ada paksaan dalam agama','Melarang semua bentuk dialog','Mengutamakan pertengkaran'],correctIndex:1,explanation:'Ayat tersebut menegaskan tidak ada paksaan dalam beragama.'},
{prompt:'Surah Ali ‘Imran ayat 64 mengajak kepada ...',options:['Menyembah Allah dan tidak mempersekutukan-Nya','Menyembah banyak tuhan','Menghina keyakinan lain','Menghindari semua percakapan'],correctIndex:0,explanation:'Ayat 64 mengajak kepada kalimat yang sama, yaitu beribadah hanya kepada Allah.'},
{prompt:'Contoh hidup damai dalam keberagaman adalah ...',options:['Memaksa teman mengikuti ibadah kita','Mengejek perbedaan','Bekerja sama dalam kegiatan sosial dan saling menghormati','Menolak berteman dengan siapa pun'],correctIndex:2,explanation:'Kerja sama dalam kebaikan dan saling menghormati menciptakan kedamaian.'}
]},
{ id:'pai_bab7',subject:'pai',babNumber:7,title:'Ketika Kehidupan Telah Berhenti',badge:'🌙',accentColor:'#475569',subtitle:'Makna Hari Akhir, peristiwa, dan hikmah keimanan',
summary:'Beriman kepada Hari Akhir berarti meyakini bahwa kehidupan dunia akan berakhir dan manusia dibangkitkan untuk mempertanggungjawabkan amalnya. Keyakinan ini mendorong perilaku bertanggung jawab.',
sections:[
{heading:'1. Makna Hari Akhir',body:'Hari Akhir adalah berakhirnya kehidupan dunia dan dimulainya kehidupan akhirat. Waktu terjadinya hanya diketahui Allah, sehingga manusia diperintahkan mempersiapkan diri dengan amal saleh.',points:['Kehidupan dunia bersifat sementara.','Setiap manusia bertanggung jawab atas perbuatannya.','Tidak seorang pun mengetahui waktu pasti kiamat.']},
{heading:'2. Peristiwa Hari Akhir',body:'Ajaran Islam menjelaskan peristiwa seperti kehancuran alam, kebangkitan manusia, pengumpulan, perhitungan amal, dan balasan. Rincian gaib dipelajari berdasarkan sumber ajaran yang benar.',points:['Yaumul Ba‘ats: hari kebangkitan.','Yaumul Mahsyar: manusia dikumpulkan.','Hisab: perhitungan amal.']},
{heading:'3. Hikmah beriman',body:'Iman kepada Hari Akhir mengingatkan manusia untuk jujur, berbuat baik, menjauhi kezaliman, dan menggunakan waktu untuk hal bermanfaat.',points:['Berani bertanggung jawab atas kesalahan.','Tidak meremehkan kebaikan sekecil apa pun.','Menjaga hubungan baik dengan Allah dan sesama.']}
],facts:['Hari Akhir adalah akhir kehidupan dunia dan awal kehidupan akhirat.','Waktu kiamat hanya Allah yang mengetahui.','Iman kepada Hari Akhir mendorong amal saleh dan tanggung jawab.'],
questions:[
{prompt:'Siapa yang mengetahui waktu pasti terjadinya kiamat?',options:['Semua manusia','Hanya Allah','Para pedagang','Setiap anak'],correctIndex:1,explanation:'Waktu pasti kiamat termasuk perkara gaib yang hanya diketahui Allah.'},
{prompt:'Yaumul Ba‘ats berarti ...',options:['Hari kebangkitan','Hari perdagangan','Hari kelahiran','Hari panen'],correctIndex:0,explanation:'Yaumul Ba‘ats adalah hari manusia dibangkitkan.'},
{prompt:'Sikap yang mencerminkan iman kepada Hari Akhir adalah ...',options:['Berbuat curang saat tidak diawasi','Menghindari tanggung jawab','Jujur meskipun tidak ada yang melihat','Meremehkan hak orang lain'],correctIndex:2,explanation:'Keyakinan bahwa amal dipertanggungjawabkan mendorong kejujuran.'}
]},
{ id:'pai_bab8',subject:'pai',babNumber:8,title:'Senangnya Berteman',badge:'🤝',accentColor:'#0D9488',subtitle:'Persaudaraan, pertemanan lintas perbedaan, dan sikap saling menghargai',
summary:'Persaudaraan dalam Islam dibangun dengan kasih sayang, kepedulian, dan akhlak yang baik. Kita dapat berteman serta bekerja sama dengan siapa pun dalam kebaikan tanpa menghilangkan keyakinan masing-masing.',
sections:[
{heading:'1. Persaudaraan dalam Islam',body:'Ukhuwah mengajarkan umat untuk saling menyayangi, membantu, menjaga kehormatan, dan tidak menyakiti. Persaudaraan diwujudkan dalam tindakan nyata.',points:['Menolong teman yang kesulitan.','Tidak menyebarkan aib atau ejekan.','Memaafkan dan menyelesaikan perselisihan dengan baik.']},
{heading:'2. Berteman tanpa membedakan agama',body:'Perbedaan agama, suku, dan kebiasaan bukan alasan untuk berbuat tidak adil. Kita dapat berteman, belajar, dan bekerja sama dalam urusan sosial yang baik dengan tetap menghormati ibadah masing-masing.',points:['Tidak memaksa teman mengikuti keyakinan kita.','Menghormati waktu dan tempat ibadah.','Bekerja sama dalam tugas dan kegiatan kemanusiaan.']},
{heading:'3. Hikmah persahabatan',body:'Persahabatan yang sehat melatih empati, kejujuran, kerja sama, dan kemampuan menghargai perbedaan.',points:['Pilih teman yang saling mengajak pada kebaikan.','Berani menolak ajakan yang merugikan dengan santun.','Jadilah teman yang dapat dipercaya.']}
],facts:['Ukhuwah mengajarkan kasih sayang dan saling menolong.','Adil dan menghormati orang lain berlaku dalam keberagaman.','Persahabatan yang baik membawa manfaat dan akhlak terpuji.'],
questions:[
{prompt:'Contoh perilaku ukhuwah adalah ...',options:['Membiarkan teman kesusahan','Menolong teman yang membutuhkan','Menyebarkan rahasia teman','Mengejek kekurangan teman'],correctIndex:1,explanation:'Saling menolong merupakan wujud persaudaraan dan kasih sayang.'},
{prompt:'Saat teman berbeda agama merayakan hari besarnya, sikap yang tepat adalah ...',options:['Menghina perayaannya','Memaksa mengikuti keyakinan kita','Menghormati dan tetap bersikap baik','Memutus semua pertemanan'],correctIndex:2,explanation:'Menghormati perbedaan tidak berarti harus mengubah keyakinan sendiri.'},
{prompt:'Teman mengajak melakukan tindakan yang merugikan orang lain. Sebaiknya kita ...',options:['Ikut agar diterima','Menolak dengan santun dan mengajak pada hal baik','Merekam lalu menyebarkan','Memaksa teman bertengkar'],correctIndex:1,explanation:'Teman yang baik saling mengingatkan dan mengajak pada kebaikan.'}
]},
{ id:'pai_bab9',subject:'pai',babNumber:9,title:'Ibadah Haji dan Kurban',badge:'🕋',accentColor:'#92400E',subtitle:'Mengenal ketentuan, rangkaian ibadah haji, dan ibadah kurban',
summary:'Haji adalah ibadah ke Baitullah pada waktu dan tata cara tertentu bagi muslim yang mampu. Kurban merupakan ibadah menyembelih hewan tertentu pada waktu yang ditentukan sebagai bentuk ketaatan dan kepedulian.',
sections:[
{heading:'1. Ibadah haji',body:'Haji dilakukan di Makkah pada bulan-bulan haji. Rukun haji harus dilaksanakan agar ibadah hajinya sah menurut ketentuan yang dipelajari.',points:['Ihram disertai niat memulai haji.','Wukuf di Arafah merupakan rukun haji.','Tawaf, sa‘i, tahalul, dan tertib termasuk rangkaian rukun yang dipelajari.']},
{heading:'2. Ibadah kurban',body:'Kurban dilaksanakan pada Iduladha dan hari-hari tasyrik dengan hewan ternak yang memenuhi syarat. Daging kurban dibagikan sehingga manfaatnya dirasakan masyarakat.',points:['Kurban menjadi wujud syukur dan ketaatan.','Hewan harus memenuhi ketentuan umur dan kesehatan.','Pembagian daging dilakukan dengan memperhatikan orang yang membutuhkan.']},
{heading:'3. Hikmah haji dan kurban',body:'Haji melatih kesabaran, disiplin, persatuan, dan kesetaraan. Kurban mengajarkan keikhlasan, kepedulian, dan kesediaan berbagi.',points:['Jaga ketertiban dan kesehatan selama berhaji.','Rawat hewan dengan baik sebelum kurban.','Utamakan keikhlasan dan kepedulian kepada sesama.']}
],facts:['Wukuf di Arafah merupakan rukun haji.','Kurban dilakukan pada Iduladha dan hari tasyrik.','Haji dan kurban mengajarkan ketaatan serta kepedulian.'],
questions:[
{prompt:'Rukun haji yang dilaksanakan di Padang Arafah adalah ...',options:['Wukuf','Membeli oleh-oleh','Berkunjung ke pasar','Tidur di hotel'],correctIndex:0,explanation:'Wukuf di Arafah merupakan salah satu rukun haji.'},
{prompt:'Ibadah kurban dilaksanakan pada ...',options:['Setiap hari tanpa waktu tertentu','Iduladha dan hari tasyrik','Hari pertama Ramadan','Hari Jumat saja'],correctIndex:1,explanation:'Waktu penyembelihan kurban adalah setelah salat Iduladha sampai akhir hari tasyrik.'},
{prompt:'Hikmah berbagi daging kurban adalah ...',options:['Membuat orang lain iri','Menumbuhkan kepedulian dan kebersamaan','Menyimpan semua untuk diri sendiri','Membanggakan kekayaan'],correctIndex:1,explanation:'Pembagian daging kurban membantu sesama dan menumbuhkan solidaritas.'}
]},
{ id:'pai_bab10',subject:'pai',babNumber:10,title:'Keteladanan Khulafaurasyidin',badge:'⭐',accentColor:'#B45309',subtitle:'Meneladani kepemimpinan dan akhlak empat khalifah',
summary:'Khulafaurasyidin adalah empat khalifah pertama setelah Nabi Muhammad saw. Kisah mereka mengajarkan keimanan, kejujuran, keadilan, musyawarah, ilmu, dan kepedulian.',
sections:[
{heading:'1. Abu Bakar Ash-Shiddiq r.a.',body:'Abu Bakar dikenal sebagai sahabat yang membenarkan Rasulullah, setia, lembut, dan teguh. Sebagai khalifah, beliau menjaga persatuan umat dan melanjutkan tanggung jawab kepemimpinan.',points:['Meneladani kejujuran dan kesetiaan.','Berani mempertahankan kebenaran.','Peduli kepada orang yang membutuhkan.']},
{heading:'2. Umar bin Khattab r.a.',body:'Umar dikenal tegas dan adil. Kepemimpinannya memberi teladan dalam menegakkan keadilan, memperhatikan rakyat, dan mengelola urusan umat dengan tanggung jawab.',points:['Bersikap adil tanpa pilih kasih.','Berani memperbaiki kesalahan.','Mendahulukan kepentingan bersama.']},
{heading:'3. Usman bin Affan dan Ali bin Abi Thalib r.a.',body:'Usman dikenal dermawan dan berjasa dalam penyusunan mushaf Al-Qur’an. Ali dikenal berilmu, berani, dan bijaksana. Keduanya memberi teladan sesuai keutamaan masing-masing.',points:['Usman: dermawan dan mendukung pemeliharaan Al-Qur’an.','Ali: mencintai ilmu dan mengambil keputusan dengan bijaksana.','Terapkan teladan para khalifah dalam kehidupan sehari-hari.']}
],facts:['Abu Bakar: jujur, setia, dan teguh.','Umar: adil dan tegas.','Usman: dermawan; Ali: berilmu dan bijaksana.'],
questions:[
{prompt:'Khalifah yang dikenal sangat adil dan tegas adalah ...',options:['Abu Bakar','Umar bin Khattab','Usman bin Affan','Ali bin Abi Thalib'],correctIndex:1,explanation:'Umar bin Khattab dikenal dengan ketegasan dan keadilannya.'},
{prompt:'Usman bin Affan dikenal sebagai pribadi yang ...',options:['Dermawan','Suka berbohong','Tidak peduli umat','Menolak ilmu'],correctIndex:0,explanation:'Usman dikenal dermawan dan berjasa dalam pemeliharaan mushaf Al-Qur’an.'},
{prompt:'Jika menjadi ketua kelas, teladan Ali bin Abi Thalib yang dapat diterapkan adalah ...',options:['Mengambil keputusan tanpa mendengar','Mencintai ilmu dan bersikap bijaksana','Membeda-bedakan teman','Menghindari tanggung jawab'],correctIndex:1,explanation:'Ali dikenal berilmu dan bijaksana; pemimpin perlu belajar dan mempertimbangkan keputusan.'}
]},
{ id:'pp_bab3',subject:'pancasila',babNumber:3,title:'Keragaman Budaya Indonesiaku',badge:'🎭',accentColor:'#E11D48',subtitle:'Mengenal, menghargai, dan melestarikan budaya Nusantara',
summary:'Indonesia memiliki keragaman suku, bahasa, adat, rumah, pakaian, tarian, lagu, dan alat musik daerah. Keragaman adalah kekayaan bangsa yang perlu dihargai dalam semangat Bhinneka Tunggal Ika.',
sections:[
{heading:'1. Bentuk keragaman budaya',body:'Setiap daerah memiliki budaya yang berkembang dari sejarah dan lingkungan masyarakatnya. Contohnya rumah adat, bahasa daerah, makanan, pakaian, kesenian, dan upacara adat.',points:['Cari informasi budaya dari sumber yang tepercaya.','Setiap budaya memiliki nilai dan makna bagi masyarakat pendukungnya.','Tidak semua orang dalam satu daerah memiliki kebiasaan yang sama.']},
{heading:'2. Sikap menghargai perbedaan',body:'Menghargai budaya berarti tidak merendahkan atau menganggap budaya sendiri paling unggul. Kita dapat mempelajari budaya lain dengan rasa ingin tahu dan sikap terbuka.',points:['Gunakan bahasa yang santun saat membahas budaya.','Berikan kesempatan orang lain menjelaskan tradisinya.','Hindari stereotip dan ejekan.']},
{heading:'3. Melestarikan budaya',body:'Budaya dapat dilestarikan melalui pembelajaran, penggunaan bahasa daerah secara tepat, mengikuti kegiatan seni, mendokumentasikan tradisi, dan menghormati aturan adat.',points:['Ikut kegiatan budaya di sekolah atau daerah.','Rawat benda budaya dan tempat bersejarah.','Kenalkan budaya kepada generasi muda tanpa mengubah makna aslinya.']}
],facts:['Bhinneka Tunggal Ika berarti berbeda-beda tetapi tetap satu.','Keragaman budaya adalah kekayaan bangsa.','Pelestarian perlu dilakukan dengan menghormati masyarakat pemilik budaya.'],
questions:[
{prompt:'Semboyan yang mengajarkan persatuan dalam keberagaman adalah ...',options:['Tut Wuri Handayani','Bhinneka Tunggal Ika','Ing Ngarsa Sung Tuladha','Sekali Merdeka'],correctIndex:1,explanation:'Bhinneka Tunggal Ika bermakna berbeda-beda tetapi tetap satu.'},
{prompt:'Saat teman memperkenalkan tarian daerahnya, sikap yang tepat adalah ...',options:['Menertawakan gerakannya','Mendengarkan dan menghargai penjelasannya','Menyebut budaya sendiri paling baik','Melarang teman bercerita'],correctIndex:1,explanation:'Menghargai budaya lain dilakukan dengan mendengarkan dan tidak merendahkan.'},
{prompt:'Cara melestarikan budaya yang tepat adalah ...',options:['Mengubah cerita tradisi tanpa keterangan','Mempelajari dan mengikuti kegiatan budaya dengan hormat','Merusak alat musik tradisional','Mengejek bahasa daerah'],correctIndex:1,explanation:'Mempelajari dan mengikuti kegiatan budaya secara hormat membantu pelestarian.'}
]},
{ id:'pp_bab4',subject:'pancasila',babNumber:4,title:'Aku dan Lingkungan Sekitarku',badge:'🏡',accentColor:'#0E7490',subtitle:'Mengenali karakteristik daerah dan berpartisipasi menjaga lingkungan',
summary:'Lingkungan tempat tinggal memiliki karakteristik alam dan sosial yang beragam. Setiap warga dapat berpartisipasi menjaga lingkungan, memanfaatkan potensi daerah, dan menyelesaikan masalah bersama.',
sections:[
{heading:'1. Karakteristik wilayah',body:'Wilayah dapat berupa pantai, dataran rendah, pegunungan, pedesaan, dan perkotaan. Kondisi alam memengaruhi mata pencaharian, transportasi, bentuk permukiman, dan kegiatan masyarakat.',points:['Pantai berkaitan dengan kegiatan kelautan dan perikanan.','Dataran tinggi dapat cocok untuk perkebunan tertentu.','Kota memiliki kegiatan jasa, perdagangan, dan fasilitas yang lebih padat.']},
{heading:'2. Potensi dan masalah lingkungan',body:'Setiap wilayah memiliki potensi sekaligus tantangan. Masyarakat perlu mengenali sumber daya, risiko bencana, masalah sampah, dan kebutuhan fasilitas umum.',points:['Amati kondisi lingkungan sekitar.','Catat masalah dan penyebabnya.','Pilih solusi yang aman dan sesuai kemampuan warga.']},
{heading:'3. Tanggung jawab warga',body:'Lingkungan yang baik membutuhkan partisipasi. Kerja bakti, memilah sampah, menjaga fasilitas umum, dan bermusyawarah merupakan contoh tindakan warga.',points:['Laksanakan kewajiban menjaga kebersihan.','Gunakan fasilitas umum dengan bertanggung jawab.','Sampaikan usulan dan dengarkan pendapat warga lain.']}
],facts:['Karakter wilayah memengaruhi kegiatan masyarakat.','Potensi daerah perlu dikelola secara bijak.','Partisipasi dan musyawarah membantu menyelesaikan masalah lingkungan.'],
questions:[
{prompt:'Kegiatan yang banyak berkaitan dengan wilayah pantai adalah ...',options:['Nelayan dan budidaya rumput laut','Menambang salju','Berkebun teh di lereng tinggi','Mengelola kebun apel pegunungan saja'],correctIndex:0,explanation:'Wilayah pantai memiliki sumber daya laut sehingga perikanan menjadi salah satu kegiatan penting.'},
{prompt:'Warga menemukan saluran air tersumbat sampah. Langkah awal yang tepat adalah ...',options:['Menyalahkan satu orang tanpa bukti','Bermusyawarah dan melakukan pembersihan dengan aman','Membiarkan sampai banjir','Membuang sampah tambahan'],correctIndex:1,explanation:'Musyawarah dan tindakan bersama yang aman membantu menyelesaikan masalah lingkungan.'},
{prompt:'Mengapa karakteristik wilayah perlu dipahami sebelum merancang kegiatan warga?',options:['Agar kegiatan sesuai kondisi dan kebutuhan daerah','Agar semua daerah memiliki kegiatan sama','Supaya potensi alam diabaikan','Agar warga tidak ikut berpartisipasi'],correctIndex:0,explanation:'Kondisi geografis dan sosial menentukan kebutuhan serta kegiatan yang sesuai.'}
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
  checkpointQuestions:seed.questions.map(({correctIndex: _answerKey, explanation: _explanation, ...question},index)=>({...question,id:`${seed.id}_cp${index+1}`})),
}));
