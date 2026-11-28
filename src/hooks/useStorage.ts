import { useCallback, useEffect, useState } from 'react';
import type {
  AttemptRecord,
  DrillRecord,
  ExamSession,
  UserProgress,
  UserSettings,
} from '../engine/types';

const STORAGE_KEY = 'jkssb_constable_cbt_v1';

const DEFAULT_PROGRESS: UserProgress = {
  version: 1,
  attempts: [],
  activeSession: null,
  bookmarks: [],
  drillHistory: [],
  settings: {
    defaultNegativeMarking: true,
    installPromptSeen: false,
  },
};

function loadProgress(): UserProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      version: 1,
      attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
      activeSession: parsed.activeSession ?? null,
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      drillHistory: Array.isArray(parsed.drillHistory) ? parsed.drillHistory : [],
      settings: {
        defaultNegativeMarking:
          parsed.settings?.defaultNegativeMarking ?? DEFAULT_PROGRESS.settings.defaultNegativeMarking,
        installPromptSeen:
          parsed.settings?.installPromptSeen ?? DEFAULT_PROGRESS.settings.installPromptSeen,
      },
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useStorage() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [progress]);

  const setActiveSession = useCallback((session: ExamSession | null) => {
    setProgress((prev) => ({ ...prev, activeSession: session }));
  }, []);

  const tickActiveSession = useCallback(() => {
    setProgress((prev) => {
      const s = prev.activeSession;
      if (!s || s.remainingSec <= 0) return prev;
      return {
        ...prev,
        activeSession: {
          ...s,
          remainingSec: s.remainingSec - 1,
          visited: { ...s.visited, [s.curIdx]: true },
          timeSpent: {
            ...s.timeSpent,
            [s.curIdx]: (s.timeSpent[s.curIdx] ?? 0) + 1,
          },
        },
      };
    });
  }, []);

  const recordAttempt = useCallback((attempt: AttemptRecord) => {
    setProgress((prev) => ({
      ...prev,
      attempts: [attempt, ...prev.attempts],
      activeSession: null,
    }));
  }, []);

  const toggleBookmark = useCallback((questionId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarks.includes(questionId);
      return {
        ...prev,
        bookmarks: exists
          ? prev.bookmarks.filter((id) => id !== questionId)
          : [questionId, ...prev.bookmarks],
      };
    });
  }, []);

  const recordDrill = useCallback((drill: DrillRecord) => {
    setProgress((prev) => ({
      ...prev,
      drillHistory: [drill, ...prev.drillHistory].slice(0, 100),
    }));
  }, []);

  const updateSettings = useCallback((patch: Partial<UserSettings>) => {
    setProgress((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  }, []);

  const importBackup = useCallback((jsonText: string): { ok: boolean; message: string } => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<UserProgress>;
      if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.attempts)) {
        return { ok: false, message: 'Invalid backup file format (missing attempts list).' };
      }
      setProgress({
        version: 1,
        attempts: parsed.attempts,
        activeSession: parsed.activeSession ?? null,
        bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
        drillHistory: Array.isArray(parsed.drillHistory) ? parsed.drillHistory : [],
        settings: {
          defaultNegativeMarking: parsed.settings?.defaultNegativeMarking ?? true,
          installPromptSeen: true,
        },
      });
      return {
        ok: true,
        message: `Restored ${parsed.attempts.length} test record(s) and ${Array.isArray(parsed.bookmarks) ? parsed.bookmarks.length : 0} bookmark(s).`,
      };
    } catch {
      return { ok: false, message: 'Could not parse JSON backup file.' };
    }
  }, []);

  const clearAllData = useCallback(() => {
    setProgress({
      ...DEFAULT_PROGRESS,
      settings: { ...DEFAULT_PROGRESS.settings, installPromptSeen: true },
    });
  }, []);

  return {
    progress,
    setActiveSession,
    tickActiveSession,
    recordAttempt,
    toggleBookmark,
    recordDrill,
    updateSettings,
    importBackup,
    clearAllData,
  };
}
