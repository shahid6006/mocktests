import { Bookmark, CheckCircle2, Play, Target, Trash2, XCircle } from 'lucide-react';
import { useMemo, useState } from 'react';
import { shuffleDet } from '../engine/helpers';
import type { DrillRecord, Question, TestPaper, Tier } from '../engine/types';

interface DrillModeViewProps {
  papers: TestPaper[];
  initialTopic: string | null;
  bookmarks: string[];
  drillHistory: DrillRecord[];
  onToggleBookmark: (qId: string) => void;
  onRecordDrill: (record: DrillRecord) => void;
}

export function DrillModeView({
  papers,
  initialTopic,
  bookmarks,
  drillHistory,
  onToggleBookmark,
  onRecordDrill,
}: DrillModeViewProps) {
  const allQuestions = useMemo(() => papers.flatMap((p) => p.questions), [papers]);

  const topics = useMemo(() => {
    const map = new Map<string, number>();
    allQuestions.forEach((q) => map.set(q.sub, (map.get(q.sub) ?? 0) + 1));
    return Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  }, [allQuestions]);

  const [selectedTopic, setSelectedTopic] = useState<string>(
    initialTopic ?? topics[0]?.[0] ?? 'Number System'
  );
  const [tierFilter, setTierFilter] = useState<'all' | Tier>('all');
  const [drillSet, setDrillSet] = useState<Question[] | null>(() => {
    if (!initialTopic) return null;
    const pool = allQuestions.filter((q) => q.sub === initialTopic);
    return shuffleDet(pool, Date.now()).slice(0, 10);
  });
  const [drillAnswers, setDrillAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const startDrill = (topic: string, tier: 'all' | Tier) => {
    const pool = allQuestions.filter(
      (q) => q.sub === topic && (tier === 'all' || q.tier === tier)
    );
    const chosen = shuffleDet(pool, Date.now()).slice(0, 12);
    setSelectedTopic(topic);
    setDrillSet(chosen);
    setDrillAnswers({});
    setSubmitted(false);
  };

  const finishDrill = () => {
    if (!drillSet) return;
    let correct = 0;
    drillSet.forEach((q, i) => {
      if (drillAnswers[i] === q.ans) correct++;
    });
    setSubmitted(true);
    onRecordDrill({
      id: `drill-${Date.now()}`,
      date: Date.now(),
      topic: selectedTopic,
      total: drillSet.length,
      correct,
    });
  };

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] p-5">
        <div className="flex items-center gap-2 text-[var(--navy)]">
          <Target className="h-5 w-5" />
          <h1 className="font-editorial text-2xl font-bold">Targeted Weak-Topic Drill</h1>
        </div>
        <p className="mt-1 text-sm text-[var(--ink-soft)]">
          Practice focused 12-question sets pulled from the 3,000-MCQ bank for any syllabus subject.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-[1fr_180px_auto]">
          <select
            value={selectedTopic}
            onChange={(e) => setSelectedTopic(e.target.value)}
            aria-label="Select drill topic"
            className="min-h-[44px] rounded border border-[var(--rule-strong)] bg-white px-3 text-sm font-medium text-[var(--ink)]"
          >
            {topics.map(([name, cnt]) => (
              <option key={name} value={name}>
                {name} ({cnt} MCQs)
              </option>
            ))}
          </select>

          <select
            value={tierFilter}
            onChange={(e) => setTierFilter(e.target.value as 'all' | Tier)}
            aria-label="Select difficulty tier"
            className="min-h-[44px] rounded border border-[var(--rule-strong)] bg-white px-3 text-sm font-medium text-[var(--ink)]"
          >
            <option value="all">Mixed All Tiers</option>
            <option value="easy">Easy Tier Only</option>
            <option value="medium">Medium Tier Only</option>
            <option value="hard">Hard Tier Only</option>
          </select>

          <button
            type="button"
            onClick={() => startDrill(selectedTopic, tierFilter)}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded bg-[var(--navy)] px-5 text-sm font-semibold text-white hover:opacity-95"
          >
            <Play className="h-4 w-4" />
            Launch 12-Q Drill
          </button>
        </div>
      </div>

      {drillSet && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] px-4 py-3">
            <div className="text-sm font-semibold text-[var(--navy)]">
              Active Drill: {selectedTopic} ({drillSet.length} Questions)
            </div>
            {submitted ? (
              <div className="font-data text-sm font-bold text-[var(--emerald)]">
                Score:{' '}
                {drillSet.reduce(
                  (acc, q, i) => acc + (drillAnswers[i] === q.ans ? 1 : 0),
                  0
                )}{' '}
                / {drillSet.length}
              </div>
            ) : (
              <button
                type="button"
                onClick={finishDrill}
                className="min-h-[40px] rounded bg-[var(--emerald)] px-4 text-xs font-semibold text-white"
              >
                Check Drill Answers
              </button>
            )}
          </div>

          {drillSet.map((q, idx) => {
            const chosen = drillAnswers[idx];
            const isBookmarked = bookmarks.includes(q.id);
            return (
              <div
                key={q.id}
                className="rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] pb-2.5 text-xs">
                  <div className="text-[var(--ink-muted)]">
                    <strong className="font-data text-[var(--navy)]">Drill Q{idx + 1}</strong> ·{' '}
                    {q.tier.toUpperCase()} Tier · {q.qType}
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(q.id)}
                    className={`inline-flex min-h-[34px] items-center gap-1 rounded border px-2.5 font-semibold ${
                      isBookmarked
                        ? 'border-[var(--amber)] bg-[var(--amber-bg)] text-[var(--amber)]'
                        : 'border-[var(--rule)] bg-white text-[var(--ink-soft)]'
                    }`}
                  >
                    <Bookmark
                      className="h-3.5 w-3.5"
                      fill={isBookmarked ? 'currentColor' : 'none'}
                    />
                    {isBookmarked ? 'Saved' : 'Save'}
                  </button>
                </div>

                <div
                  className="q-rich mt-3 text-[15px] text-[var(--ink)]"
                  dangerouslySetInnerHTML={{ __html: q.stem }}
                />

                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {q.opts.map((o, oi) => {
                    const isPicked = chosen === oi;
                    const isAns = q.ans === oi;
                    let cls = 'border-[var(--rule)] bg-white text-[var(--ink)] hover:bg-[var(--paper)]';
                    if (submitted) {
                      if (isAns) cls = 'border-[var(--emerald)] bg-[var(--emerald-bg)] font-semibold text-[var(--emerald)]';
                      else if (isPicked) cls = 'border-[var(--crimson)] bg-[var(--crimson-bg)] text-[var(--crimson)]';
                    } else if (isPicked) {
                      cls = 'border-[var(--navy)] bg-[var(--navy-bg)] font-semibold text-[var(--navy)]';
                    }
                    return (
                      <button
                        key={oi}
                        type="button"
                        disabled={submitted}
                        onClick={() => setDrillAnswers((prev) => ({ ...prev, [idx]: oi }))}
                        className={`flex min-h-[44px] items-start gap-2 rounded border px-3 py-2.5 text-left text-sm ${cls}`}
                      >
                        <strong className="font-data">{'ABCD'[oi]}.</strong>
                        <span>{o}</span>
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div className="mt-3 space-y-1.5 rounded border border-[var(--rule)] bg-[var(--paper)] p-3 text-xs">
                    <div className="flex items-center gap-1.5 font-semibold">
                      {chosen === q.ans ? (
                        <span className="flex items-center gap-1 text-[var(--emerald)]">
                          <CheckCircle2 className="h-4 w-4" /> Correct
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-[var(--crimson)]">
                          <XCircle className="h-4 w-4" /> Correct Answer: Option {'ABCD'[q.ans]}
                        </span>
                      )}
                    </div>
                    <div
                      className="text-[var(--ink-soft)]"
                      dangerouslySetInnerHTML={{ __html: q.exp }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {drillHistory.length > 0 && (
        <div className="rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] p-5">
          <h2 className="text-sm font-bold uppercase tracking-wide text-[var(--navy)]">
            Recent Drill Sessions (Saved Locally)
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {drillHistory.slice(0, 9).map((d) => (
              <div
                key={d.id}
                className="rounded border border-[var(--rule)] bg-[var(--paper)] px-3.5 py-2.5 text-xs"
              >
                <div className="font-semibold text-[var(--ink)]">{d.topic}</div>
                <div className="font-data mt-0.5 text-[var(--ink-soft)]">
                  {d.correct}/{d.total} ({Math.round((d.correct / d.total) * 100)}%) ·{' '}
                  {new Date(d.date).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

interface BookmarksViewProps {
  papers: TestPaper[];
  bookmarks: string[];
  onToggleBookmark: (qId: string) => void;
}

export function BookmarksView({ papers, bookmarks, onToggleBookmark }: BookmarksViewProps) {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [topicFilter, setTopicFilter] = useState<string>('all');

  const questionMap = useMemo(() => {
    const map = new Map<string, Question>();
    papers.forEach((p) => p.questions.forEach((q) => map.set(q.id, q)));
    return map;
  }, [papers]);

  const savedQuestions = useMemo(() => {
    return bookmarks.map((id) => questionMap.get(id)).filter((x): x is Question => Boolean(x));
  }, [bookmarks, questionMap]);

  const topics = useMemo(() => {
    return Array.from(new Set(savedQuestions.map((q) => q.sub))).sort();
  }, [savedQuestions]);

  const visible = useMemo(() => {
    if (topicFilter === 'all') return savedQuestions;
    return savedQuestions.filter((q) => q.sub === topicFilter);
  }, [savedQuestions, topicFilter]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] p-5">
        <div>
          <h1 className="font-editorial text-2xl font-bold text-[var(--navy)]">
            Saved Question Bookmarks ({savedQuestions.length})
          </h1>
          <p className="text-sm text-[var(--ink-soft)]">
            Flagged hard or high-yield questions persisted offline for rapid revision.
          </p>
        </div>

        {topics.length > 0 && (
          <select
            value={topicFilter}
            onChange={(e) => setTopicFilter(e.target.value)}
            aria-label="Filter bookmarks by topic"
            className="min-h-[42px] rounded border border-[var(--rule-strong)] bg-white px-3 text-xs font-semibold"
          >
            <option value="all">All Topics ({savedQuestions.length})</option>
            {topics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        )}
      </div>

      {visible.length === 0 ? (
        <div className="rounded-lg border border-[var(--rule)] bg-[var(--card)] p-10 text-center text-sm text-[var(--ink-muted)]">
          No bookmarked questions yet. Tap <strong>Bookmark</strong> inside any mock test, review,
          or drill to save difficult items here.
        </div>
      ) : (
        <div className="space-y-4">
          {visible.map((q) => {
            const show = !!revealed[q.id];
            return (
              <div
                key={q.id}
                className="rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] pb-2.5 text-xs">
                  <div className="text-[var(--ink-muted)]">
                    <strong className="uppercase text-[var(--navy)]">{q.tier}</strong> · Test{' '}
                    {String(q.testNum).padStart(2, '0')} · {q.sub} · {q.qType}
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setRevealed((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                      }
                      className="min-h-[34px] rounded border border-[var(--navy)] bg-white px-3 font-semibold text-[var(--navy)] hover:bg-[var(--navy)] hover:text-white"
                    >
                      {show ? 'Hide Answer' : 'Reveal Answer'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(q.id)}
                      aria-label="Remove bookmark"
                      className="inline-flex min-h-[34px] items-center gap-1 rounded border border-[var(--crimson)] bg-[var(--crimson-bg)] px-2.5 font-semibold text-[var(--crimson)]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                </div>

                <div
                  className="q-rich mt-3 text-[15px] text-[var(--ink)]"
                  dangerouslySetInnerHTML={{ __html: q.stem }}
                />

                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {q.opts.map((o, oi) => (
                    <div
                      key={oi}
                      className={`rounded border px-3 py-2 text-sm ${
                        show && oi === q.ans
                          ? 'border-[var(--emerald)] bg-[var(--emerald-bg)] font-semibold text-[var(--emerald)]'
                          : 'border-[var(--rule)] bg-[var(--paper)] text-[var(--ink)]'
                      }`}
                    >
                      <strong className="font-data mr-1.5">{'ABCD'[oi]}.</strong>
                      {o}
                    </div>
                  ))}
                </div>

                {show && (
                  <div
                    className="mt-3 rounded border border-[var(--rule)] bg-[var(--paper)] px-3.5 py-2.5 text-xs text-[var(--ink-soft)]"
                    dangerouslySetInnerHTML={{ __html: q.exp }}
                  />
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
