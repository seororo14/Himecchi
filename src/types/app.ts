export type AppTab = 'materi' | 'game' | 'psas' | 'avatar' | 'profile' | 'leaderboard';

export type SubjectId = 'bahasa_indonesia' | 'ipas' | 'bahasa_inggris' | 'pai' | 'pancasila' | 'fiqih';

export type TopicId =
  | 'pkn_bab1' | 'pkn_bab2' | 'pkn_bab3' | 'pkn_bab4'
  | 'fq_bab1' | 'fq_bab2' | 'fq_bab3' | 'fq_bab4' | 'fq_bab5' | 'fq_bab6'
  | 'bi_bab4' | 'bi_bab5' | 'bi_bab6'
  | 'ipas_ipa_bab3' | 'ipas_ipa_bab6' | 'ipas_ips_bab4' | 'ipas_ips_bab5'
  | 'en_bab4' | 'en_bab5' | 'en_bab6'
  | 'pai_bab6' | 'pai_bab7' | 'pai_bab8' | 'pai_bab9' | 'pai_bab10'
  | 'pp_bab3' | 'pp_bab4';

export type PsasDifficulty = 'mudah' | 'sedang' | 'wni_sulit';

export type PsasScoreKey = `${SubjectId}:${PsasDifficulty}`;

export type AvatarMainCategory = 'rambut' | 'kulit' | 'baju' | 'celana' | 'aksesoris';

export type AvatarSubCategory = 'punggung' | 'kepala' | 'wajah' | 'tangan' | 'pinggang' | 'aura';

export type AvatarSlot = 'rambut' | 'kulit' | 'baju' | 'celana' | AvatarSubCategory;

export type AvatarOutfit = Record<AvatarSlot, string>;

export type AvatarFaceStyle = 'normal' | 'emoticon' | 'cat' | 'vampire';

export type AvatarFaceGender = 'female' | 'male';

export interface AvatarColors {
  rambut: string;
  baju: string | null;
  celana: string | null;
  mata: string;
  faceStyle: AvatarFaceStyle;
  faceGender: AvatarFaceGender;
}

export interface AvatarConfig {
  outfit: AvatarOutfit;
  colors: AvatarColors;
}

export type AvatarRarity = 'langka' | 'epik' | 'legendaris';

export interface AvatarShopCatalogItem {
  id: string;
  slot: AvatarSlot;
  name: string;
  icon: string;
  exclusive?: boolean;
  price: number;
  rarity?: AvatarRarity;
  color?: string;
  fixedColor?: string;
  desc?: string;
  fx?: boolean;
  hidesHair?: boolean;
  hidesFace?: boolean;
  legacyIds?: string[];
}

export interface CheckpointQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex?: number;
  explanation?: string;
}

export interface MateriChapter {
  id: TopicId;
  subject: SubjectId;
  babNumber: number;
  title: string;
  subtitle: string;
  kdLabel: string;
  badge: string;
  accentColor: string;
  summary: string;
  sections: {
    heading: string;
    body: string;
    points: string[];
  }[];
  keyFacts: string[];
  activityTip: {
    title: string;
    steps: string[];
  };
  diagramType: TopicId;
  checkpointQuestions: CheckpointQuestion[];
}

export type AssessmentQuestionType = 'single_choice' | 'multiple_select' | 'true_false';

export interface AssessmentQuestion {
  id: string;
  subject: SubjectId;
  topic: TopicId;
  type: AssessmentQuestionType;
  difficulty: 'mudah' | 'sedang' | 'HOTS';
  prompt: string;
  options?: string[];
  correctOptionIndexes?: number[];
  correctBoolean?: boolean;
  explanation: string;
}

export interface QuizQuestion {
  id: string;
  subject: SubjectId;
  topic: TopicId;
  difficulty: 'mudah' | 'sedang' | 'sulit';
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  funFact: string;
}

export interface MatchingPair {
  id: string;
  subject: SubjectId;
  topic: TopicId;
  left: string;
  right: string;
}

export interface WordSearchWord {
  word: string;
  clue: string;
  subject: SubjectId;
}

export interface WordSearchPuzzle {
  id: string;
  title: string;
  subject: SubjectId;
  topic: TopicId;
  words: WordSearchWord[];
}

export interface HangarooItem {
  id: string;
  answer: string;
  subject: SubjectId;
  category: string;
  clue: string;
  explanation: string;
}

export interface SpinWheelSegment {
  id: string;
  label: string;
  coins: number;
  color: string;
  kind: 'coin' | 'jackpot' | 'zonk' | 'bonus';
}

export interface PsasQuestion {
  id: string;
  subject: SubjectId;
  topic: TopicId;
  difficulty: PsasDifficulty;
  badgeLabel: string;
  narratives: string[];
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ShuffledPsasQuestion {
  id: string;
  subject: SubjectId;
  topic: TopicId;
  difficulty: PsasDifficulty;
  badgeLabel: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface StudentProgress {
  coins: number;
  totalEarned: number;
  completedTopics: TopicId[];
  topicScores: Partial<Record<TopicId, number>>;
  bestPsasScores: Partial<Record<PsasScoreKey, number>>;
  gamesPlayed: number;
  unlockedAchievements: string[];
  ownedItems: string[];
  avatar: AvatarConfig;
  coinResetDatesApplied: string[];
}
