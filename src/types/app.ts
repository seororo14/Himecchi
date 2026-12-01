export type AppTab = 'materi' | 'simulasi' | 'arena' | 'psas' | 'avatar';

export type TopicId =
  | 'bab7_a'
  | 'bab7_b'
  | 'bab7_c'
  | 'bab8_a'
  | 'bab8_b'
  | 'bab8_c';

export type BabNumber = 7 | 8;

export type HairStyleId = 'pendek_rapi' | 'belah_tengah' | 'kuncir_dua' | 'ikal_ceria' | 'topi_hijab';
export type ShirtStyleId = 'seragam_merah_putih' | 'kaos_sains' | 'jaket_eksplorer' | 'sweater_pelangi' | 'rompi_juara';
export type PantStyleId = 'celana_pendek' | 'celana_panjang' | 'rok_lipat' | 'cargo_petualang' | 'training_sport';

export type AccessorySlot =
  | 'head'
  | 'eyes'
  | 'chest'
  | 'aura'
  | 'back'
  | 'hand'
  | 'glove'
  | 'tail'
  | 'pet';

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
    | 'sifat_cahaya'
    | 'bayangan_matahari'
    | 'pelangi_prisma'
    | 'sumber_bunyi'
    | 'medium_rambat'
    | 'gema_gaung_ekolokasi';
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
  hasInfografik?: boolean;
  hasShadowDiagram?: boolean;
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
  hasInfografik?: boolean;
  hasShadowDiagram?: boolean;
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
