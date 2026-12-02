export type AppTab = 'materi' | 'simulasi' | 'arena' | 'psas' | 'avatar';

export type TopicId =
  | 'bab1_a'
  | 'bab1_b'
  | 'bab1_c'
  | 'bab2_a'
  | 'bab2_b'
  | 'bab2_c';

export type BabNumber = 1 | 2;

export type BaseHairStyleId =
  | 'pendek_rapi'
  | 'belah_tengah'
  | 'kuncir_dua'
  | 'ikal_ceria'
  | 'topi_hijab';

export type ExclusiveHairStyleId =
  | 'kuncir_naga'
  | 'sanggul_hime'
  | 'lancip_tinggi'
  | 'runcing_petualang';

export type HairStyleId = BaseHairStyleId | ExclusiveHairStyleId;

export type ShirtStyleId = 'seragam_merah_putih' | 'kaos_sains' | 'jaket_eksplorer' | 'sweater_pelangi' | 'rompi_juara';
export type PantStyleId = 'celana_pendek' | 'celana_panjang' | 'rok_lipat' | 'cargo_petualang' | 'training_sport';

export type AccessorySlot =
  | 'head'
  | 'mask'
  | 'eyes'
  | 'chest'
  | 'aura'
  | 'back'
  | 'hand'
  | 'glove'
  | 'tail'
  | 'pet'
  | 'shirt'
  | 'hair';

export interface AvatarConfig {
  hairStyle: HairStyleId;
  hairColor: string;
  skinColor: string;
  shirtStyle: ShirtStyleId;
  shirtColor: string;
  pantStyle: PantStyleId;
  pantColor: string;
  equippedAccessories: string[];
}

export interface AccessoryItem {
  id: string;
  name: string;
  description: string;
  price: number;
  imagePath: string;
  slot: AccessorySlot;
  rarity: 'biasa' | 'langka' | 'eksklusif';
  hairStyleId?: ExclusiveHairStyleId;
}

export interface StudentProgress {
  studentName: string;
  coins: number;
  completedTopics: TopicId[];
  completedSimChallenges: string[];
  ownedAccessories: string[];
  avatar: AvatarConfig;
  bestPsasScores: Partial<Record<PsasLevel, number>>;
  gamesPlayed: number;
  totalCorrectAnswers: number;
  soundEnabled: boolean;
  coinResetDate?: string;
}

export interface TopicCheckpointQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TopicMaterial {
  id: TopicId;
  bab: BabNumber;
  code: string;
  title: string;
  subtitle: string;
  imagePath: string;
  keyFacts: string[];
  paragraphs: string[];
  experiments: string[];
  diagramType:
    | 'peta_letak_indonesia'
    | 'khatulistiwa_iklim'
    | 'maritim_agraris'
    | 'proses_pelaku_ekonomi'
    | 'piramida_faktor_ekonomi'
    | 'ekonomi_bijak_sampah';
  recommendedSimId: string;
  checkpoint: TopicCheckpointQuestion[];
}

export interface IpasQuizQuestion {
  id: string;
  bab: BabNumber;
  topicId: TopicId;
  topicLabel: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  points: number;
}

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
}

export interface MatchingDeck {
  id: string;
  bab: BabNumber | 'campur';
  title: string;
  pairs: MatchingPair[];
}

export interface WordSearchWord {
  word: string;
  clue: string;
}

export interface WordSearchPuzzle {
  id: string;
  bab: BabNumber;
  title: string;
  words: WordSearchWord[];
}

export interface WordSearchPlacement {
  word: string;
  clue: string;
  cells: Array<{ r: number; c: number }>;
}

export interface GeneratedWordSearch {
  size: number;
  grid: string[][];
  placements: WordSearchPlacement[];
}

export interface HangarooEntry {
  id: string;
  bab: BabNumber;
  word: string;
  hint: string;
  category: string;
}

export type HangarooStatus = 'PLAYING' | 'WON' | 'DEAD';

export interface HangarooState {
  entry: HangarooEntry;
  guessedLetters: string[];
  wrongCount: number;
  maxWrong: number;
  status: HangarooStatus;
}

export type PsasLevel = 'mudah' | 'sedang' | 'wni_sulit';

export interface PsasBankItem {
  id: string;
  sourceRef: string;
  level: PsasLevel;
  competency: string;
  narratives: string[];
  options: string[];
  correctIndex: number;
  explanation: string;
  hasMapDiagram?: boolean;
  hasEconomyDiagram?: boolean;
}

export interface PreparedPsasQuestion {
  id: string;
  orderNumber: number;
  sourceRef: string;
  level: PsasLevel;
  competency: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  hasMapDiagram?: boolean;
  hasEconomyDiagram?: boolean;
}

export interface SimChallenge {
  id: string;
  simId: string;
  bab: BabNumber;
  title: string;
  prompt: string;
  hint: string;
  rewardCoins: number;
  kind: 'live_param' | 'case_study';
  options?: string[];
  correctIndex?: number;
  explanation?: string;
}
