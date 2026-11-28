import {
  BookOpen,
  CheckCircle2,
  Download,
  FileCheck2,
  Play,
  RotateCcw,
  ShieldCheck,
  WifiOff,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookmarksView,
  DrillModeView,
} from './components/DrillAndBookmarks';
import { ActiveExamView, BriefingView } from './components/ExamWorkstation';
import { InstallAppModal } from './components/InstallAppModal';
import {
  BackupAndSettingsView,
  LifetimeAnalyticsView,
} from './components/LifetimeAnalyticsAndBackup';
import { ResultAnalyticsView } from './components/ResultAnalyticsView';
import {
  auditQuestionBank,
  buildAllPapers,
  generateStandaloneOfflineHtml,
} from './engine/examBuilder';
import {
  type AttemptRecord,
  type ExamSession,
  SECTIONS,
  type TestPaper,
  type Tier,
  TIER_META,
} from './engine/types';
import { usePWAInstall } from './hooks/usePWAInstall';
import { useStorage } from './hooks/useStorage';

type AppView =
  | 'home'
  | 'briefing'
  | 'exam'
  | 'result'
  | 'drill'
  | 'bookmarks'
  | 'analytics'
  | 'backup';

export default function App() {
  const papers = useMemo(() => buildAllPapers(), []);
  const audit = useMemo(() => auditQuestionBank(papers), [papers]);

  const {
    progress,
    setActiveSession,
    tickActiveSession,
    recordAttempt,
    toggleBookmark,
    recordDrill,
    updateSettings,
    importBackup,
    clearAllData,
  } = useStorage();

  const { canInstall, isInstalled, isIOS, isOnline, triggerInstall } = usePWAInstall();

  const [view, setView] = useState<AppView>('home');
  const [selectedTier, setSelectedTier] = useState<Tier>('easy');
  const [briefingPaper, setBriefingPaper] = useState<TestPaper | null>(null);
  const [resultAttempt, setResultAttempt] = useState<AttemptRecord | null>(null);
  const [drillTopic, setDrillTopic] = useState<string | null>(null);
  const [installModalOpen, setInstallModalOpen] = useState<boolean>(false);

  // Show the Phone App Download/Install Modal automatically on first visit
  useEffect(() => {
    if (!progress.settings.installPromptSeen && !isInstalled) {
      setInstallModalOpen(true);
    }
  }, [progress.settings.installPromptSeen, isInstalled]);

  const closeInstallModal = useCallback(() => {
    setInstallModalOpen(false);
    if (!progress.settings.installPromptSeen) {
      updateSettings({ installPromptSeen: true });
    }
  }, [progress.settings.installPromptSeen, updateSettings]);

  const handleDownloadOfflineHtml = useCallback(() => {
    const html = generateStandaloneOfflineHtml(papers);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'JKSSB-Constable-CBT-Offline.html';
    a.click();
    URL.revokeObjectURL(url);
  }, [papers]);

  const paperMap = useMemo(() => {
    const m = new Map<string, TestPaper>();
    papers.forEach((p) => m.set(p.id, p));
    return m;
  }, [papers]);

  const activePaper = progress.activeSession
    ? paperMap.get(progress.activeSession.testId) ?? null
    : null;

  const resultPaper = resultAttempt ? paperMap.get(resultAttempt.testId) ?? null : null;

  const tierPapers = useMemo(
    () => papers.filter((p) => p.tier === selectedTier),
    [papers, selectedTier]
  );

  const summaryStats = useMemo(() => {
    const cnt = progress.attempts.length;
    const best = cnt
      ? Math.max(...progress.attempts.map((a) => a.netScore))
      : null;
    const avgAcc = cnt
      ? (
          progress.attempts.reduce((sum, a) => sum + a.accuracyPct, 0) / cnt
        ).toFixed(1)
      : null;
    return { cnt, best, avgAcc };
  }, [progress.attempts]);

  const startBriefing = (paper: TestPaper) => {
    setBriefingPaper(paper);
    setView('briefing');
  };

  const beginExamFromBriefing = (negMarking: boolean) => {
    if (!briefingPaper) return;
    const freshSession: ExamSession = {
      testId: briefingPaper.id,
      tier: briefingPaper.tier,
      testNum: briefingPaper.testNum,
      negativeMarking: negMarking,
      startedAt: Date.now(),
      remainingSec: 7200,
      curIdx: 0,
      answers: {},
      marked: {},
      visited: { 0: true },
      timeSpent: {},
    };
    setActiveSession(freshSession);
    setView('exam');
  };

  const handleFinishAttempt = (attempt: AttemptRecord) => {
    recordAttempt(attempt);
    setResultAttempt(attempt);
    setView('result');
  };

  const openDrillForTopic = (topic: string) => {
    setDrillTopic(topic);
    setView('drill');
  };

  const inExam = view === 'exam' && activePaper && progress.activeSession;

  return (
    <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      {/* 3-Zone Editorial Top Masthead */}
      <header className="sticky top-0 z-30 border-b-2 border-[var(--navy)] bg-[var(--card)]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          {/* Left: Brand Wordmark */}
          <button
            type="button"
            onClick={() => {
              if (!inExam) setView('home');
            }}
            className="text-left"
          >
            <div className="font-editorial text-lg font-bold tracking-tight text-[var(--navy)] sm:text-xl">
              JKSSB Constable CBT
            </div>
            <div className="text-[11px] font-medium text-[var(--ink-muted)]">
              30 Full-Length Tests · 3,000 Unique MCQs ·{' '}
              {isOnline ? 'Offline-Ready Archive' : 'Offline Mode Active'}
            </div>
          </button>

          {/* Center: Single-Line Navigation Links */}
          {!inExam && (
            <nav
              aria-label="Primary Navigation"
              className="flex flex-wrap items-center gap-1 sm:gap-1.5"
            >
              {(
                [
                  ['home', 'Mock Portal'],
                  ['drill', 'Weak-Area Drill'],
                  ['bookmarks', `Bookmarks (${progress.bookmarks.length})`],
                  ['analytics', 'Analytics'],
                  ['backup', 'Offline & Backup'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    if (id === 'drill') setDrillTopic(null);
                    setView(id);
                  }}
                  className={`min-h-[38px] rounded px-3 text-xs font-semibold transition-colors ${
                    view === id
                      ? 'bg-[var(--navy)] text-white'
                      : 'text-[var(--ink-soft)] hover:bg-[var(--paper-alt)]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </nav>
          )}

          {/* Right: Primary Install / Offline Action Button */}
          <div className="flex items-center gap-2">
            {!isOnline && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--emerald)]">
                <WifiOff className="h-3.5 w-3.5" />
                Offline
              </span>
            )}
            {!inExam && (
              <button
                type="button"
                onClick={() => setInstallModalOpen(true)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded border border-[var(--navy)] bg-[var(--navy)] px-3.5 text-xs font-semibold text-white hover:opacity-95"
              >
                <Download className="h-3.5 w-3.5" />
                {isInstalled ? 'Offline App' : 'Download App'}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto max-w-7xl px-4 py-6">
        {view === 'home' && (
          <div className="space-y-6">
            {/* Active Session Resume Strip */}
            {progress.activeSession && activePaper && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[var(--navy)] bg-[var(--navy-bg)] px-4 py-3.5">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[var(--navy)]">
                    Paused Mock Exam Saved Offline
                  </div>
                  <div className="text-sm font-semibold text-[var(--ink)]">
                    {activePaper.title} · Question {progress.activeSession.curIdx + 1}/100 ·{' '}
                    <span className="font-data">
                      {Math.floor(progress.activeSession.remainingSec / 60)}m left
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveSession(null)}
                    className="min-h-[40px] rounded border border-[var(--rule-strong)] bg-white px-3 text-xs font-semibold text-[var(--ink-soft)]"
                  >
                    Discard
                  </button>
                  <button
                    type="button"
                    onClick={() => setView('exam')}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded bg-[var(--navy)] px-4 text-xs font-semibold text-white"
                  >
                    <Play className="h-3.5 w-3.5" />
                    Resume Exam
                  </button>
                </div>
              </div>
            )}

            {/* Editorial Masthead Overview + 4 KPI Cards */}
            <section className="rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--rule)] pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--crimson)]">
                    Official Pattern Exam Workstation · Armed / Executive / Telecom
                  </p>
                  <h1 className="font-editorial mt-1 text-2xl font-bold text-[var(--navy)] sm:text-3xl">
                    JKSSB Police Constable Full-Length CBT Mock Series
                  </h1>
                  <p className="mt-1 max-w-3xl text-sm text-[var(--ink-soft)]">
                    Three calibrated difficulty tiers — Easy (JKSSB PYQ), Medium (SSC CGL / NEET
                    analytical), and Hard (UPSC Prelims/Mains multi-statement &amp; chronology) —
                    spanning 3,000 strictly non-repeating questions stored 100% locally.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--emerald)]">
                  <ShieldCheck className="h-4 w-4" />
                  <span>{audit.uniqueStems}/3,000 Unique MCQs Verified</span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded border border-[var(--rule)] bg-[var(--paper)] p-3.5">
                  <div className="text-xs text-[var(--ink-muted)]">Mock Tests Finished</div>
                  <div className="font-data mt-0.5 text-2xl font-bold text-[var(--navy)]">
                    {summaryStats.cnt} <span className="text-xs font-normal">/ 30</span>
                  </div>
                </div>
                <div className="rounded border border-[var(--rule)] bg-[var(--paper)] p-3.5">
                  <div className="text-xs text-[var(--ink-muted)]">Highest Net Score</div>
                  <div className="font-data mt-0.5 text-2xl font-bold text-[var(--emerald)]">
                    {summaryStats.best !== null ? `${summaryStats.best}` : '—'}
                    {summaryStats.best !== null && (
                      <span className="text-xs font-normal text-[var(--ink-muted)]"> / 100</span>
                    )}
                  </div>
                </div>
                <div className="rounded border border-[var(--rule)] bg-[var(--paper)] p-3.5">
                  <div className="text-xs text-[var(--ink-muted)]">Mean Accuracy</div>
                  <div className="font-data mt-0.5 text-2xl font-bold text-[var(--ink)]">
                    {summaryStats.avgAcc !== null ? `${summaryStats.avgAcc}%` : '—'}
                  </div>
                </div>
                <div className="rounded border border-[var(--rule)] bg-[var(--paper)] p-3.5">
                  <div className="text-xs text-[var(--ink-muted)]">Saved Bookmarks</div>
                  <div className="font-data mt-0.5 text-2xl font-bold text-[var(--amber)]">
                    {progress.bookmarks.length}
                  </div>
                </div>
              </div>
            </section>

            {/* Difficulty Tier Tabs */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {(['easy', 'medium', 'hard'] as const).map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setSelectedTier(tier)}
                      className={`min-h-[44px] rounded border px-4 py-2 text-left text-sm font-semibold transition-colors ${
                        selectedTier === tier
                          ? 'border-[var(--navy)] bg-[var(--navy)] text-white'
                          : 'border-[var(--rule-strong)] bg-[var(--card)] text-[var(--ink)] hover:bg-[var(--paper-alt)]'
                      }`}
                    >
                      {TIER_META[tier].label} · 10 Tests (1,000 Qs)
                    </button>
                  ))}
                </div>
                <div className="text-xs text-[var(--ink-soft)]">
                  {TIER_META[selectedTier].subtitle}
                </div>
              </div>

              {/* 10 Test Cards Grid */}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {tierPapers.map((p) => {
                  const testAttempts = progress.attempts.filter((a) => a.testId === p.id);
                  const latest = testAttempts[0] ?? null;
                  const best = testAttempts.length
                    ? Math.max(...testAttempts.map((a) => a.netScore))
                    : null;

                  return (
                    <div
                      key={p.id}
                      className="flex flex-col justify-between rounded-lg border border-[var(--rule-strong)] bg-[var(--card)] p-4"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
                          <span className="font-semibold uppercase tracking-wide text-[var(--crimson)]">
                            {p.tier} tier
                          </span>
                          <span className="font-data">100 MCQs · 120m</span>
                        </div>
                        <h2 className="font-editorial mt-1 text-lg font-bold text-[var(--navy)]">
                          Mock Test {String(p.testNum).padStart(2, '0')}
                        </h2>
                        <p className="mt-1 text-xs text-[var(--ink-soft)]">
                          25 GK · 25 J&amp;K · 25 Num/Reas · 15 Eng · 10 Comp
                        </p>

                        {latest ? (
                          <div className="mt-3 rounded border border-[var(--rule)] bg-[var(--paper)] px-3 py-2 text-xs">
                            <div className="flex items-center justify-between">
                              <span className="inline-flex items-center gap-1 font-semibold text-[var(--emerald)]">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                Completed ({testAttempts.length}×)
                              </span>
                              <span className="font-data font-bold text-[var(--navy)]">
                                Best: {best}/100
                              </span>
                            </div>
                          </div>
                        ) : (
                          <div className="mt-3 rounded border border-dashed border-[var(--rule)] px-3 py-2 text-xs text-[var(--ink-muted)]">
                            Not attempted yet · +1.00 / -0.25
                          </div>
                        )}
                      </div>

                      <div className="mt-4 flex gap-2">
                        <button
                          type="button"
                          onClick={() => startBriefing(p)}
                          className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded bg-[var(--navy)] px-3 text-xs font-semibold text-white hover:opacity-95"
                        >
                          {latest ? (
                            <>
                              <RotateCcw className="h-3.5 w-3.5" />
                              Retake
                            </>
                          ) : (
                            <>
                              <Play className="h-3.5 w-3.5" />
                              Start Test
                            </>
                          )}
                        </button>
                        {latest && (
                          <button
                            type="button"
                            onClick={() => {
                              setResultAttempt(latest);
                              setView('result');
                            }}
                            className="inline-flex min-h-[42px] items-center gap-1 rounded border border-[var(--rule-strong)] bg-white px-3 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--paper-alt)]"
                          >
                            <FileCheck2 className="h-3.5 w-3.5" />
                            Review
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Syllabus Weightage Blueprint Footer Matrix */}
            <section className="rounded-lg border border-[var(--rule)] bg-[var(--card)] p-5">
              <div className="flex items-center gap-2 text-[var(--navy)]">
                <BookOpen className="h-4 w-4" />
                <h2 className="text-sm font-bold uppercase tracking-wide">
                  Syllabus Coverage Verified in Every 100-MCQ Paper
                </h2>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-5">
                {SECTIONS.map((s) => (
                  <div
                    key={s.id}
                    className="rounded border border-[var(--rule)] bg-[var(--paper)] px-3.5 py-2.5 text-xs"
                  >
                    <div className="font-bold text-[var(--navy)]">{s.name}</div>
                    <div className="font-data mt-1 font-semibold text-[var(--ink-soft)]">
                      {s.count} MCQs / test · {s.count * 30} total
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {view === 'briefing' && briefingPaper && (
          <BriefingView
            paper={briefingPaper}
            defaultNegativeMarking={progress.settings.defaultNegativeMarking}
            onStart={beginExamFromBriefing}
            onCancel={() => setView('home')}
          />
        )}

        {view === 'exam' && activePaper && progress.activeSession && (
          <ActiveExamView
            paper={activePaper}
            session={progress.activeSession}
            bookmarks={progress.bookmarks}
            onUpdateSession={setActiveSession}
            onTickSession={tickActiveSession}
            onToggleBookmark={toggleBookmark}
            onFinishAttempt={handleFinishAttempt}
            onSaveAndExit={() => setView('home')}
          />
        )}

        {view === 'result' && resultAttempt && resultPaper && (
          <ResultAnalyticsView
            paper={resultPaper}
            attempt={resultAttempt}
            bookmarks={progress.bookmarks}
            onToggleBookmark={toggleBookmark}
            onPracticeTopic={openDrillForTopic}
            onRetakeTest={() => startBriefing(resultPaper)}
            onBackHome={() => setView('home')}
          />
        )}

        {view === 'drill' && (
          <DrillModeView
            key={drillTopic ?? 'all-topics'}
            papers={papers}
            initialTopic={drillTopic}
            bookmarks={progress.bookmarks}
            drillHistory={progress.drillHistory}
            onToggleBookmark={toggleBookmark}
            onRecordDrill={recordDrill}
          />
        )}

        {view === 'bookmarks' && (
          <BookmarksView
            papers={papers}
            bookmarks={progress.bookmarks}
            onToggleBookmark={toggleBookmark}
          />
        )}

        {view === 'analytics' && (
          <LifetimeAnalyticsView
            papers={papers}
            attempts={progress.attempts}
            onOpenAttempt={(a) => {
              setResultAttempt(a);
              setView('result');
            }}
            onPracticeTopic={openDrillForTopic}
          />
        )}

        {view === 'backup' && (
          <BackupAndSettingsView
            progress={progress}
            audit={audit}
            canInstall={canInstall}
            isInstalled={isInstalled}
            onUpdateDefaultNeg={(val) => updateSettings({ defaultNegativeMarking: val })}
            onDownloadOfflineHtml={handleDownloadOfflineHtml}
            onOpenInstallModal={() => setInstallModalOpen(true)}
            onImportJson={importBackup}
            onClearAll={clearAllData}
          />
        )}
      </main>

      {/* First-Visit & On-Demand Mobile Install / Offline HTML Modal */}
      <InstallAppModal
        open={installModalOpen}
        canInstall={canInstall}
        isInstalled={isInstalled}
        isIOS={isIOS}
        onInstallPWA={triggerInstall}
        onDownloadOfflineHtml={handleDownloadOfflineHtml}
        onClose={closeInstallModal}
      />
    </div>
  );
}
