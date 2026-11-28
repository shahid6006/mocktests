import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  MinusCircle,
  RotateCcw,
  Target,
  XCircle,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  type AttemptRecord,
  type Question,
  SECTIONS,
  type SectionId,
  type TestPaper,
} from '../engine/types';

interface ResultAnalyticsViewProps {
  paper: TestPaper;
  attempt: AttemptRecord;
  bookmarks: string[];
  onToggleBookmark: (qId: string) => void;
  onPracticeTopic: (topic: string) => void;
  onRetakeTest: () => void;
  onBackHome: () => void;
}

type StatusFilter = 'all' | 'incorrect' | 'unattempted' | 'marked' | 'correct';

function getReadinessBand(score: number): { label: string; color: string; advice: string } {
  if (score >= 82) {
    return {
      label: 'Merit Top-Tier Readiness',
      color: 'text-[var(--emerald)]',
      advice: 'Strong selection-grade control. Drill remaining minor blind spots to stay above 85.',
    };
  }
  if (score >= 65) {
    return {
      label: 'Competitive Cut-Off Zone',
      color: 'text-[var(--navy)]',
      advice: 'Solid baseline. Trim negative-marking guesses and drill your two weakest topics.',
    };
  }
  if (score >= 45) {
    return {
      label: 'Developing / Borderline Band',
      color: 'text-[var(--amber)]',
      advice: 'Focus on accuracy before attempt volume; review every wrong answer below carefully.',
    };
  }
  return {
    label: 'Foundation Building Stage',
    color: 'text-[var(--crimson)]',
    advice: 'Use targeted Weak-Area Drills section by section before attempting the next full paper.',
  };
}

export function ResultAnalyticsView({
  paper,
  attempt,
  bookmarks,
  onToggleBookmark,
  onPracticeTopic,
  onRetakeTest,
  onBackHome,
}: ResultAnalyticsViewProps) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [secFilter, setSecFilter] = useState<'all' | SectionId>('all');

  const band = getReadinessBand(attempt.netScore);

  const avgTimePerQ = useMemo(() => {
    const attempted = attempt.correctCount + attempt.wrongCount;
    if (attempted === 0) return '0s';
    return `${Math.round(attempt.durationSec / attempted)}s`;
  }, [attempt]);

  const sectionStats = useMemo(() => {
    return SECTIONS.map((sec) => {
      let c = 0;
      let w = 0;
      let sk = 0;
      let time = 0;
      for (let i = sec.start; i < sec.start + sec.count; i++) {
        const q = paper.questions[i];
        const chosen = attempt.answers[i];
        time += attempt.timeSpent[i] ?? 0;
        if (chosen === undefined) sk++;
        else if (chosen === q.ans) c++;
        else w++;
      }
      const att = c + w;
      const net = Number((c - (attempt.negativeMarking ? w * 0.25 : 0)).toFixed(2));
      const acc = att > 0 ? Math.round((c / att) * 100) : 0;
      return { ...sec, c, w, sk, net, acc, time };
    });
  }, [paper, attempt]);

  const topicStats = useMemo(() => {
    const map = new Map<string, { topic: string; c: number; w: number; sk: number }>();
    paper.questions.forEach((q, idx) => {
      const cur = map.get(q.sub) ?? { topic: q.sub, c: 0, w: 0, sk: 0 };
      const chosen = attempt.answers[idx];
      if (chosen === undefined) cur.sk++;
      else if (chosen === q.ans) cur.c++;
      else cur.w++;
      map.set(q.sub, cur);
    });
    return Array.from(map.values())
      .map((item) => {
        const total = item.c + item.w + item.sk;
        const pct = total > 0 ? Math.round((item.c / total) * 100) : 0;
        return { ...item, total, pct };
      })
      .sort((a, b) => a.pct - b.pct || b.w - a.w);
  }, [paper, attempt]);

  const typeStats = useMemo(() => {
    const map = new Map<string, { qType: string; total: number; c: number; w: number }>();
    paper.questions.forEach((q, idx) => {
      const cur = map.get(q.qType) ?? { qType: q.qType, total: 0, c: 0, w: 0 };
      cur.total++;
      const chosen = attempt.answers[idx];
      if (chosen === q.ans) cur.c++;
      else if (chosen !== undefined) cur.w++;
      map.set(q.qType, cur);
    });
    return Array.from(map.values());
  }, [paper, attempt]);

  const weakestTopics = topicStats.slice(0, 3);

  const filteredQuestions = useMemo(() => {
    const list: Array<{ q: Question; idx: number; chosen: number | undefined }> = [];
    paper.questions.forEach((q, idx) => {
      if (secFilter !== 'all' && q.sec !== secFilter) return;
      const chosen = attempt.answers[idx];
      const isMarked = !!attempt.marked[idx];
      if (statusFilter === 'correct' && chosen !== q.ans) return;
      if (statusFilter === 'incorrect' && (chosen === undefined || chosen === q.ans)) return;
      if (statusFilter === 'unattempted' && chosen !== undefined) return;
      if (statusFilter === 'marked' && !isMarked) return;
      list.push({ q, idx, chosen });
    });
    return list;
  }, [paper, attempt, statusFilter, secFilter]);

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] p-4 sm:p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            Post-Test Diagnostic Report · {new Date(attempt.completedAt).toLocaleString()}
          </p>
          <h1 className="font-editorial mt-0.5 text-2xl font-bold text-[var(--navy)]">
            {attempt.title}
          </h1>
          <p className={`mt-1 text-sm font-semibold ${band.color}`}>
            {band.label} — <span className="font-normal text-[var(--ink-soft)]">{band.advice}</span>
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded border border-[var(--rule-strong)] bg-white px-4 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--paper-alt)]"
          >
            <ArrowLeft className="h-4 w-4" />
            Portal Home
          </button>
          <button
            type="button"
            onClick={onRetakeTest}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded bg-[var(--navy)] px-4 text-xs font-semibold text-white hover:opacity-95"
          >
            <RotateCcw className="h-4 w-4" />
            Retake Test
          </button>
        </div>
      </div>

      {/* 5 Headline KPI Metrics */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        <div className="rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] p-4">
          <div className="text-xs text-[var(--ink-muted)]">Net Score</div>
          <div className="font-data mt-1 text-2xl font-bold text-[var(--navy)]">
            {attempt.netScore} <span className="text-sm font-normal text-[var(--ink-muted)]">/ 100</span>
          </div>
        </div>
        <div className="rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] p-4">
          <div className="text-xs text-[var(--ink-muted)]">Accuracy</div>
          <div className="font-data mt-1 text-2xl font-bold text-[var(--emerald)]">
            {attempt.accuracyPct}%
          </div>
        </div>
        <div className="rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] p-4">
          <div className="text-xs text-[var(--ink-muted)]">Correct / Wrong / Skip</div>
          <div className="font-data mt-1 text-lg font-bold text-[var(--ink)]">
            <span className="text-[var(--emerald)]">{attempt.correctCount}</span> /{' '}
            <span className="text-[var(--crimson)]">{attempt.wrongCount}</span> /{' '}
            <span className="text-[var(--ink-muted)]">{attempt.skippedCount}</span>
          </div>
        </div>
        <div className="rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] p-4">
          <div className="text-xs text-[var(--ink-muted)]">Negative Marks Lost</div>
          <div className="font-data mt-1 text-2xl font-bold text-[var(--crimson)]">
            -{attempt.negativeLost}
          </div>
        </div>
        <div className="rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] p-4">
          <div className="text-xs text-[var(--ink-muted)]">Avg Pace / Attempted Q</div>
          <div className="font-data mt-1 text-2xl font-bold text-[var(--ink)]">{avgTimePerQ}</div>
        </div>
      </div>

      {/* Section Breakdown + Weakest Topics */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] p-5 lg:col-span-2">
          <h2 className="text-sm font-bold uppercase tracking-wide text-[var(--navy)]">
            Section-Wise Performance Breakdown
          </h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--rule-strong)] bg-[var(--paper-alt)] text-xs uppercase text-[var(--ink-soft)]">
                  <th className="px-3 py-2">Section</th>
                  <th className="px-3 py-2 text-right">Net</th>
                  <th className="px-3 py-2 text-right">Correct</th>
                  <th className="px-3 py-2 text-right">Wrong</th>
                  <th className="px-3 py-2 text-right">Accuracy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--rule)]">
                {sectionStats.map((s) => (
                  <tr key={s.id}>
                    <td className="px-3 py-2.5 font-medium text-[var(--ink)]">{s.name}</td>
                    <td className="font-data px-3 py-2.5 text-right font-bold text-[var(--navy)]">
                      {s.net}/{s.count}
                    </td>
                    <td className="font-data px-3 py-2.5 text-right text-[var(--emerald)]">
                      {s.c}
                    </td>
                    <td className="font-data px-3 py-2.5 text-right text-[var(--crimson)]">
                      {s.w}
                    </td>
                    <td className="font-data px-3 py-2.5 text-right font-semibold">{s.acc}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="mt-5 text-xs font-bold uppercase tracking-wide text-[var(--ink-muted)]">
            Question-Format Accuracy
          </h3>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {typeStats.map((t) => {
              const att = t.c + t.w;
              const acc = att > 0 ? Math.round((t.c / att) * 100) : 0;
              return (
                <div
                  key={t.qType}
                  className="rounded border border-[var(--rule)] bg-[var(--paper)] px-3 py-2 text-xs"
                >
                  <div className="font-semibold text-[var(--ink)]">{t.qType}</div>
                  <div className="font-data mt-0.5 text-[var(--ink-soft)]">
                    {t.c}/{t.total} · {acc}% acc
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Weakest Syllabus Topics Highlight */}
        <div className="rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] p-5">
          <div className="flex items-center gap-2 text-[var(--crimson)]">
            <Target className="h-4 w-4" />
            <h2 className="text-sm font-bold uppercase tracking-wide">
              Weakest Syllabus Topics
            </h2>
          </div>
          <p className="mt-1 text-xs text-[var(--ink-muted)]">
            Topics with lowest accuracy in this mock test. Launch an instant drill to fix gaps.
          </p>

          <div className="mt-3 space-y-2.5">
            {weakestTopics.map((t) => (
              <div
                key={t.topic}
                className="rounded border border-[var(--rule)] bg-[var(--paper)] p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[var(--ink)]">{t.topic}</span>
                  <span className="font-data text-xs font-bold text-[var(--crimson)]">
                    {t.c}/{t.total} ({t.pct}%)
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded bg-[var(--rule)]">
                  <div
                    className="h-full bg-[var(--crimson)]"
                    style={{ width: `${Math.max(4, t.pct)}%` }}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => onPracticeTopic(t.topic)}
                  className="mt-2.5 w-full min-h-[38px] rounded border border-[var(--navy)] bg-white px-3 text-xs font-semibold text-[var(--navy)] hover:bg-[var(--navy)] hover:text-white"
                >
                  Drill {t.topic}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Solution Review Explorer */}
      <div className="rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--rule)] pb-4">
          <div>
            <h2 className="font-editorial text-xl font-bold text-[var(--navy)]">
              Full Solution &amp; Explanation Review
            </h2>
            <p className="text-xs text-[var(--ink-muted)]">
              Showing {filteredQuestions.length} of 100 questions
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                ['all', 'All (100)'],
                ['incorrect', `Wrong (${attempt.wrongCount})`],
                ['unattempted', `Skipped (${attempt.skippedCount})`],
                ['correct', `Correct (${attempt.correctCount})`],
                ['marked', 'Marked'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setStatusFilter(key)}
                className={`min-h-[38px] rounded border px-3 text-xs font-semibold ${
                  statusFilter === key
                    ? 'border-[var(--navy)] bg-[var(--navy)] text-white'
                    : 'border-[var(--rule)] bg-[var(--paper)] text-[var(--ink-soft)]'
                }`}
              >
                {label}
              </button>
            ))}

            <select
              value={secFilter}
              onChange={(e) => setSecFilter(e.target.value as 'all' | SectionId)}
              aria-label="Filter review by section"
              className="min-h-[38px] rounded border border-[var(--rule-strong)] bg-white px-2.5 text-xs font-semibold text-[var(--ink)]"
            >
              <option value="all">All Sections</option>
              {SECTIONS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 space-y-4">
          {filteredQuestions.length === 0 ? (
            <p className="py-6 text-center text-sm text-[var(--ink-muted)]">
              No questions match this filter combination.
            </p>
          ) : (
            filteredQuestions.map(({ q, idx, chosen }) => {
              const isCorrect = chosen === q.ans;
              const isSkipped = chosen === undefined;
              const isBookmarked = bookmarks.includes(q.id);
              return (
                <div
                  key={q.id}
                  className="rounded-md border border-[var(--rule)] bg-[var(--paper)] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] pb-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-data font-bold text-[var(--navy)]">Q{idx + 1}</span>
                      <span className="text-[var(--ink-muted)]">·</span>
                      <span className="font-semibold text-[var(--ink-soft)]">{q.sub}</span>
                      <span className="text-[var(--ink-muted)]">·</span>
                      <span className="text-[var(--ink-muted)]">{q.qType}</span>
                      <span className="text-[var(--ink-muted)]">·</span>
                      {isSkipped ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-[var(--ink-muted)]">
                          <MinusCircle className="h-3.5 w-3.5" /> Unattempted (0.00)
                        </span>
                      ) : isCorrect ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-[var(--emerald)]">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Correct (+1.00)
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-semibold text-[var(--crimson)]">
                          <XCircle className="h-3.5 w-3.5" /> Incorrect (
                          {attempt.negativeMarking ? '-0.25' : '0.00'})
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleBookmark(q.id)}
                      className={`inline-flex min-h-[34px] items-center gap-1 rounded border px-2.5 text-xs font-semibold ${
                        isBookmarked
                          ? 'border-[var(--amber)] bg-[var(--amber-bg)] text-[var(--amber)]'
                          : 'border-[var(--rule)] bg-white text-[var(--ink-soft)]'
                      }`}
                    >
                      <Bookmark
                        className="h-3.5 w-3.5"
                        fill={isBookmarked ? 'currentColor' : 'none'}
                      />
                      {isBookmarked ? 'Saved' : 'Bookmark'}
                    </button>
                  </div>

                  <div
                    className="q-rich mt-3 text-[15px] text-[var(--ink)]"
                    dangerouslySetInnerHTML={{ __html: q.stem }}
                  />

                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {q.opts.map((o, oi) => {
                      const right = oi === q.ans;
                      const pickedWrong = oi === chosen && !right;
                      return (
                        <div
                          key={oi}
                          className={`rounded border px-3 py-2 text-sm ${
                            right
                              ? 'border-[var(--emerald)] bg-[var(--emerald-bg)] font-semibold text-[var(--emerald)]'
                              : pickedWrong
                                ? 'border-[var(--crimson)] bg-[var(--crimson-bg)] text-[var(--crimson)]'
                                : 'border-[var(--rule)] bg-white text-[var(--ink-soft)]'
                          }`}
                        >
                          <strong className="font-data mr-1.5">{'ABCD'[oi]}.</strong>
                          {o}
                        </div>
                      );
                    })}
                  </div>

                  <div
                    className="mt-3 rounded border border-[var(--rule)] bg-white px-3.5 py-2.5 text-xs leading-relaxed text-[var(--ink-soft)]"
                    dangerouslySetInnerHTML={{ __html: q.exp }}
                  />
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
