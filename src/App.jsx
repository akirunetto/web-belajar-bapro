import React, { useState, useEffect } from 'react';
import {
  Menu,
  Eye,
  PlaySquare,
  PenTool,
  CheckCircle2,
  Circle,
  AlertTriangle,
  BookOpen,
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  Trophy,
  TerminalSquare,
} from 'lucide-react';
import {
  CURRICULUM_MODULES,
  LEVEL_CHALLENGES,
  REAL_VENDING_TRACING_CASES,
  REAL_VENDING_FILL_DRILL,
} from './data/curriculumData';
import Sidebar from './components/Sidebar';
import CodeTracer from './components/CodeTracer';
import SyntaxDrill from './components/SyntaxDrill';
import LevelArena from './components/LevelArena';
import RealVendingSection from './components/RealVendingSection';
import Array2DVisualizer from './components/visualizers/Array2DVisualizer';
import StringVisualizer from './components/visualizers/StringVisualizer';
import FunctionVisualizer from './components/visualizers/FunctionVisualizer';
import PointerVisualizer from './components/visualizers/PointerVisualizer';
import StructVisualizer from './components/visualizers/StructVisualizer';
import FileHandlingVisualizer from './components/visualizers/FileHandlingVisualizer';
import GitVisualizer from './components/visualizers/GitVisualizer';

import { readStorage, writeStorage } from './utils/storage';

const STORAGE_COMPLETED_KEY = 'codeprep_uas_completed_modules_v1';
const STORAGE_ACTIVE_KEY = 'codeprep_uas_active_module_v1';
const STORAGE_SIDEBAR_KEY = 'codeprep_uas_sidebar_collapsed_v1';
const STORAGE_LEVELS_KEY = 'codeprep_uas_solved_levels_v1';
const STORAGE_VIEW_KEY = 'codeprep_uas_active_view_v1';
const STORAGE_TABS_KEY = 'codeprep_uas_active_tabs_v1';

const VISUALIZER_MAP = {
  'array-2d': Array2DVisualizer,
  string: StringVisualizer,
  function: FunctionVisualizer,
  pointer: PointerVisualizer,
  struct: StructVisualizer,
  'file-handling': FileHandlingVisualizer,
  git: GitVisualizer,
};

const TABS = [
  { id: 'visualisasi', label: '1. Visualisasi Konsep', icon: Eye },
  { id: 'tracing', label: '2. Code Tracing', icon: PlaySquare },
  { id: 'latihan', label: '3. Latihan Sintaks', icon: PenTool },
];

export default function App() {
  const [activeView, setActiveView] = useState(() => {
    const saved = readStorage(STORAGE_VIEW_KEY, 'module');
    return saved === 'arena' || saved === 'vending' ? saved : 'module';
  });

  const [activeModuleId, setActiveModuleId] = useState(() => {
    const saved = readStorage(STORAGE_ACTIVE_KEY, null);
    if (saved && CURRICULUM_MODULES.some((m) => m.id === saved)) {
      return saved;
    }
    return CURRICULUM_MODULES[0].id;
  });

  const [completedIds, setCompletedIds] = useState(() => {
    const parsed = readStorage(STORAGE_COMPLETED_KEY, []);
    return Array.isArray(parsed) ? parsed : [];
  });

  const [solvedLevels, setSolvedLevels] = useState(() => {
    const parsed = readStorage(STORAGE_LEVELS_KEY, []);
    return Array.isArray(parsed) ? parsed : [];
  });

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(
    () => readStorage(STORAGE_SIDEBAR_KEY, false) === true
  );

  const [activeTabByModule, setActiveTabByModule] = useState(() => {
    const parsed = readStorage(STORAGE_TABS_KEY, {});
    return parsed && typeof parsed === 'object' ? parsed : {};
  });
  const [isSidebarOpenMobile, setIsSidebarOpenMobile] = useState(false);

  useEffect(() => {
    writeStorage(STORAGE_COMPLETED_KEY, completedIds);
  }, [completedIds]);

  useEffect(() => {
    writeStorage(STORAGE_LEVELS_KEY, solvedLevels);
  }, [solvedLevels]);

  useEffect(() => {
    writeStorage(STORAGE_ACTIVE_KEY, activeModuleId);
  }, [activeModuleId]);

  useEffect(() => {
    writeStorage(STORAGE_SIDEBAR_KEY, isSidebarCollapsed);
  }, [isSidebarCollapsed]);

  useEffect(() => {
    writeStorage(STORAGE_VIEW_KEY, activeView);
  }, [activeView]);

  useEffect(() => {
    writeStorage(STORAGE_TABS_KEY, activeTabByModule);
  }, [activeTabByModule]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        setIsSidebarCollapsed((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const activeIndex = CURRICULUM_MODULES.findIndex((m) => m.id === activeModuleId);
  const activeModule = CURRICULUM_MODULES[activeIndex] || CURRICULUM_MODULES[0];
  const activeTab = activeTabByModule[activeModule.id] || 'visualisasi';
  const isCompleted = completedIds.includes(activeModule.id);
  const VisualizerComponent = VISUALIZER_MAP[activeModule.id];

  const handleSetActiveTab = (tabId) => {
    setActiveTabByModule((prev) => ({
      ...prev,
      [activeModule.id]: tabId,
    }));
  };

  const handleSelectModule = (id) => {
    setActiveView('module');
    setActiveModuleId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectArena = () => {
    setActiveView('arena');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectVendingLab = () => {
    setActiveView('vending');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleComplete = () => {
    setCompletedIds((prev) =>
      prev.includes(activeModule.id)
        ? prev.filter((id) => id !== activeModule.id)
        : [...prev, activeModule.id]
    );
  };

  const handleMarkLevelSolved = (lvl) => {
    setSolvedLevels((prev) => (prev.includes(lvl) ? prev : [...prev, lvl]));
  };

  const handleResetProgress = () => {
    setCompletedIds([]);
  };

  const prevModule = activeIndex > 0 ? CURRICULUM_MODULES[activeIndex - 1] : null;
  const nextModule =
    activeIndex < CURRICULUM_MODULES.length - 1
      ? CURRICULUM_MODULES[activeIndex + 1]
      : null;

  return (
    <div className="flex min-h-screen overflow-x-clip bg-zinc-50 text-zinc-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-zinc-950 focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white focus:shadow-lg"
      >
        Langsung ke konten utama
      </a>

      {/* Sidebar Navigasi (Expand / Collapse di Desktop + Drawer di Mobile) */}
      <Sidebar
        modules={CURRICULUM_MODULES}
        activeView={activeView}
        activeModuleId={activeModule.id}
        onSelectModule={handleSelectModule}
        onSelectArena={handleSelectArena}
        onSelectVendingLab={handleSelectVendingLab}
        completedIds={completedIds}
        solvedLevelsCount={solvedLevels.length}
        totalLevelsCount={LEVEL_CHALLENGES.length}
        onResetProgress={handleResetProgress}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed((prev) => !prev)}
        isOpenMobile={isSidebarOpenMobile}
        onCloseMobile={() => setIsSidebarOpenMobile(false)}
      />

      {/* Area Kerja Utama */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Sticky Top Bar */}
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-2 border-b border-zinc-200 bg-white/95 px-3 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            {/* Mobile Drawer Trigger */}
            <button
              type="button"
              onClick={() => setIsSidebarOpenMobile(true)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-100 focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:outline-none lg:hidden"
              aria-label="Buka menu modul"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
              <span>Menu</span>
            </button>

            {/* Breadcrumb */}
            <div className="flex min-w-0 items-center gap-1.5 text-xs sm:text-sm">
              <GraduationCap className="h-4 w-4 shrink-0 text-zinc-900 lg:hidden" aria-hidden="true" />
              {activeView === 'arena' ? (
                <span className="truncate font-bold text-zinc-950">
                  Drill Exam
                </span>
              ) : activeView === 'vending' ? (
                <span className="truncate font-bold text-zinc-950">
                  Vending Machine 2x2
                </span>
              ) : (
                <>
                  <span className="shrink-0 font-mono text-xs font-bold text-zinc-950">
                    0{activeModule.number}/0{CURRICULUM_MODULES.length}
                  </span>
                  <span className="text-zinc-300" aria-hidden="true">/</span>
                  <span className="truncate font-semibold text-zinc-800">
                    {activeModule.shortTitle}
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {activeView !== 'module' ? (
              <button
                type="button"
                onClick={() => setActiveView('module')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 hover:bg-zinc-100"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Kembali ke Modul
              </button>
            ) : (
              <span className="font-mono text-xs font-semibold text-zinc-500">
                {completedIds.length}/{CURRICULUM_MODULES.length} Selesai
              </span>
            )}
          </div>
        </header>

        <main
          id="main-content"
          className="mx-auto w-full max-w-6xl flex-1 px-3 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-8"
        >
          {activeView === 'arena' ? (
            <div className="animate-tab-enter">
              <LevelArena
                levels={LEVEL_CHALLENGES}
                solvedLevels={solvedLevels}
                onMarkLevelSolved={handleMarkLevelSolved}
                onResetLevels={() => setSolvedLevels([])}
              />
            </div>
          ) : activeView === 'vending' ? (
            <div className="animate-tab-enter">
              <RealVendingSection
                tracingCases={REAL_VENDING_TRACING_CASES}
                fillDrill={REAL_VENDING_FILL_DRILL}
              />
            </div>
          ) : (
            <>
              {/* Module Header Card */}
              <section className="mb-6 rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-zinc-950 px-2.5 py-1 font-mono text-xs font-bold text-white">
                      MODUL {activeModule.number} DARI {CURRICULUM_MODULES.length}
                    </span>
                    <span className="rounded-lg bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-600">
                      Estimasi {activeModule.estimatedTime}
                    </span>
                  </div>

                  {isCompleted && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Modul Selesai
                    </span>
                  )}
                </div>

                <h2 className="mt-3 text-xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
                  {activeModule.title}
                </h2>
                <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-zinc-600 sm:text-base">
                  {activeModule.subtitle}
                </p>

                {/* 3 Interactive Module Tabs (Responsive) */}
                <div
                  className="mt-5 grid grid-cols-1 gap-2 border-t border-zinc-100 pt-4 sm:flex sm:flex-wrap"
                  role="tablist"
                  aria-label="Tab Pembelajaran Modul"
                >
                  {TABS.map((tab) => {
                    const TabIcon = tab.icon;
                    const isTabActive = activeTab === tab.id;
                    const badgeText =
                      tab.id === 'tracing'
                        ? `${activeModule.tracingCases.length} Kasus`
                        : tab.id === 'latihan'
                          ? `${activeModule.drills.length} Soal`
                          : 'Sandbox';

                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isTabActive}
                        onClick={() => handleSetActiveTab(tab.id)}
                        className={`inline-flex items-center justify-between gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-150 focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:outline-none motion-reduce:transition-none sm:justify-start ${
                          isTabActive
                            ? 'bg-zinc-950 text-white shadow-sm'
                            : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200/80 hover:text-zinc-950'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2">
                          <TabIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{tab.label}</span>
                        </span>
                        <span
                          className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                            isTabActive
                              ? 'bg-zinc-800 text-zinc-200'
                              : 'bg-white text-zinc-500'
                          }`}
                        >
                          {badgeText}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Tab 1: Visualisasi Konsep */}
              {activeTab === 'visualisasi' && (
                <div key={`${activeModule.id}-vis`} className="animate-tab-enter space-y-6">
                  {VisualizerComponent && <VisualizerComponent />}

                  {/* Beginner Concept Explanation */}
                  <section className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs sm:p-6">
                    <div className="mb-3 flex items-center gap-2 text-zinc-950">
                      <BookOpen className="h-5 w-5 text-zinc-900" aria-hidden="true" />
                      <h3 className="text-lg font-bold">Ringkasan Konsep Dasar</h3>
                    </div>
                    <p className="text-sm leading-relaxed text-zinc-700">
                      {activeModule.conceptSummary.overview}
                    </p>

                    {activeModule.conceptSummary.pythonNote && (
                      <div className="mt-3 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-xs leading-relaxed text-zinc-700">
                        {activeModule.conceptSummary.pythonNote}
                      </div>
                    )}

                    <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                      {activeModule.conceptSummary.keyPoints.map((kp, idx) => (
                        <div
                          key={idx}
                          className="flex min-w-0 flex-col rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 transition-colors hover:border-zinc-400"
                        >
                          <h4 className="text-sm font-bold text-zinc-950">{kp.title}</h4>
                          <pre className="my-2.5 overflow-x-auto rounded-lg bg-zinc-950 p-3.5 font-mono text-[13px] leading-relaxed text-emerald-300 sm:text-[13.5px]">
                            {kp.code}
                          </pre>
                          <p className="text-xs leading-relaxed text-zinc-600">
                            {kp.explanation}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Detailed Breakdown of Functions / Commands in Examples */}
                    {activeModule.conceptSummary.functionBreakdown &&
                      activeModule.conceptSummary.functionBreakdown.length > 0 && (
                        <div className="mt-6 border-t border-zinc-200 pt-5">
                          <div className="mb-3 flex items-center gap-2 text-zinc-950">
                            <TerminalSquare className="h-5 w-5 text-zinc-900" aria-hidden="true" />
                            <h4 className="text-base font-bold">
                              Bedah Detail Tiap Fungsi &amp; Sintaks pada Contoh
                            </h4>
                          </div>
                          <p className="mb-4 text-xs text-zinc-600 sm:text-sm">
                            Pahami fungsi, parameter masukan, nilai kembalian, dan contoh penggunaan setiap fungsi yang muncul di modul ini:
                          </p>

                          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                            {activeModule.conceptSummary.functionBreakdown.map((fn, idx) => (
                              <div
                                key={idx}
                                className="flex min-w-0 flex-col justify-between rounded-xl border border-zinc-200 bg-white p-4 shadow-2xs transition-colors hover:border-zinc-400"
                              >
                                <div>
                                  <div className="inline-block max-w-full overflow-x-auto rounded-lg bg-zinc-950 px-3 py-1.5 font-mono text-xs font-bold text-emerald-300 sm:text-[13px]">
                                    {fn.signature}
                                  </div>

                                  <dl className="mt-3 space-y-2 text-xs leading-relaxed">
                                    <div>
                                      <dt className="font-bold text-zinc-900">Kegunaan:</dt>
                                      <dd className="text-zinc-600">{fn.purpose}</dd>
                                    </div>
                                    <div>
                                      <dt className="font-bold text-zinc-900">Parameter / Masukan:</dt>
                                      <dd className="text-zinc-600">{fn.parameters}</dd>
                                    </div>
                                    <div>
                                      <dt className="font-bold text-zinc-900">Hasil / Nilai Kembalian:</dt>
                                      <dd className="text-zinc-600">{fn.returnValue}</dd>
                                    </div>
                                  </dl>
                                </div>

                                <div className="mt-3 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-[12px] text-zinc-800 overflow-x-auto">
                                  <span className="mr-1.5 font-sans text-[11px] font-bold text-zinc-500">
                                    Contoh:
                                  </span>
                                  {fn.example}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                    {/* Jebakan Umum UAS (Semua 3 poin dari silabus) */}
                    {activeModule.conceptSummary.commonMistakes &&
                      activeModule.conceptSummary.commonMistakes.length > 0 && (
                        <div className="mt-6 border-t border-zinc-200 pt-5">
                          <div className="mb-3 flex items-center gap-2 text-amber-950">
                            <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
                            <h4 className="text-base font-bold">
                              Jebakan Umum (Fokus Tracing &amp; UAS)
                            </h4>
                          </div>
                          <div className="space-y-4">
                            {activeModule.conceptSummary.commonMistakes.map((mistake, mIdx) => (
                              <div
                                key={mIdx}
                                className="rounded-xl border border-amber-200 bg-amber-50/80 p-4"
                              >
                                <div className="text-sm font-bold text-amber-950">
                                  {mistake.title}
                                </div>
                                <div className="mt-2.5 grid grid-cols-1 gap-3 md:grid-cols-2">
                                  <div className="min-w-0 rounded-lg border border-rose-200 bg-zinc-950 p-3">
                                    <div className="mb-1 text-[11px] font-bold text-rose-400">
                                      SALAH
                                    </div>
                                    <pre className="overflow-x-auto font-mono text-[12.5px] text-rose-200 sm:text-[13px]">
                                      {mistake.wrongCode}
                                    </pre>
                                  </div>
                                  <div className="min-w-0 rounded-lg border border-emerald-200 bg-zinc-950 p-3">
                                    <div className="mb-1 text-[11px] font-bold text-emerald-400">
                                      BENAR
                                    </div>
                                    <pre className="overflow-x-auto font-mono text-[12.5px] text-emerald-200 sm:text-[13px]">
                                      {mistake.rightCode}
                                    </pre>
                                  </div>
                                </div>
                                <p className="mt-2.5 text-xs leading-relaxed text-amber-950">
                                  {mistake.explanation}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                  </section>
                </div>
              )}

              {/* Tab 2: Code Tracing */}
              {activeTab === 'tracing' && (
                <div key={`${activeModule.id}-trace`} className="animate-tab-enter">
                  <CodeTracer
                    key={activeModule.id}
                    moduleId={activeModule.id}
                    tracingCases={activeModule.tracingCases}
                  />
                </div>
              )}

              {/* Tab 3: Latihan Sintaks */}
              {activeTab === 'latihan' && (
                <div key={`${activeModule.id}-drill`} className="animate-tab-enter">
                  <SyntaxDrill
                    key={activeModule.id}
                    moduleId={activeModule.id}
                    drills={activeModule.drills}
                    challenge={activeModule.challenge}
                  />
                </div>
              )}

              {/* Module Footer Controls */}
              <footer className="mt-8 flex flex-col items-stretch justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:p-5">
                <div className="flex items-center justify-between gap-2 sm:justify-start">
                  <button
                    type="button"
                    onClick={() => prevModule && handleSelectModule(prevModule.id)}
                    disabled={!prevModule}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    {prevModule ? prevModule.shortTitle : 'Awal'}
                  </button>

                  {nextModule ? (
                    <button
                      type="button"
                      onClick={() => handleSelectModule(nextModule.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:outline-none"
                    >
                      {nextModule.shortTitle}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSelectArena}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-900 bg-zinc-900 px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800"
                    >
                      <Trophy className="h-4 w-4 text-amber-400" aria-hidden="true" />
                      Drill Exam
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleToggleComplete}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-all focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:outline-none ${
                    isCompleted
                      ? 'border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                      : 'bg-zinc-950 text-white shadow-xs hover:bg-zinc-800'
                  }`}
                >
                  {isCompleted ? (
                    <>
                      <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600" aria-hidden="true" />
                      Modul Sudah Selesai (Klik untuk batal)
                    </>
                  ) : (
                    <>
                      <Circle className="h-4.5 w-4.5" aria-hidden="true" />
                      Tandai Modul Selesai
                    </>
                  )}
                </button>
              </footer>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
