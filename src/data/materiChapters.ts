import type { MateriChapter } from '../types/app';
import { CURRICULUM_2026_MATERI } from './materiChapters2026';

// Tampilan siswa hanya memuat 17 bab pada kurikulum aktif.
export const MATERI_CHAPTERS: MateriChapter[] = [...CURRICULUM_2026_MATERI];
