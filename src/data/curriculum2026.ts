/**
 * Kurikulum PSAS Kelas V — cakupan edisi buku yang diunggah pengguna.
 * Bab dan pemetaan mata pelajaran mengikuti pilihan pengguna, bukan klasifikasi
 * disiplin yang mungkin tercetak pada buku IPAS.
 */
export type Curriculum2026SubjectId =
  | 'bahasa_indonesia'
  | 'ipas'
  | 'bahasa_inggris'
  | 'pai'
  | 'pancasila';

export type CurriculumQuestionFormat =
  | 'multiple_choice'
  | 'multiple_select'
  | 'true_false';

export interface CurriculumChapterDefinition {
  id: string;
  bookChapter: number;
  title: string;
  strand?: 'IPA' | 'IPS';
  focus: string[];
}

export interface CurriculumSubjectDefinition {
  id: Curriculum2026SubjectId;
  title: string;
  bookTitle: string;
  chapters: CurriculumChapterDefinition[];
}

export interface CurriculumQuestionDefinition {
  id: string;
  subject: Curriculum2026SubjectId;
  chapterId: string;
  format: CurriculumQuestionFormat;
  difficulty: 'mudah' | 'sedang' | 'HOTS';
  prompt: string;
  options?: string[];
  correctOptionIndexes?: number[];
  correctBoolean?: boolean;
  explanation: string;
}

export const CURRICULUM_2026_SUBJECTS: CurriculumSubjectDefinition[] = [
  {
    id: 'bahasa_indonesia',
    title: 'Bahasa Indonesia',
    bookTitle: 'Bahasa Indonesia: Bergerak Bersama untuk SD/MI Kelas V (Edisi Revisi)',
    chapters: [
      { id: 'bi_bab4', bookChapter: 4, title: 'Belajar Berwirausaha', focus: ['teks narasi Stiker Lala', 'makna kata konotasi dan ungkapan', 'ide kreatif dan proses membuat produk', 'membaca informasi dan menyampaikan gagasan'] },
      { id: 'bi_bab5', bookChapter: 5, title: 'Cinta Indonesia', focus: ['teks informasi dan deskripsi tempat bersejarah', 'menemukan informasi tersurat', 'kosakata dan kalimat efektif', 'menyampaikan pengalaman dan kebanggaan terhadap Indonesia'] },
      { id: 'bi_bab6', bookChapter: 6, title: 'Sayangi Bumi', focus: ['teks tentang lingkungan dan bumi', 'memahami informasi bacaan', 'kosakata dan gagasan utama', 'menyampaikan ajakan menjaga lingkungan'] },
    ],
  },
  {
    id: 'ipas',
    title: 'IPAS',
    bookTitle: 'Ilmu Pengetahuan Alam dan Sosial untuk SD/MI Kelas V (Edisi Revisi)',
    chapters: [
      { id: 'ipas_ipa_bab3', bookChapter: 3, strand: 'IPA', title: 'Harmoni dalam Ekosistem', focus: ['komponen biotik dan abiotik', 'rantai makanan dan jaring-jaring makanan', 'peran produsen, konsumen, dan pengurai', 'keseimbangan serta gangguan ekosistem'] },
      { id: 'ipas_ipa_bab6', bookChapter: 6, strand: 'IPA', title: 'Perubahan pada Diriku', focus: ['pertumbuhan dan perkembangan manusia', 'perubahan fisik dan emosi saat pubertas', 'menjaga kesehatan diri', 'perubahan yang wajar dan sikap menghargai diri'] },
      { id: 'ipas_ips_bab4', bookChapter: 4, strand: 'IPS', title: 'Air Sumber Kehidupan', focus: ['siklus air', 'manfaat air bagi kehidupan', 'ketersediaan dan kualitas air', 'upaya menjaga sumber daya air'] },
      { id: 'ipas_ips_bab5', bookChapter: 5, strand: 'IPS', title: 'Daerahku yang Bersejarah', focus: ['sejarah daerah dan peninggalan sejarah', 'sumber informasi sejarah', 'perubahan daerah dari masa ke masa', 'pelestarian warisan sejarah lokal'] },
    ],
  },
  {
    id: 'bahasa_inggris',
    title: 'Bahasa Inggris',
    bookTitle: 'English for Nusantara untuk SD/MI Kelas V',
    chapters: [
      { id: 'en_bab4', bookChapter: 4, title: 'A Market Day', focus: ['market objects and prices', 'buying and selling expressions', 'describing items for sale', 'understanding simple market conversations and texts'] },
      { id: 'en_bab5', bookChapter: 5, title: 'At the Library', focus: ['library signs and rules', 'places and objects in a library', 'borrowing and returning books', 'understanding simple library conversations and texts'] },
      { id: 'en_bab6', bookChapter: 6, title: 'Reading a Lot of Stories', focus: ['types and parts of stories', 'characters and events', 'reading comprehension', 'expressing preferences about stories'] },
    ],
  },
  {
    id: 'pai',
    title: 'Pendidikan Agama Islam',
    bookTitle: 'Pendidikan Agama Islam dan Budi Pekerti untuk SD/MI Kelas V',
    chapters: [
      { id: 'pai_bab6', bookChapter: 6, title: 'Hidup Damai dalam Kebersamaan', focus: ['Surah Ali ‘Imran/3:64 dan Al-Baqarah/2:256', 'membaca dan menulis ayat', 'arti dan pesan pokok ayat', 'menghafal ayat'] },
      { id: 'pai_bab7', bookChapter: 7, title: 'Ketika Kehidupan Telah Berhenti', focus: ['makna Hari Akhir', 'kejadian Hari Akhir', 'hikmah beriman kepada Hari Akhir'] },
      { id: 'pai_bab8', bookChapter: 8, title: 'Senangnya Berteman', focus: ['persaudaraan dalam Islam', 'berteman tanpa membedakan agama', 'hikmah persahabatan yang menghargai perbedaan'] },
      { id: 'pai_bab9', bookChapter: 9, title: 'Ibadah Haji dan Kurban', focus: ['pengertian dan ketentuan ibadah haji', 'rukun dan tata urutan haji', 'pengertian dan ketentuan kurban', 'hikmah haji dan kurban'] },
      { id: 'pai_bab10', bookChapter: 10, title: 'Keteladanan Khulafaurasyidin', focus: ['Abu Bakar Ash-Shiddiq r.a.', 'Umar bin Khattab r.a.', 'Usman bin Affan r.a.', 'Ali bin Abi Thalib r.a.', 'keteladanan para khalifah'] },
    ],
  },
  {
    id: 'pancasila',
    title: 'Pendidikan Pancasila',
    bookTitle: 'Pendidikan Pancasila untuk SD/MI Kelas V',
    chapters: [
      { id: 'pp_bab3', bookChapter: 3, title: 'Keragaman Budaya Indonesiaku', focus: ['keragaman suku dan budaya', 'bahasa daerah dan pakaian adat', 'rumah adat, tarian, lagu, dan alat musik daerah', 'menghargai dan melestarikan budaya'] },
      { id: 'pp_bab4', bookChapter: 4, title: 'Aku dan Lingkungan Sekitarku', focus: ['karakteristik wilayah tempat tinggal', 'pantai, perkotaan, sawah, pedesaan, dan pegunungan', 'identitas serta potensi daerah', 'kepedulian dan partisipasi di lingkungan sekitar'] },
    ],
  },
];

export const CURRICULUM_2026_CHAPTERS = CURRICULUM_2026_SUBJECTS.flatMap(
  (subject) => subject.chapters.map((chapter) => ({ ...chapter, subjectId: subject.id })),
);
