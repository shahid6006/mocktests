import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  Download,
  HardDriveDownload,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import type {
  AttemptRecord,
  AuditReport,
  TestPaper,
  Tier,
  UserProgress,
} from '../engine/types';

interface LifetimeAnalyticsViewProps {
  papers: TestPaper[];
  attempts: AttemptRecord[];
  onOpenAttempt: (attempt: AttemptRecord) => void;
  onPracticeTopic: (topic: string) => void;
}

export function LifetimeAnalyticsView({
  papers,
  attempts,
  onOpenAttempt,
  onPracticeTopic,
}: LifetimeAnalyticsViewProps) {
  const paperMap = useMemo(() => {
    const m = new Map<string, TestPaper>();
    papers.forEach((p) => m.set(p.id, p));
    return m;
  }, [papers]);

  const ordered = useMemo(() => [...attempts].reverse(), [attempts]);

  const tierSummary = useMemo(() => {
    const tiers: Tier[] = ['easy', 'medium', 'hard'];
    return tiers.map((tier) => {
      const list = attempts.filter((a) => a.tier === tier);
      const best = list.length ? Math.max(...list.map((a) => a.netScore)) : null;
      const avg = list.length
        ? Number((list.reduce((s, a) => s + a.netScore, 0) / list.length).toFixed(1))
        : null;
      return { tier, count: list.length, best, avg };
    });
  }, [attempts]);

  const cumulativeTopics = useMemo(() => {
    const map = new Map<string, { topic: string; c: number; att: number }>();
    attempts.forEach((att) => {
      const p = paperMap.get(att.testId);
      if (!p) return;
      p.questions.forEach((q, idx) => {
        const chosen = att.answers[idx];
        if (chosen === undefined) return;
        const cur = map.get(q.sub) ?? { topic: q.sub, c: 0, att: 0 };
        cur.att++;
        if (chosen === q.ans) cur.c++;
        map.set(q.sub, cur);
      });
    });
    return Array.from(map.values())
      .map((x) => ({ ...x, acc: Math.round((x.c / x.att) * 100) }))
      .sort((a, b) => a.acc - b.acc);
  }, [attempts, paperMap]);

  // SVG trajectory points
  const chartPoints = useMemo(() => {
    if (ordered.length === 0) return '';
    const w = 600;
    const h = 160;
    const padX = 28;
    const padY = 16;
    return ordered
      .map((a, idx) => {
        const x =
          ordered.length === 1
            ? w / 2
            : padX + (idx / (ordered.length - 1)) * (w - padX * 2);
        const clamped = Math.max(-25, Math.min(100, a.netScore));
        const y = h - padY - ((clamped + 25) / 125) * (h - padY * 2);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  }, [ordered]);

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] p-5">
        <div className="flex items-center gap-2 text-[var(--navy)]">
          <BarChart3 className="h-5 w-5" />
          <h1 className="font-editorial text-2xl font-bold">Lifetime Performance Analytics</h1>
        </div>
        <p className="mt-1 text-sm text-[var(--ink-soft)]">
          All completed mock test scores, topic accuracy, and score trajectory saved locally on
          your device.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {tierSummary.map((ts) => (
            <div
              key={ts.tier}
              className="rounded border border-[var(--rule)] bg-[var(--paper)] p-4"
            >
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                {ts.tier} Tier
              </div>
              <div className="font-data mt-1 text-xl font-bold text-[var(--navy)]">
                {ts.count} {ts.count === 1 ? 'Attempt' : 'Attempts'}
              </div>
              <div className="mt-1 text-xs text-[var(--ink-soft)]">
                Best: <strong>{ts.best !== null ? `${ts.best}/100` : '—'}</strong> · Avg:{' '}
                <strong>{ts.avg !== null ? `${ts.avg}/100` : '—'}</strong>
              </div>
            </div>
          ))}
        </div>
      </div>

      {attempts.length === 0 ? (
        <div className="rounded-lg border border-[var(--rule)] bg-[var(--card)] p-10 text-center text-sm text-[var(--ink-muted)]">
          Complete at least one mock test to populate your score trajectory and cumulative topic
          diagnostics.
        </div>
      ) : (
        <>
          {/* Inline Offline SVG Score Trajectory */}
          <div className="rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] p-5">
            <h2 className="text-sm font-bold uppercase tracking-wide text-[var(--navy)]">
              Net Score Trajectory Across Attempts ({ordered.length})
            </h2>
            <div className="mt-3 overflow-x-auto">
              <svg
                viewBox="0 0 600 180"
                className="h-44 w-full min-w-[360px]"
                role="img"
                aria-label="Score trajectory chart"
              >
                <line x1="28" y1="16" x2="572" y2="16" stroke="#ded8ca" strokeDasharray="3 3" />
                <line x1="28" y1="68" x2="572" y2="68" stroke="#ded8ca" strokeDasharray="3 3" />
                <line x1="28" y1="120" x2="572" y2="120" stroke="#ded8ca" strokeDasharray="3 3" />
                <text x="4" y="20" fontSize="10" fill="#68707d">
                  100
                </text>
                <text x="8" y="72" fontSize="10" fill="#68707d">
                  50
                </text>
                <text x="14" y="124" fontSize="10" fill="#68707d">
                  0
                </text>
                {ordered.length > 1 && (
                  <polyline
                    fill="none"
                    stroke="#1b365d"
                    strokeWidth="2.5"
                    points={chartPoints}
                  />
                )}
                {ordered.map((a, idx) => {
                  const x =
                    ordered.length === 1
                      ? 300
                      : 28 + (idx / (ordered.length - 1)) * 544;
                  const clamped = Math.max(-25, Math.min(100, a.netScore));
                  const y = 160 - 16 - ((clamped + 25) / 125) * (160 - 32);
                  return (
                    <g key={a.id}>
                      <circle cx={x} cy={y} r="4.5" fill="#155e42" stroke="#fff" strokeWidth="1.5" />
                      <text x={x} y={y - 8} textAnchor="middle" fontSize="10" fill="#14181f">
                        {a.netScore}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {/* Attempt History */}
            <div className="rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] p-5">
              <h2 className="text-sm font-bold uppercase tracking-wide text-[var(--navy)]">
                Saved Exam Records ({attempts.length})
              </h2>
              <div className="mt-3 divide-y divide-[var(--rule)]">
                {attempts.map((a) => (
                  <div
                    key={a.id}
                    className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
                  >
                    <div>
                      <div className="font-semibold text-[var(--ink)]">{a.title}</div>
                      <div className="font-data text-xs text-[var(--ink-muted)]">
                        Net {a.netScore}/100 · Acc {a.accuracyPct}% ·{' '}
                        {new Date(a.completedAt).toLocaleDateString()}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenAttempt(a)}
                      className="min-h-[38px] rounded border border-[var(--navy)] bg-white px-3 text-xs font-semibold text-[var(--navy)] hover:bg-[var(--navy)] hover:text-white"
                    >
                      Open Review
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Weakest Cumulative Topics */}
            <div className="rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] p-5">
              <h2 className="text-sm font-bold uppercase tracking-wide text-[var(--navy)]">
                Weakest Syllabus Topics Across All Tests
              </h2>
              <div className="mt-3 space-y-2.5">
                {cumulativeTopics.slice(0, 8).map((t) => (
                  <div
                    key={t.topic}
                    className="flex items-center justify-between gap-3 rounded border border-[var(--rule)] bg-[var(--paper)] px-3 py-2.5 text-xs"
                  >
                    <div>
                      <div className="font-semibold text-[var(--ink)]">{t.topic}</div>
                      <div className="font-data text-[var(--ink-muted)]">
                        {t.c}/{t.att} correct ({t.acc}%)
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onPracticeTopic(t.topic)}
                      className="min-h-[36px] shrink-0 rounded border border-[var(--navy)] bg-white px-3 font-semibold text-[var(--navy)] hover:bg-[var(--navy)] hover:text-white"
                    >
                      Drill Topic
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

interface BackupAndSettingsViewProps {
  progress: UserProgress;
  audit: AuditReport;
  canInstall: boolean;
  isInstalled: boolean;
  onUpdateDefaultNeg: (val: boolean) => void;
  onDownloadOfflineHtml: () => void;
  onOpenInstallModal: () => void;
  onImportJson: (txt: string) => { ok: boolean; message: string };
  onClearAll: () => void;
}

export function BackupAndSettingsView({
  progress,
  audit,
  canInstall,
  isInstalled,
  onUpdateDefaultNeg,
  onDownloadOfflineHtml,
  onOpenInstallModal,
  onImportJson,
  onClearAll,
}: BackupAndSettingsViewProps) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `jkssb-constable-records-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setFeedback({ ok: true, text: 'JSON progress backup downloaded.' });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = onImportJson(String(reader.result ?? ''));
      setFeedback({ ok: res.ok, text: res.message });
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      {/* Offline App & Portable Download */}
      <div className="rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] p-5">
        <h1 className="font-editorial text-2xl font-bold text-[var(--navy)]">
          Offline App, Settings &amp; Records Backup
        </h1>
        <p className="mt-1 text-sm text-[var(--ink-soft)]">
          All attempts, active paused exams, drills, and bookmarks save automatically in your
          browser&apos;s local storage without internet.
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onOpenInstallModal}
            className="inline-flex min-h-[44px] items-center gap-2 rounded bg-[var(--navy)] px-4 text-sm font-semibold text-white"
          >
            <Download className="h-4 w-4" />
            {isInstalled ? 'Phone App Installed (Guide)' : canInstall ? 'Install App on Phone' : 'Mobile Install Guide'}
          </button>

          <button
            type="button"
            onClick={() => {
              onDownloadOfflineHtml();
              setFeedback({
                ok: true,
                text: 'Portable single-file offline app downloaded (JKSSB-Constable-CBT-Offline.html).',
              });
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded border border-[var(--emerald)] bg-[var(--emerald)] px-4 text-sm font-semibold text-white"
          >
            <HardDriveDownload className="h-4 w-4" />
            Download Offline Single .HTML App
          </button>
        </div>
      </div>

      {/* Exam Marking Setting */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] p-5">
        <div>
          <h2 className="text-sm font-bold text-[var(--ink)]">
            Default Negative Marking (-0.25 per wrong answer)
          </h2>
          <p className="text-xs text-[var(--ink-muted)]">
            Sets the default scoring mode on test briefings.
          </p>
        </div>
        <div className="flex rounded border border-[var(--rule-strong)] bg-[var(--paper)] p-0.5">
          <button
            type="button"
            onClick={() => onUpdateDefaultNeg(true)}
            className={`min-h-[38px] rounded px-3 text-xs font-semibold ${
              progress.settings.defaultNegativeMarking
                ? 'bg-[var(--navy)] text-white'
                : 'text-[var(--ink-soft)]'
            }`}
          >
            -0.25 On
          </button>
          <button
            type="button"
            onClick={() => onUpdateDefaultNeg(false)}
            className={`min-h-[38px] rounded px-3 text-xs font-semibold ${
              !progress.settings.defaultNegativeMarking
                ? 'bg-[var(--navy)] text-white'
                : 'text-[var(--ink-soft)]'
            }`}
          >
            Off
          </button>
        </div>
      </div>

      {/* JSON Export / Import / Reset */}
      <div className="rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] p-5">
        <h2 className="text-sm font-bold uppercase tracking-wide text-[var(--navy)]">
          Device Records Transfer &amp; Storage
        </h2>
        <p className="mt-1 text-xs text-[var(--ink-muted)]">
          Stored locally: {progress.attempts.length} mock test(s), {progress.bookmarks.length}{' '}
          bookmark(s), {progress.drillHistory.length} drill session(s).
        </p>

        <div className="mt-4 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex min-h-[44px] items-center gap-2 rounded border border-[var(--navy)] bg-white px-4 text-xs font-semibold text-[var(--navy)] hover:bg-[var(--navy-bg)]"
          >
            <Download className="h-4 w-4" />
            Export JSON Backup
          </button>

          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded border border-[var(--rule-strong)] bg-white px-4 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--paper-alt)]"
          >
            <Upload className="h-4 w-4" />
            Import JSON Backup
          </button>
          <input
            ref={fileRef}
            type="file"
            accept=".json,application/json"
            onChange={handleFileChange}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => setConfirmClear(true)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded border border-[var(--crimson)] bg-[var(--crimson-bg)] px-4 text-xs font-semibold text-[var(--crimson)]"
          >
            <Trash2 className="h-4 w-4" />
            Reset All Records
          </button>
        </div>

        {feedback && (
          <p
            className={`mt-3 rounded border px-3 py-2 text-xs font-medium ${
              feedback.ok
                ? 'border-[var(--emerald)] bg-[var(--emerald-bg)] text-[var(--emerald)]'
                : 'border-[var(--crimson)] bg-[var(--crimson-bg)] text-[var(--crimson)]'
            }`}
          >
            {feedback.text}
          </p>
        )}
      </div>

      {/* Zero-Repetition Question Bank Verification */}
      <div className="rounded-lg border border-[var(--rule)] bg-[var(--paper-alt)] p-4 text-xs text-[var(--ink-soft)]">
        <div className="flex items-center gap-2 font-bold text-[var(--emerald)]">
          <ShieldCheck className="h-4 w-4" />
          3,000-MCQ Zero-Repetition Bank Audit:{' '}
          {audit.passed ? 'VERIFIED PASS' : `${audit.errors.length} Issues`}
        </div>
        <div className="font-data mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="inline-flex items-center gap-1">
            <CheckCircle2 className="h-3.5 w-3.5 text-[var(--emerald)]" />
            Papers: {audit.totalTests}/30
          </span>
          <span>Total MCQs: {audit.totalQuestions}</span>
          <span>Unique Stems: {audit.uniqueStems}/3000</span>
        </div>
      </div>

      {confirmClear && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-sm rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] p-5 shadow-xl">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--crimson)]" />
              <div>
                <h3 className="font-editorial text-lg font-bold text-[var(--navy)]">
                  Clear All Saved Records?
                </h3>
                <p className="mt-1 text-xs text-[var(--ink-soft)]">
                  This permanently removes your attempt history, paused test, drills, and
                  bookmarks from this device. Export a JSON backup first if needed.
                </p>
              </div>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="min-h-[40px] rounded border border-[var(--rule-strong)] px-3 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onClearAll();
                  setConfirmClear(false);
                  setFeedback({ ok: true, text: 'All local exam records cleared.' });
                }}
                className="min-h-[40px] rounded bg-[var(--crimson)] px-4 text-xs font-semibold text-white"
              >
                Confirm Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
