export type AchievementTier = 'common' | 'rare' | 'epic' | 'legendary' | 'mythical';

export interface AchievementDefinition {
  id: string;
  name: string;
  title: string;
  tier: AchievementTier;
  description: string;
  requirement: string;
  /** Stable rule key; evaluation is implemented in trusted Cloud Functions, never from client claims. */
  rule: string;
}

export const ACHIEVEMENTS: AchievementDefinition[] = [
  // COMMON — milestones for starting and building healthy learning habits.
  { id: 'first_step', name: 'Langkah Pertama', title: 'Pendatang Baru', tier: 'common', description: 'Memulai perjalanan belajar.', requirement: 'Selesaikan 1 bab.', rule: 'chapter_count:1' },
  { id: 'three_study_days', name: 'Rajin Belajar', title: 'Si Rajin', tier: 'common', description: 'Mulai membangun kebiasaan belajar.', requirement: 'Belajar pada 3 hari kalender berbeda.', rule: 'active_days:3' },
  { id: 'first_25_correct', name: 'Pemburu Ilmu', title: 'Pencari Ilmu', tier: 'common', description: 'Terus berlatih menjawab soal.', requirement: 'Jawab 25 soal dengan benar.', rule: 'correct_answers:25' },
  { id: 'three_chapters', name: 'Petualang Baru', title: 'Penjelajah Muda', tier: 'common', description: 'Menyelesaikan beberapa bab.', requirement: 'Selesaikan 3 bab.', rule: 'chapter_count:3' },
  { id: 'first_100_coins', name: 'Kolektor Pertama', title: 'Pengumpul Koin', tier: 'common', description: 'Mengumpulkan koin pertama.', requirement: 'Dapatkan total 100 koin dari hadiah tervalidasi.', rule: 'lifetime_coins:100' },
  { id: 'first_arena_game', name: 'Pemanasan Arena', title: 'Peserta Arena', tier: 'common', description: 'Mencoba tantangan di Arena.', requirement: 'Selesaikan 1 permainan Arena.', rule: 'arena_games:1' },
  { id: 'first_matching', name: 'Pasangan Pertama', title: 'Pencocok Hebat', tier: 'common', description: 'Menyelesaikan tantangan mencocokkan.', requirement: 'Selesaikan 1 permainan menjodohkan.', rule: 'matching_games:1' },
  { id: 'first_word_search', name: 'Pemburu Huruf', title: 'Pencari Kata', tier: 'common', description: 'Menemukan kata dalam teka-teki.', requirement: 'Selesaikan 1 Cari Kata.', rule: 'word_search_games:1' },
  { id: 'first_hangaroo', name: 'Penebak Kata', title: 'Ahli Tebak', tier: 'common', description: 'Menyelesaikan tantangan Hangaroo.', requirement: 'Selesaikan 1 permainan Hangaroo.', rule: 'hangaroo_games:1' },
  { id: 'first_psas', name: 'Berani Ujian', title: 'Pemberani', tier: 'common', description: 'Mencoba simulasi PSAS.', requirement: 'Selesaikan 1 simulasi PSAS.', rule: 'psas_attempts:1' },
  { id: 'first_perfect_answer', name: 'Jawaban Tepat', title: 'Si Cermat', tier: 'common', description: 'Menjawab satu evaluasi dengan sempurna.', requirement: 'Dapatkan nilai 100 pada 1 evaluasi bab.', rule: 'perfect_chapter_evaluations:1' },
  { id: 'first_250_xp', name: 'Semangat Belajar', title: 'Pembelajar Aktif', tier: 'common', description: 'Mengumpulkan pengalaman belajar.', requirement: 'Kumpulkan 250 XP tervalidasi.', rule: 'xp:250' },

  // RARE — repeated effort and growing mastery.
  { id: 'seven_study_days', name: 'Konsisten', title: 'Si Konsisten', tier: 'rare', description: 'Belajar secara teratur.', requirement: 'Belajar pada 7 hari kalender berbeda.', rule: 'active_days:7' },
  { id: 'five_scores_80', name: 'Pembelajar Cerdas', title: 'Cerdas', tier: 'rare', description: 'Menjaga hasil evaluasi tetap baik.', requirement: 'Nilai minimal 80 pada 5 evaluasi berbeda.', rule: 'evaluations_80:5' },
  { id: 'half_chapters', name: 'Penjelajah Materi', title: 'Penjelajah', tier: 'rare', description: 'Menjelajahi setengah materi.', requirement: 'Selesaikan minimal 50% bab yang tersedia.', rule: 'chapter_completion_percent:50' },
  { id: 'five_psas', name: 'Penakluk Tantangan', title: 'Penantang', tier: 'rare', description: 'Berani mencoba beberapa simulasi.', requirement: 'Selesaikan 5 simulasi PSAS yang berbeda.', rule: 'psas_attempts:5' },
  { id: '500_coin_savings', name: 'Penabung Cerdas', title: 'Penabung', tier: 'rare', description: 'Menjaga saldo koin untuk tujuan tertentu.', requirement: 'Miliki saldo 500 koin.', rule: 'coin_balance:500' },
  { id: '50_correct_answers', name: 'Penyuka Latihan', title: 'Tekun Berlatih', tier: 'rare', description: 'Menyelesaikan banyak latihan.', requirement: 'Jawab 50 soal dengan benar.', rule: 'correct_answers:50' },
  { id: 'ten_arena_games', name: 'Pengunjung Arena', title: 'Warga Arena', tier: 'rare', description: 'Aktif mencoba permainan belajar.', requirement: 'Selesaikan 10 permainan Arena.', rule: 'arena_games:10' },
  { id: 'five_matching_games', name: 'Ahli Pasangan', title: 'Ahli Menjodohkan', tier: 'rare', description: 'Melatih ketelitian melalui pasangan konsep.', requirement: 'Selesaikan 5 permainan menjodohkan.', rule: 'matching_games:5' },
  { id: 'five_word_search_games', name: 'Pencari Kata Andal', title: 'Detektif Kata', tier: 'rare', description: 'Terampil menemukan kata.', requirement: 'Selesaikan 5 permainan Cari Kata.', rule: 'word_search_games:5' },
  { id: 'fourteen_study_days', name: 'Dua Pekan Berusaha', title: 'Pejuang Konsisten', tier: 'rare', description: 'Menjaga kebiasaan belajar dalam dua pekan.', requirement: 'Belajar pada 14 hari berbeda.', rule: 'active_days:14' },
  { id: 'five_scores_90', name: 'Nilai Membanggakan', title: 'Berprestasi', tier: 'rare', description: 'Mencapai hasil evaluasi tinggi.', requirement: 'Nilai minimal 90 pada 5 evaluasi berbeda.', rule: 'evaluations_90:5' },
  { id: '500_xp', name: 'Pengumpul Pengalaman', title: 'Berpengalaman', tier: 'rare', description: 'Mengembangkan pengalaman belajar.', requirement: 'Kumpulkan 500 XP tervalidasi.', rule: 'xp:500' },

  // EPIC — strong performance and broad participation.
  { id: 'five_perfect_evaluations', name: 'Jenius Kelas', title: 'Jenius', tier: 'epic', description: 'Menunjukkan penguasaan materi yang sangat baik.', requirement: 'Nilai 100 pada 5 evaluasi berbeda.', rule: 'perfect_evaluations:5' },
  { id: 'all_chapters', name: 'Pejuang Akademik', title: 'Akademisi', tier: 'epic', description: 'Menuntaskan seluruh materi.', requirement: 'Selesaikan seluruh bab yang tersedia.', rule: 'chapter_completion_percent:100' },
  { id: 'ten_scores_90', name: 'Sang Juara', title: 'Juara', tier: 'epic', description: 'Konsisten meraih nilai tinggi.', requirement: 'Nilai minimal 90 pada 10 evaluasi berbeda.', rule: 'evaluations_90:10' },
  { id: 'comeback_85', name: 'Tak Kenal Menyerah', title: 'Pantang Menyerah', tier: 'epic', description: 'Memperbaiki hasil belajar dengan usaha.', requirement: 'Naikkan nilai evaluasi yang pernah di bawah 75 menjadi minimal 85 pada percobaan berikutnya.', rule: 'evaluation_improvement:75_to_85' },
  { id: '1000_lifetime_coins', name: 'Pemburu Koin', title: 'Pemburu Harta', tier: 'epic', description: 'Mengumpulkan koin dari berbagai aktivitas.', requirement: 'Dapatkan total 1.000 koin dari hadiah tervalidasi.', rule: 'lifetime_coins:1000' },
  { id: '100_correct_answers', name: 'Seratus Jawaban Benar', title: 'Ahli Latihan', tier: 'epic', description: 'Membangun kemampuan melalui latihan.', requirement: 'Jawab 100 soal dengan benar.', rule: 'correct_answers:100' },
  { id: 'all_game_modes', name: 'Serba Bisa', title: 'Serba Bisa', tier: 'epic', description: 'Mencoba seluruh jenis permainan belajar.', requirement: 'Selesaikan minimal 1 permainan pada setiap mode Arena yang tersedia.', rule: 'all_game_modes:1' },
  { id: 'ten_hangaroo_games', name: 'Penakluk Hangaroo', title: 'Penakluk Kata', tier: 'epic', description: 'Menyelesaikan banyak tantangan kata.', requirement: 'Selesaikan 10 permainan Hangaroo.', rule: 'hangaroo_games:10' },
  { id: 'ten_psas_85', name: 'Tangguh Menghadapi PSAS', title: 'Tangguh', tier: 'epic', description: 'Menunjukkan kemampuan dalam simulasi.', requirement: 'Selesaikan 10 simulasi PSAS dengan nilai minimal 85.', rule: 'psas_scores_85:10' },
  { id: 'twenty_one_study_days', name: 'Tiga Pekan Tekun', title: 'Tekun', tier: 'epic', description: 'Membangun kebiasaan belajar jangka panjang.', requirement: 'Belajar pada 21 hari berbeda.', rule: 'active_days:21' },
  { id: '1500_xp', name: 'Penjelajah XP', title: 'Pengembara Ilmu', tier: 'epic', description: 'Mengumpulkan pengalaman secara konsisten.', requirement: 'Kumpulkan 1.500 XP tervalidasi.', rule: 'xp:1500' },
  { id: 'five_subject_psas', name: 'Dua Bidang Dikuasai', title: 'Cendekia', tier: 'epic', description: 'Menguji kemampuan pada dua mata pelajaran.', requirement: 'Selesaikan simulasi Pancasila dan Fiqih masing-masing minimal 3 kali dengan nilai 85 atau lebih.', rule: 'psas_both_subjects:3_at_85' },

  // LEGENDARY — long-term mastery; designed to remain meaningful across the school year.
  { id: 'master_of_knowledge', name: 'Master of Knowledge', title: 'Master of Knowledge', tier: 'legendary', description: 'Menguasai semua materi dengan hasil tinggi.', requirement: 'Selesaikan seluruh bab dan dapatkan nilai minimal 90 pada setiap evaluasi akhir bab.', rule: 'all_chapters_scores_90' },
  { id: 'ten_perfect_evaluations', name: 'Sempurna Tanpa Batas', title: 'Sempurna', tier: 'legendary', description: 'Menunjukkan ketelitian luar biasa.', requirement: 'Nilai 100 pada 10 evaluasi berbeda.', rule: 'perfect_evaluations:10' },
  { id: 'five_psas_90', name: 'Sang Penakluk PSAS', title: 'Penakluk PSAS', tier: 'legendary', description: 'Unggul dalam simulasi PSAS.', requirement: 'Selesaikan 5 simulasi PSAS berbeda dengan nilai minimal 90.', rule: 'psas_scores_90:5' },
  { id: 'all_chapters_fifteen_psas', name: 'Penjelajah Sejati', title: 'Penjelajah Sejati', tier: 'legendary', description: 'Menuntaskan materi dan terus menguji pemahaman.', requirement: 'Selesaikan seluruh bab dan minimal 15 simulasi PSAS.', rule: 'all_chapters_psas:15' },
  { id: '3000_lifetime_coins', name: 'Kolektor Legendaris', title: 'Kolektor Legendaris', tier: 'legendary', description: 'Mengumpulkan banyak koin dari perjalanan belajar.', requirement: 'Dapatkan total 3.000 koin dari hadiah tervalidasi.', rule: 'lifetime_coins:3000' },
  { id: 'twenty_scores_90', name: 'Konsistensi Emas', title: 'Emas', tier: 'legendary', description: 'Menjaga prestasi dalam banyak evaluasi.', requirement: 'Nilai minimal 90 pada 20 evaluasi berbeda.', rule: 'evaluations_90:20' },
  { id: 'twenty_psas_85', name: 'Veteran Simulasi', title: 'Veteran PSAS', tier: 'legendary', description: 'Berpengalaman menghadapi simulasi ujian.', requirement: 'Selesaikan 20 simulasi PSAS dengan nilai minimal 85.', rule: 'psas_scores_85:20' },
  { id: 'thirty_study_days', name: 'Bulan Pembelajar', title: 'Pembelajar Sejati', tier: 'legendary', description: 'Belajar secara konsisten dalam jangka panjang.', requirement: 'Belajar pada 30 hari berbeda dalam rentang minimal 45 hari.', rule: 'active_days:30_in_45_days' },
  { id: '2500_xp', name: 'Arsitek Pengetahuan', title: 'Arsitek Ilmu', tier: 'legendary', description: 'Mengumpulkan pengalaman belajar tingkat tinggi.', requirement: 'Kumpulkan 2.500 XP tervalidasi.', rule: 'xp:2500' },
  { id: 'three_subject_perfect_psas', name: 'Presisi Ujian', title: 'Sangat Presisi', tier: 'legendary', description: 'Membuktikan ketelitian pada beberapa ujian.', requirement: 'Dapatkan nilai 100 pada 3 simulasi PSAS yang berbeda.', rule: 'perfect_psas:3' },
  { id: 'all_modes_ten_times', name: 'Penguasa Arena', title: 'Penguasa Arena', tier: 'legendary', description: 'Menguasai seluruh tantangan permainan.', requirement: 'Selesaikan setiap mode Arena minimal 10 kali.', rule: 'all_game_modes:10' },
  { id: 'five_chapter_perfect', name: 'Penjaga Kesempurnaan', title: 'Penjaga Nilai', tier: 'legendary', description: 'Menuntaskan evaluasi bab dengan hasil sempurna.', requirement: 'Nilai 100 pada evaluasi akhir minimal 5 bab yang berbeda.', rule: 'perfect_chapter_evaluations:5' },

  { id: 'forty_five_study_days', name: 'Pilar Akademik', title: 'Pilar Akademik', tier: 'legendary', description: 'Menjaga kebiasaan belajar secara konsisten dalam jangka panjang.', requirement: 'Belajar pada 45 hari kalender berbeda dalam rentang minimal 90 hari.', rule: 'active_days:45_in_90_days' },

  // MYTHICAL — one secret, server-verified achievement.
  { id: 'eternal_legend', name: 'Sang Legenda Abadi', title: 'Sang Legenda Abadi', tier: 'mythical', description: 'Pencapaian rahasia tertinggi bagi siswa yang menguasai materi dan konsisten belajar.', requirement: 'Selesaikan 100% bab; nilai minimal 95 pada setiap evaluasi akhir bab; selesaikan 20 simulasi PSAS berbeda dengan nilai minimal 95; raih nilai 100 pada minimal 10 simulasi PSAS berbeda; aktif pada 30 hari kalender berbeda dalam rentang minimal 45 hari; dan kumpulkan 2.500 XP tervalidasi.', rule: 'mythical_eternal_legend' },
];

export const ACHIEVEMENT_BY_ID = Object.fromEntries(
  ACHIEVEMENTS.map((achievement) => [achievement.id, achievement])
) as Record<string, AchievementDefinition>;

export const ACHIEVEMENT_TIER_ORDER: AchievementTier[] = [
  'common',
  'rare',
  'epic',
  'legendary',
  'mythical',
];
