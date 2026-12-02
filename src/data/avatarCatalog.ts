import type {
  AccessoryItem,
  AvatarConfig,
  BaseHairStyleId,
  ExclusiveHairStyleId,
  PantStyleId,
  ShirtStyleId,
} from '../types/app';

export interface StyleOption<T extends string> {
  id: T;
  label: string;
}

export interface ColorOption {
  hex: string;
  label: string;
}

export const HAIR_STYLES: StyleOption<BaseHairStyleId>[] = [
  { id: 'pendek_rapi', label: 'Pendek Rapi' },
  { id: 'belah_tengah', label: 'Belah Tengah' },
  { id: 'kuncir_dua', label: 'Kuncir Dua' },
  { id: 'ikal_ceria', label: 'Ikal Ceria' },
  { id: 'topi_hijab', label: 'Hijab Sekolah' },
];

export const EXCLUSIVE_HAIR_STYLES: Array<
  StyleOption<ExclusiveHairStyleId> & { catalogId: string }
> = [
  { id: 'kuncir_naga', label: 'Kuncir Naga Emas', catalogId: 'rambut_ex_1' },
  { id: 'sanggul_hime', label: 'Sanggul Pita Hime', catalogId: 'rambut_ex_2' },
  { id: 'lancip_tinggi', label: 'Rambut Lancip Hero', catalogId: 'rambut_ex_3' },
  { id: 'runcing_petualang', label: 'Rambut Runcing Petualang', catalogId: 'rambut_ex_4' },
];

export const HAIR_COLORS: ColorOption[] = [
  { hex: '#1F2937', label: 'Hitam Arang' },
  { hex: '#5C3A21', label: 'Cokelat Tua' },
  { hex: '#B45309', label: 'Kuning Karamel' },
  { hex: '#991B1B', label: 'Merah Berry' },
  { hex: '#1D4ED8', label: 'Biru Langit' },
];

export const SKIN_COLORS: ColorOption[] = [
  { hex: '#FDE2C8', label: 'Kuning Cerah' },
  { hex: '#F3C6A5', label: 'Kuning Langsat' },
  { hex: '#DFA579', label: 'Sawo Matang' },
  { hex: '#B87A50', label: 'Cokelat Hangat' },
  { hex: '#7C4D32', label: 'Cokelat Eksotis' },
];

export const SHIRT_STYLES: StyleOption<ShirtStyleId>[] = [
  { id: 'seragam_merah_putih', label: 'Seragam Rapi' },
  { id: 'kaos_sains', label: 'Kaus Peneliti' },
  { id: 'jaket_eksplorer', label: 'Jaket Petualang' },
  { id: 'sweater_pelangi', label: 'Sweter Garis' },
  { id: 'rompi_juara', label: 'Rompi Juara' },
];

export const SHIRT_COLORS: ColorOption[] = [
  { hex: '#EF4444', label: 'Merah Semangat' },
  { hex: '#2563EB', label: 'Biru Samudra' },
  { hex: '#059669', label: 'Hijau Daun' },
  { hex: '#D97706', label: 'Oranye Surya' },
  { hex: '#7C3AED', label: 'Ungu Prisma' },
];

export const PANT_STYLES: StyleOption<PantStyleId>[] = [
  { id: 'celana_pendek', label: 'Celana Pendek' },
  { id: 'celana_panjang', label: 'Celana Panjang' },
  { id: 'rok_lipat', label: 'Rok Lipat' },
  { id: 'cargo_petualang', label: 'Celana Kargo' },
  { id: 'training_sport', label: 'Celana Olahraga' },
];

export const PANT_COLORS: ColorOption[] = [
  { hex: '#991B1B', label: 'Merah SD' },
  { hex: '#1E3A8A', label: 'Biru Dongker' },
  { hex: '#374151', label: 'Abu Grafit' },
  { hex: '#78350F', label: 'Cokelat Pramuka' },
  { hex: '#065F46', label: 'Hijau Rimba' },
];

export const ACCESSORY_CATALOG: AccessoryItem[] = [
  {
    id: 'acc_8',
    name: 'Kacamata Keren Piksel',
    description: 'Melindungi mata dari silau matahari saat menjelajahi Nusantara!',
    price: 45,
    imagePath: '/assets/accessories/acc_8.png',
    slot: 'eyes',
    rarity: 'biasa',
  },
  {
    id: 'acc_7',
    name: 'Kristal Salju Punggung',
    description: 'Aksesoris punggung kristal salju yang berkilau megah di belakang bahumu.',
    price: 60,
    imagePath: '/assets/accessories/acc_7.png',
    slot: 'back',
    rarity: 'biasa',
  },
  {
    id: 'acc_1',
    name: 'Gitar Rock Akustik',
    description: 'Alat musik petik keren untuk menyemarakkan pentas seni daerah!',
    price: 85,
    imagePath: '/assets/accessories/acc_1.png',
    slot: 'hand',
    rarity: 'langka',
  },
  {
    id: 'acc_2',
    name: 'Sahabat Anjing Pita Merah',
    description: 'Teman setia yang ikut berpetualang di sebelahmu.',
    price: 110,
    imagePath: '/assets/accessories/acc_2.png',
    slot: 'pet',
    rarity: 'langka',
  },
  {
    id: 'acc_3',
    name: 'Mahkota Naga Rimba',
    description: 'Topeng naga rimba yang menutupi wajah dengan gaya gagah bak penjelajah legendaris!',
    price: 130,
    imagePath: '/assets/accessories/acc_3.png',
    slot: 'mask',
    rarity: 'langka',
  },
  {
    id: 'acc_6',
    name: 'Sarung Tangan Merah Putih',
    description: 'Sepasang sarung tangan gagah melambangkan semangat belajar anak Indonesia!',
    price: 150,
    imagePath: '/assets/accessories/acc_6.png',
    slot: 'glove',
    rarity: 'langka',
  },
  {
    id: 'acc_5',
    name: 'Ekor Cambuk Api',
    description: 'Ekor api membara yang melingkar keren di belakang tubuhmu.',
    price: 175,
    imagePath: '/assets/accessories/acc_5.png',
    slot: 'tail',
    rarity: 'eksklusif',
  },
  {
    id: 'acc_4',
    name: 'Lingkaran Aura Es',
    description: 'Aura biru es bercahaya yang melingkari karaktermu dengan keren.',
    price: 200,
    imagePath: '/assets/accessories/acc_4.png',
    slot: 'aura',
    rarity: 'eksklusif',
  },
  {
    id: 'acc_9',
    name: 'Mahkota Bola Api Surya',
    description: 'Lima bola api berkilau yang terpasang di belakang punggung seperti sayap!',
    price: 240,
    imagePath: '/assets/accessories/acc_9.png',
    slot: 'back',
    rarity: 'eksklusif',
  },
  // Koleksi Amariel's Wings
  {
    id: 'amariel_1',
    name: 'Sayap Amariel Emas Zamrud',
    description: 'Sepasang sayap Amariel berkilau krem keemasan dengan gradasi hijau zamrud di punggung!',
    price: 220,
    imagePath: '/assets/accessories/amariel_1.png',
    slot: 'back',
    rarity: 'eksklusif',
  },
  {
    id: 'amariel_2',
    name: 'Sarung Tangan Awan Salju Amariel',
    description: 'Sepasang sarung tangan bulu putih lembut berujung biru emas dari seri Amariel.',
    price: 160,
    imagePath: '/assets/accessories/amariel_2.png',
    slot: 'glove',
    rarity: 'langka',
  },
  {
    id: 'amariel_3',
    name: 'Sabit Api Surya Punggung',
    description: 'Bulan sabit emas dan api merah menyala dari seri Amariel yang terpasang megah di belakang punggungmu!',
    price: 230,
    imagePath: '/assets/accessories/amariel_3.png',
    slot: 'back',
    rarity: 'eksklusif',
  },
  {
    id: 'amariel_4',
    name: 'Sayap Amariel Mawar Kristal',
    description: 'Sayap Amariel bernuansa merah muda kristal dengan aksen gelap yang memukau.',
    price: 250,
    imagePath: '/assets/accessories/amariel_4.png',
    slot: 'back',
    rarity: 'eksklusif',
  },
  {
    id: 'amariel_5',
    name: 'Sayap Kupu Bintang Ungu',
    description: 'Sayap kupu-kupu kristal ungu-indigo berkilau dengan bentuk hati di bagian tengah.',
    price: 260,
    imagePath: '/assets/accessories/amariel_5.png',
    slot: 'back',
    rarity: 'eksklusif',
  },
  // Baju Seragam HQ Student Uniform
  {
    id: 'uniform_1',
    name: 'Jas Akademi Biru Dongker',
    description: 'Blazer sekolah HQ warna biru dongker lengkap dengan kemeja putih, dasi merah, dan lencana emas.',
    price: 140,
    imagePath: '/assets/accessories/uniform_1.png',
    slot: 'shirt',
    rarity: 'langka',
  },
  {
    id: 'uniform_2',
    name: 'Jaket Hoodie Biru Langit',
    description: 'Jaket pelajar HQ warna biru cerah dengan garis kerah hitam dan kancing silang putih.',
    price: 120,
    imagePath: '/assets/accessories/uniform_2.png',
    slot: 'shirt',
    rarity: 'langka',
  },
  {
    id: 'uniform_3',
    name: 'Jaket Hoodie Hijau Apel',
    description: 'Jaket pelajar HQ warna hijau segar dengan kancing silang putih yang penuh semangat!',
    price: 120,
    imagePath: '/assets/accessories/uniform_3.png',
    slot: 'shirt',
    rarity: 'langka',
  },
  {
    id: 'uniform_4',
    name: 'Rompi Akademi & Ransel',
    description: 'Seragam rompi biru berkancing emas dengan kemeja putih, dasi, dan tali tas ransel cokelat.',
    price: 165,
    imagePath: '/assets/accessories/uniform_4.png',
    slot: 'shirt',
    rarity: 'eksklusif',
  },
  // Rambut Eksklusif (dari file rambut)
  {
    id: 'rambut_ex_1',
    name: 'Rambut Kuncir Naga Emas',
    description: 'Rambut panjang oranye berkuncir kembar dengan jepit tanduk naga keemasan di atas kepala!',
    price: 110,
    imagePath: '',
    slot: 'hair',
    rarity: 'langka',
    hairStyleId: 'kuncir_naga',
  },
  {
    id: 'rambut_ex_2',
    name: 'Rambut Sanggul Pita Hime',
    description: 'Rambut hitam berponi rata dengan dua sanggul pita merah putih khas yang menggemaskan.',
    price: 125,
    imagePath: '',
    slot: 'hair',
    rarity: 'eksklusif',
    hairStyleId: 'sanggul_hime',
  },
  {
    id: 'rambut_ex_3',
    name: 'Rambut Lancip Hero',
    description: 'Gaya rambut runcing menjulang tinggi berwarna cokelat gelap penuh percaya diri.',
    price: 115,
    imagePath: '',
    slot: 'hair',
    rarity: 'langka',
    hairStyleId: 'lancip_tinggi',
  },
  {
    id: 'rambut_ex_4',
    name: 'Rambut Runcing Petualang',
    description: 'Gaya rambut runcing dinamis berponi miring warna cokelat kastanye ala penjelajah.',
    price: 135,
    imagePath: '',
    slot: 'hair',
    rarity: 'eksklusif',
    hairStyleId: 'runcing_petualang',
  },
];

export const DEFAULT_AVATAR: AvatarConfig = {
  hairStyle: 'pendek_rapi',
  hairColor: '#1F2937',
  skinColor: '#F3C6A5',
  shirtStyle: 'seragam_merah_putih',
  shirtColor: '#EF4444',
  pantStyle: 'celana_pendek',
  pantColor: '#991B1B',
  equippedAccessories: [],
};
