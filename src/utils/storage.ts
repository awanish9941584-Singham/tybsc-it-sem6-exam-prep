import type { FontSizeOption, StudyProgress } from '../types/syllabus';

const PROGRESS_KEY = 'tybsc_it_sem6_progress_v1';
const THEME_KEY = 'tybsc_it_sem6_theme_v1';
const FONT_KEY = 'tybsc_it_sem6_fontsize_v1';

const EMPTY_PROGRESS: StudyProgress = {
  revisedIds: [],
  bookmarkedIds: [],
  quizScores: {},
};

export function loadProgress(): StudyProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return EMPTY_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudyProgress>;
    return {
      revisedIds: Array.isArray(parsed.revisedIds) ? parsed.revisedIds : [],
      bookmarkedIds: Array.isArray(parsed.bookmarkedIds) ? parsed.bookmarkedIds : [],
      quizScores: parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
    };
  } catch {
    return EMPTY_PROGRESS;
  }
}

export function saveProgress(progress: StudyProgress): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadTheme(): 'light' | 'dark' | null {
  try {
    const val = localStorage.getItem(THEME_KEY);
    if (val === 'light' || val === 'dark') return val;
    return null;
  } catch {
    return null;
  }
}

export function saveTheme(theme: 'light' | 'dark'): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore storage errors
  }
}

export function loadFontSize(): FontSizeOption {
  try {
    const val = Number(localStorage.getItem(FONT_KEY));
    if (val === 14 || val === 16 || val === 18 || val === 20) return val;
    return 16;
  } catch {
    return 16;
  }
}

export function saveFontSize(size: FontSizeOption): void {
  try {
    localStorage.setItem(FONT_KEY, String(size));
  } catch {
    // Ignore storage errors
  }
}
