import {
  AlertTriangle,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eraser,
  Flag,
  LayoutGrid,
  PauseCircle,
  Play,
  Send,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  type AttemptRecord,
  type ExamSession,
  SECTIONS,
  type TestPaper,
  TIER_META,
} from '../engine/types';

interface BriefingViewProps {
  paper: TestPaper;
  defaultNegativeMarking: boolean;
  onStart: (negativeMarking: boolean) => void;
  onCancel: () => void;
}

export function BriefingView({
  paper,
  defaultNegativeMarking,
  onStart,
  onCancel,
}: BriefingViewProps) {
  const [negMarking, setNegMarking] = useState<boolean>(defaultNegativeMarking);
  const meta = TIER_META[paper.tier];

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--crimson)]">
          Pre-Exam Workstation Briefing · {meta.badge}
        </p>
        <h1 className="font-editorial mt-1 text-2xl font-bold text-[var(--navy)] sm:text-3xl">
          {paper.title}
        </h1>
        <p className="mt-1 text-sm text-[var(--ink-soft)]">{meta.subtitle}</p>

        <div className="mt-5 grid grid-cols-2 gap-3 border-y border-[var(--rule)] py-4 sm:grid-cols-4">
          <div>
            <div className="text-xs text-[var(--ink-muted)]">Total Questions</div>
            <div className="font-data text-lg font-bold text-[var(--ink)]">100 MCQs</div>
          </div>
          <div>
            <div className="text-xs text-[var(--ink-muted)]">Duration</div>
            <div className="font-data text-lg font-bold text-[var(--ink)]">120:00 Mins</div>
          </div>
          <div>
            <div className="text-xs text-[var(--ink-muted)]">Correct Mark</div>
            <div className="font-data text-lg font-bold text-[var(--emerald)]">+1.00</div>
          </div>
          <div>
            <div className="text-xs text-[var(--ink-muted)]">Wrong Penalty</div>
            <div className="font-data text-lg font-bold text-[var(--crimson)]">
              {negMarking ? '-0.25' : '0.00 (Off)'}
            </div>
          </div>
        </div>

        <div className="mt-5">
          <h2 className="text-sm font-bold uppercase tracking-wide text-[var(--navy)]">
            Exact JKSSB Constable Section Blueprint
          </h2>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--rule-strong)] bg-[var(--paper-alt)] text-xs uppercase text-[var(--ink-soft)]">
                  <th className="px-3 py-2">Section</th>
                  <th className="px-3 py-2 text-right">Questions</th>
                  <th className="px-3 py-2 text-right">Range</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--rule)]">
                {SECTIONS.map((s) => (
                  <tr key={s.id}>
                    <td className="px-3 py-2 font-medium text-[var(--ink)]">{s.name}</td>
                    <td className="font-data px-3 py-2 text-right font-semibold">{s.count}</td>
                    <td className="font-data px-3 py-2 text-right text-[var(--ink-muted)]">
                      Q{s.start + 1}–Q{s.start + s.count}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 rounded-md border border-[var(--rule)] bg-[var(--paper)] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-sm font-semibold text-[var(--ink)]">
              Negative Marking Rule (-0.25 per wrong answer)
            </div>
            <div className="text-xs text-[var(--ink-muted)]">
              Official JKSSB CBT pattern deducts 0.25 marks for each incorrect attempt.
            </div>
          </div>
          <div className="flex rounded border border-[var(--rule-strong)] bg-white p-0.5">
            <button
              type="button"
              onClick={() => setNegMarking(true)}
              className={`min-h-[38px] rounded px-3 text-xs font-semibold ${
                negMarking ? 'bg-[var(--navy)] text-white' : 'text-[var(--ink-soft)]'
              }`}
            >
              -0.25 Active
            </button>
            <button
              type="button"
              onClick={() => setNegMarking(false)}
              className={`min-h-[38px] rounded px-3 text-xs font-semibold ${
                !negMarking ? 'bg-[var(--navy)] text-white' : 'text-[var(--ink-soft)]'
              }`}
            >
              Practice (0)
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[44px] rounded border border-[var(--rule-strong)] bg-white px-5 py-2 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--paper-alt)]"
          >
            Back to Portal
          </button>
          <button
            type="button"
            onClick={() => onStart(negMarking)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded bg-[var(--navy)] px-6 py-2.5 text-sm font-semibold text-white hover:opacity-95"
          >
            <Play className="h-4 w-4" />
            Begin 120-Min CBT Exam
          </button>
        </div>
      </div>
    </div>
  );
}

interface ActiveExamViewProps {
  paper: TestPaper;
  session: ExamSession;
  bookmarks: string[];
  onUpdateSession: (next: ExamSession) => void;
  onTickSession: () => void;
  onToggleBookmark: (qId: string) => void;
  onFinishAttempt: (attempt: AttemptRecord) => void;
  onSaveAndExit: () => void;
}

function formatClock(sec: number): string {
  const s = Math.max(0, sec);
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function ActiveExamView({
  paper,
  session,
  bookmarks,
  onUpdateSession,
  onTickSession,
  onToggleBookmark,
  onFinishAttempt,
  onSaveAndExit,
}: ActiveExamViewProps) {
  const [omrOpen, setOmrOpen] = useState(false);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const submittedRef = useRef(false);

  const curQ = paper.questions[session.curIdx];
  const isBookmarked = bookmarks.includes(curQ.id);

  useEffect(() => {
    const id = window.setInterval(() => {
      onTickSession();
    }, 1000);
    return () => window.clearInterval(id);
  }, [onTickSession]);

  useEffect(() => {
    if (session.remainingSec <= 0 && !submittedRef.current) {
      submittedRef.current = true;
      finalizeAndSubmit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.remainingSec]);

  const counts = useMemo(() => {
    let answered = 0;
    let marked = 0;
    let answeredAndMarked = 0;
    let notVisited = 0;
    let notAnswered = 0;
    for (let i = 0; i < 100; i++) {
      const hasAns = session.answers[i] !== undefined;
      const isMrk = !!session.marked[i];
      const isVis = !!session.visited[i];
      if (hasAns && isMrk) answeredAndMarked++;
      else if (hasAns) answered++;
      else if (isMrk) marked++;
      else if (!isVis) notVisited++;
      else notAnswered++;
    }
    return { answered, marked, answeredAndMarked, notVisited, notAnswered };
  }, [session.answers, session.marked, session.visited]);

  function finalizeAndSubmit() {
    let correctCount = 0;
    let wrongCount = 0;
    let skippedCount = 0;
    paper.questions.forEach((q, idx) => {
      const chosen = session.answers[idx];
      if (chosen === undefined) skippedCount++;
      else if (chosen === q.ans) correctCount++;
      else wrongCount++;
    });
    const negativeLost = session.negativeMarking ? Number((wrongCount * 0.25).toFixed(2)) : 0;
    const netScore = Number((correctCount - negativeLost).toFixed(2));
    const attempted = correctCount + wrongCount;
    const accuracyPct = attempted > 0 ? Number(((correctCount / attempted) * 100).toFixed(1)) : 0;

    onFinishAttempt({
      id: `att-${Date.now()}`,
      testId: paper.id,
      tier: paper.tier,
      testNum: paper.testNum,
      title: paper.title,
      completedAt: Date.now(),
      durationSec: Math.max(1, 7200 - session.remainingSec),
      negativeMarking: session.negativeMarking,
      netScore,
      correctCount,
      wrongCount,
      skippedCount,
      negativeLost,
      accuracyPct,
      answers: session.answers,
      marked: session.marked,
      timeSpent: session.timeSpent,
    });
  }

  const jumpTo = (idx: number) => {
    onUpdateSession({
      ...session,
      curIdx: idx,
      visited: { ...session.visited, [idx]: true },
    });
    setOmrOpen(false);
  };

  const selectOption = (optIdx: number) => {
    onUpdateSession({
      ...session,
      answers: { ...session.answers, [session.curIdx]: optIdx },
      visited: { ...session.visited, [session.curIdx]: true },
    });
  };

  const clearResponse = () => {
    const nextAns = { ...session.answers };
    delete nextAns[session.curIdx];
    const nextMrk = { ...session.marked };
    delete nextMrk[session.curIdx];
    onUpdateSession({ ...session, answers: nextAns, marked: nextMrk });
  };

  const markForReviewAndNext = () => {
    const nextIdx = (session.curIdx + 1) % 100;
    onUpdateSession({
      ...session,
      marked: { ...session.marked, [session.curIdx]: true },
      curIdx: nextIdx,
      visited: { ...session.visited, [nextIdx]: true },
    });
  };

  const saveAndNext = () => {
    const nextMrk = { ...session.marked };
    if (session.answers[session.curIdx] !== undefined) {
      delete nextMrk[session.curIdx];
    }
    const nextIdx = (session.curIdx + 1) % 100;
    onUpdateSession({
      ...session,
      marked: nextMrk,
      curIdx: nextIdx,
      visited: { ...session.visited, [nextIdx]: true },
    });
  };

  const goPrev = () => {
    const prevIdx = (session.curIdx + 99) % 100;
    jumpTo(prevIdx);
  };

  const lowTime = session.remainingSec < 300;

  const renderPaletteGrid = () => (
    <div>
      <div className="grid grid-cols-2 gap-1.5 text-xs text-[var(--ink-soft)]">
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm bg-[var(--emerald)]" /> Answered ({counts.answered})
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm bg-[var(--amber)]" /> Review ({counts.marked})
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm bg-[var(--violet)]" /> Ans+Rev ({counts.answeredAndMarked})
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm border border-[var(--rule-strong)] bg-white" /> Unvisited ({counts.notVisited})
        </div>
      </div>

      <div className="mt-3 grid grid-cols-5 gap-1.5">
        {paper.questions.map((q, i) => {
          const hasAns = session.answers[i] !== undefined;
          const isMrk = !!session.marked[i];
          const isVis = !!session.visited[i];
          const isCur = i === session.curIdx;
          let cls = 'border-[var(--rule)] bg-white text-[var(--ink-soft)]';
          if (hasAns && isMrk) cls = 'border-[var(--violet)] bg-[var(--violet)] text-white';
          else if (hasAns) cls = 'border-[var(--emerald)] bg-[var(--emerald)] text-white';
          else if (isMrk) cls = 'border-[var(--amber)] bg-[var(--amber)] text-white';
          else if (isVis) cls = 'border-[var(--crimson)] bg-[var(--crimson-bg)] text-[var(--crimson)]';

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => jumpTo(i)}
              className={`font-data h-9 rounded border text-xs font-bold transition-colors ${cls} ${
                isCur ? 'ring-2 ring-[var(--navy)] ring-offset-1' : ''
              }`}
              aria-label={`Jump to question ${i + 1}`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      {/* Compact CBT Control Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] px-4 py-3">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            {paper.title} · {session.negativeMarking ? '+1 / -0.25' : '+1 / No Neg'}
          </div>
          <div className="mt-0.5 text-xs text-[var(--ink-soft)]">
            Answered: <strong className="font-data">{counts.answered + counts.answeredAndMarked}/100</strong>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className={`font-data flex items-center gap-1.5 rounded border px-3 py-1.5 text-base font-bold ${
              lowTime
                ? 'border-[var(--crimson)] bg-[var(--crimson-bg)] text-[var(--crimson)]'
                : 'border-[var(--navy)] bg-[var(--navy-bg)] text-[var(--navy)]'
            }`}
          >
            <Clock className="h-4 w-4" />
            {formatClock(session.remainingSec)}
          </div>

          <button
            type="button"
            onClick={() => setOmrOpen(true)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded border border-[var(--rule-strong)] bg-white px-3 text-xs font-semibold text-[var(--ink)] lg:hidden"
          >
            <LayoutGrid className="h-4 w-4" />
            OMR Grid
          </button>

          <button
            type="button"
            onClick={onSaveAndExit}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded border border-[var(--rule-strong)] bg-white px-3 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--paper-alt)]"
          >
            <PauseCircle className="h-4 w-4" />
            Pause &amp; Exit
          </button>

          <button
            type="button"
            onClick={() => setConfirmSubmit(true)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded bg-[var(--crimson)] px-4 text-xs font-semibold text-white hover:opacity-95"
          >
            <Send className="h-3.5 w-3.5" />
            Submit Exam
          </button>
        </div>
      </div>

      {/* Section Jump Tabs */}
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {SECTIONS.map((sec) => {
          const isActive = curQ.sec === sec.id;
          let secAns = 0;
          for (let i = sec.start; i < sec.start + sec.count; i++) {
            if (session.answers[i] !== undefined) secAns++;
          }
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => jumpTo(sec.start)}
              className={`min-h-[40px] shrink-0 rounded border px-3 py-1.5 text-xs font-semibold transition-colors ${
                isActive
                  ? 'border-[var(--navy)] bg-[var(--navy)] text-white'
                  : 'border-[var(--rule-strong)] bg-[var(--card)] text-[var(--ink-soft)] hover:bg-[var(--paper-alt)]'
              }`}
            >
              {sec.short} <span className="font-data opacity-80">({secAns}/{sec.count})</span>
            </button>
          );
        })}
      </div>

      {/* Main CBT Split Workspace */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_310px]">
        {/* Question Card */}
        <div className="rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] pb-3">
            <div className="text-xs font-semibold text-[var(--ink-muted)]">
              <span className="font-data text-sm font-bold text-[var(--navy)]">
                Question {session.curIdx + 1} of 100
              </span>
              <span className="mx-2">·</span>
              <span>{curQ.sub}</span>
              <span className="mx-2">·</span>
              <span>{curQ.qType}</span>
            </div>

            <button
              type="button"
              onClick={() => onToggleBookmark(curQ.id)}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark question'}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded border px-2.5 text-xs font-semibold ${
                isBookmarked
                  ? 'border-[var(--amber)] bg-[var(--amber-bg)] text-[var(--amber)]'
                  : 'border-[var(--rule)] bg-white text-[var(--ink-soft)] hover:bg-[var(--paper-alt)]'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" fill={isBookmarked ? 'currentColor' : 'none'} />
              {isBookmarked ? 'Bookmarked' : 'Bookmark'}
            </button>
          </div>

          <div
            className="q-rich mt-4 text-[15.5px] leading-relaxed text-[var(--ink)]"
            dangerouslySetInnerHTML={{ __html: curQ.stem }}
          />

          <div className="mt-5 space-y-2.5">
            {curQ.opts.map((opt, idx) => {
              const selected = session.answers[session.curIdx] === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => selectOption(idx)}
                  className={`flex min-h-[48px] w-full items-start gap-3 rounded-md border px-4 py-3 text-left text-[15px] transition-colors ${
                    selected
                      ? 'border-[var(--navy)] bg-[var(--navy-bg)] font-medium text-[var(--navy)]'
                      : 'border-[var(--rule)] bg-white text-[var(--ink)] hover:border-[var(--rule-strong)] hover:bg-[var(--paper)]'
                  }`}
                >
                  <span
                    className={`font-data mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border text-xs font-bold ${
                      selected
                        ? 'border-[var(--navy)] bg-[var(--navy)] text-white'
                        : 'border-[var(--rule-strong)] bg-[var(--paper)] text-[var(--ink-soft)]'
                    }`}
                  >
                    {'ABCD'[idx]}
                  </span>
                  <span className="flex-1">{opt}</span>
                </button>
              );
            })}
          </div>

          {/* CBT Action Bar */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--rule)] pt-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={clearResponse}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded border border-[var(--rule-strong)] bg-white px-3.5 text-xs font-semibold text-[var(--ink-soft)] hover:bg-[var(--paper-alt)]"
              >
                <Eraser className="h-3.5 w-3.5" />
                Clear
              </button>
              <button
                type="button"
                onClick={markForReviewAndNext}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded border border-[var(--amber)] bg-[var(--amber-bg)] px-3.5 text-xs font-semibold text-[var(--amber)] hover:opacity-90"
              >
                <Flag className="h-3.5 w-3.5" />
                Mark &amp; Next
              </button>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex min-h-[44px] items-center gap-1 rounded border border-[var(--rule-strong)] bg-white px-4 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--paper-alt)]"
              >
                <ChevronLeft className="h-4 w-4" />
                Prev
              </button>
              <button
                type="button"
                onClick={saveAndNext}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded bg-[var(--emerald)] px-5 text-xs font-semibold text-white hover:opacity-95"
              >
                <Check className="h-4 w-4" />
                Save &amp; Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Sticky Desktop OMR Sidebar */}
        <aside className="hidden rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] p-4 lg:sticky lg:top-20 lg:block">
          <div className="mb-3 flex items-center justify-between border-b border-[var(--rule)] pb-2">
            <h2 className="text-sm font-bold text-[var(--navy)]">OMR Question Palette</h2>
            <span className="font-data text-xs text-[var(--ink-muted)]">100 Qs</span>
          </div>
          {renderPaletteGrid()}
        </aside>
      </div>

      {/* Mobile OMR Drawer */}
      {omrOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[82vh] w-full overflow-y-auto rounded-t-xl border-t border-[var(--rule-strong)] bg-[var(--card)] p-4">
            <div className="mb-3 flex items-center justify-between border-b border-[var(--rule)] pb-2">
              <h2 className="text-base font-bold text-[var(--navy)]">OMR Question Palette</h2>
              <button
                type="button"
                onClick={() => setOmrOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded border border-[var(--rule)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {renderPaletteGrid()}
          </div>
        </div>
      )}

      {/* Submit Confirmation Modal */}
      {confirmSubmit && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] p-5 shadow-xl">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--crimson)]" />
              <div>
                <h2 className="font-editorial text-lg font-bold text-[var(--navy)]">
                  Submit Full-Length Mock Test?
                </h2>
                <p className="mt-1 text-sm text-[var(--ink-soft)]">
                  Once submitted, your final score and detailed analytics will be saved to your
                  offline records.
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 rounded border border-[var(--rule)] bg-[var(--paper)] p-3 text-center text-xs">
              <div>
                <div className="text-[var(--ink-muted)]">Attempted</div>
                <div className="font-data text-base font-bold text-[var(--emerald)]">
                  {counts.answered + counts.answeredAndMarked}
                </div>
              </div>
              <div>
                <div className="text-[var(--ink-muted)]">Review Marked</div>
                <div className="font-data text-base font-bold text-[var(--amber)]">
                  {counts.marked + counts.answeredAndMarked}
                </div>
              </div>
              <div>
                <div className="text-[var(--ink-muted)]">Unattempted</div>
                <div className="font-data text-base font-bold text-[var(--crimson)]">
                  {100 - (counts.answered + counts.answeredAndMarked)}
                </div>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmSubmit(false)}
                className="min-h-[44px] rounded border border-[var(--rule-strong)] bg-white px-4 text-sm font-semibold text-[var(--ink)]"
              >
                Return to Exam
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmSubmit(false);
                  finalizeAndSubmit();
                }}
                className="min-h-[44px] rounded bg-[var(--crimson)] px-5 text-sm font-semibold text-white"
              >
                Confirm Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
