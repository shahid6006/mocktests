export type Tier = 'easy' | 'medium' | 'hard';

export type SectionId = 'gk' | 'jk' | 'num' | 'eng' | 'comp';

export type QuestionType =
  | 'Direct'
  | 'Statement-Based'
  | 'Exception'
  | 'Matching'
  | 'Chronology'
  | 'Numerical'
  | 'Reasoning';

export interface Question {
  id: string;
  tier: Tier;
  testNum: number; // 1..10
  qIndex: number;  // 0..99
  sec: SectionId;
  sub: string;
  qType: QuestionType;
  stem: string;    // May contain clean semantic HTML (<ol class="stmt-list">, <table class="match-tbl">, <strong>)
  opts: string[];  // Always length 4, same narrow category
  ans: number;     // 0..3
  exp: string;     // Clear step-by-step rationale
}

export interface TestPaper {
  id: string; // e.g., easy-1
  tier: Tier;
  testNum: number;
  title: string;
  questions: Question[];
}

export interface ExamSession {
  testId: string;
  tier: Tier;
  testNum: number;
  negativeMarking: boolean;
  startedAt: number;
  remainingSec: number;
  curIdx: number;
  answers: Record<number, number>;   // qIndex -> chosen opt 0..3
  marked: Record<number, boolean>;   // qIndex -> marked for review
  visited: Record<number, boolean>;  // qIndex -> visited
  timeSpent: Record<number, number>; // qIndex -> seconds
}

export interface AttemptRecord {
  id: string;
  testId: string;
  tier: Tier;
  testNum: number;
  title: string;
  completedAt: number;
  durationSec: number;
  negativeMarking: boolean;
  netScore: number;
  correctCount: number;
  wrongCount: number;
  skippedCount: number;
  negativeLost: number;
  accuracyPct: number;
  answers: Record<number, number>;
  marked: Record<number, boolean>;
  timeSpent: Record<number, number>;
}

export interface DrillRecord {
  id: string;
  date: number;
  topic: string;
  total: number;
  correct: number;
}

export interface UserSettings {
  defaultNegativeMarking: boolean;
  installPromptSeen: boolean;
}

export interface UserProgress {
  version: number;
  attempts: AttemptRecord[];
  activeSession: ExamSession | null;
  bookmarks: string[]; // question IDs
  drillHistory: DrillRecord[];
  settings: UserSettings;
}

export interface AuditReport {
  totalTests: number;
  totalQuestions: number;
  uniqueStems: number;
  passed: boolean;
  errors: string[];
}

export const SECTIONS: Array<{
  id: SectionId;
  name: string;
  short: string;
  count: number;
  start: number;
}> = [
  { id: 'gk', name: 'GK & Current Affairs', short: 'GK & CA', count: 25, start: 0 },
  { id: 'jk', name: 'GK with Special Ref. to J&K', short: 'J&K GK', count: 25, start: 25 },
  { id: 'num', name: 'Numerical & Reasoning Ability', short: 'Num & Reas', count: 25, start: 50 },
  { id: 'eng', name: 'General English', short: 'English', count: 15, start: 75 },
  { id: 'comp', name: 'Basic Concepts of Computers', short: 'Computers', count: 10, start: 90 },
];

export const TIER_META: Record<Tier, { label: string; subtitle: string; badge: string }> = {
  easy: {
    label: 'Easy Tier',
    subtitle: 'JKSSB FAA & Constable PYQ Baseline · Direct, conceptual & standard matching',
    badge: 'JKSSB FAA / PYQ Pattern',
  },
  medium: {
    label: 'Medium Tier',
    subtitle: 'SSC CGL & NEET Analytical Depth · Multi-step & close-trap statements',
    badge: 'SSC CGL / NEET Analytical',
  },
  hard: {
    label: 'Hard Tier',
    subtitle: 'UPSC Prelims & Mains Depth · Multi-statement elimination, exceptions & chronology',
    badge: 'UPSC Prelims / Mains Depth',
  },
};
