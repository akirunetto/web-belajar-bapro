import React, { useState, useEffect, useMemo } from 'react';
import {
  PlaySquare,
  PenTool,
  Sparkles,
  RotateCcw,
  Lightbulb,
  CheckCircle2,
  XCircle,
  ShoppingBag,
  Shuffle,
  ArrowRight,
} from 'lucide-react';
import CodeTracer from './CodeTracer';
import { readStorage, writeStorage } from '../utils/storage';
import { normalizeAnswer, shuffleArray } from '../utils/quizState';

const STORAGE_VENDING_FILL_KEY = 'codeprep_uas_real_vending_fill_v2';
const STORAGE_VENDING_MODE_KEY = 'codeprep_uas_real_vending_mode_v1';

function pickRandomSlotIds(allSlots, prevSlotIds = [], count = 8) {
  const targetCount = Math.min(count, allSlots.length);
  const unseen = shuffleArray(allSlots.filter((s) => !prevSlotIds.includes(s.id)));
  if (unseen.length >= targetCount) {
    return unseen.slice(0, targetCount).map((s) => s.id);
  }
  const seen = shuffleArray(allSlots.filter((s) => prevSlotIds.includes(s.id)));
  return [...unseen, ...seen].slice(0, targetCount).map((s) => s.id);
}

function loadInitialFillState(allSlots, count) {
  const saved = readStorage(STORAGE_VENDING_FILL_KEY, null);
  const validIds = new Set(allSlots.map((s) => s.id));
  const savedSlotIds = Array.isArray(saved?.activeSlotIds)
    ? saved.activeSlotIds.filter((id) => validIds.has(id))
    : [];

  if (saved && savedSlotIds.length > 0) {
    return {
      roundNumber: typeof saved.roundNumber === 'number' ? saved.roundNumber : 1,
      activeSlotIds: savedSlotIds,
      inputs: saved.inputs && typeof saved.inputs === 'object' ? saved.inputs : {},
      isChecked: Boolean(saved.isChecked),
      showHint: Boolean(saved.showHint),
    };
  }

  return {
    roundNumber: 1,
    activeSlotIds: pickRandomSlotIds(allSlots, [], count),
    inputs: {},
    isChecked: false,
    showHint: false,
  };
}

export default function RealVendingSection({ tracingCases, fillDrill }) {
  const allSlots = useMemo(
    () => fillDrill.segments.filter((s) => s.type === 'slot'),
    [fillDrill]
  );
  const slotsPerRound = fillDrill.slotsPerRound || 8;

  const initialFill = useMemo(
    () => loadInitialFillState(allSlots, slotsPerRound),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const [roundNumber, setRoundNumber] = useState(initialFill.roundNumber);
  const [activeSlotIds, setActiveSlotIds] = useState(initialFill.activeSlotIds);
  const [inputs, setInputs] = useState(initialFill.inputs);
  const [isChecked, setIsChecked] = useState(initialFill.isChecked);
  const [showHint, setShowHint] = useState(initialFill.showHint);
  const [activeSubSection, setActiveSubSection] = useState(() => {
    const savedMode = readStorage(STORAGE_VENDING_MODE_KEY, 'both');
    return savedMode === 'trace' || savedMode === 'fill' ? savedMode : 'both';
  });

  useEffect(() => {
    writeStorage(STORAGE_VENDING_FILL_KEY, {
      roundNumber,
      activeSlotIds,
      inputs,
      isChecked,
      showHint,
    });
  }, [roundNumber, activeSlotIds, inputs, isChecked, showHint]);

  useEffect(() => {
    writeStorage(STORAGE_VENDING_MODE_KEY, activeSubSection);
  }, [activeSubSection]);

  const activeSlotSet = useMemo(() => new Set(activeSlotIds), [activeSlotIds]);

  const activeBlanks = useMemo(
    () => allSlots.filter((s) => activeSlotSet.has(s.id)),
    [allSlots, activeSlotSet]
  );

  const isBlankCorrect = (blank) => {
    const raw = inputs[blank.id] || '';
    const norm = normalizeAnswer(raw);
    if (!norm) return false;
    return blank.answers.some((ans) => normalizeAnswer(ans) === norm);
  };

  const correctCount = activeBlanks.filter(isBlankCorrect).length;
  const allCorrect = isChecked && activeBlanks.length > 0 && correctCount === activeBlanks.length;

  const handleInputChange = (blankId, value) => {
    setInputs((prev) => ({ ...prev, [blankId]: value }));
    if (isChecked) {
      setIsChecked(false);
    }
  };

  const handleResetCurrentRound = () => {
    setInputs({});
    setIsChecked(false);
    setShowHint(false);
  };

  const handleNextRandomizedRound = () => {
    setActiveSlotIds((prevIds) => pickRandomSlotIds(allSlots, prevIds, slotsPerRound));
    setRoundNumber((r) => r + 1);
    setInputs({});
    setIsChecked(false);
    setShowHint(false);
  };

  const handleFillKey = () => {
    const filled = {};
    activeBlanks.forEach((b) => {
      filled[b.id] = b.answers[0];
    });
    setInputs(filled);
    setIsChecked(true);
  };

  return (
    <section
      aria-label="Studi Kasus Nyata Vending Machine 2x2"
      className="space-y-6 rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs sm:p-6"
    >
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-zinc-200 pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-zinc-950 text-amber-400 shadow-xs">
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-zinc-950 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                REAL PROJECT CASE
              </span>
              <span className="rounded-md bg-amber-100 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-900">
                5 Materi Gabungan
              </span>
            </div>
            <h3 className="mt-1 text-lg font-extrabold tracking-tight text-zinc-950 sm:text-xl">
              Vending Machine 2x2: Code Tracing &amp; Latihan Fill the Code
            </h3>
            <p className="mt-0.5 text-xs leading-relaxed text-zinc-600 sm:text-sm">
              Latihan langsung memakai satu program C utuh yang menggabungkan{' '}
              <code className="font-mono font-semibold text-zinc-900">struct Produk</code>,{' '}
              <code className="font-mono font-semibold text-zinc-900">mesin[2][2]</code>,{' '}
              <code className="font-mono font-semibold text-zinc-900">strcpy/strcmp</code>,{' '}
              <code className="font-mono font-semibold text-zinc-900">Function</code>, dan{' '}
              <code className="font-mono font-semibold text-zinc-900">Pointer (&amp;, *, -&gt;)</code>.
            </p>
          </div>
        </div>

        {/* View filter */}
        <div className="inline-flex w-fit flex-wrap rounded-xl border border-zinc-200 bg-zinc-100 p-1">
          {[
            { id: 'both', label: 'Semua' },
            { id: 'trace', label: 'Code Tracing' },
            { id: 'fill', label: 'Fill the Code' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveSubSection(tab.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                activeSubSection === tab.id
                  ? 'bg-zinc-950 text-white shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 1. Code Tracing Section */}
      {(activeSubSection === 'both' || activeSubSection === 'trace') && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-zinc-950">
            <PlaySquare className="h-5 w-5 text-zinc-900" aria-hidden="true" />
            <h4 className="text-base font-bold sm:text-lg">
              A. Code Tracing Program Vending Machine 2x2
            </h4>
          </div>
          <CodeTracer
            key="exam-vending-real"
            moduleId="exam-vending-real"
            tracingCases={tracingCases}
          />
        </div>
      )}

      {/* Divider when showing both */}
      {activeSubSection === 'both' && <hr className="border-zinc-200" />}

      {/* 2. Fill the Code Section */}
      {(activeSubSection === 'both' || activeSubSection === 'fill') && (
        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-2.5">
              <PenTool className="mt-0.5 h-5 w-5 shrink-0 text-zinc-900" aria-hidden="true" />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="text-base font-bold text-zinc-950 sm:text-lg">
                    B. {fillDrill.title}
                  </h4>
                  <span className="rounded-md bg-zinc-950 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                    Ronde #{roundNumber}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-zinc-600 sm:text-sm">
                  {fillDrill.instruction}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-[11px] font-semibold text-zinc-700">
                {activeBlanks.length} dari {allSlots.length} Titik Kode
              </span>
              <span
                className={`inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-bold ${
                  allCorrect
                    ? 'bg-emerald-100 text-emerald-800'
                    : isChecked
                      ? 'bg-amber-100 text-amber-900'
                      : 'bg-zinc-100 text-zinc-700'
                }`}
              >
                {allCorrect ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {correctCount}/{activeBlanks.length} Tepat!
                  </>
                ) : (
                  `${correctCount}/${activeBlanks.length} Isian Tepat`
                )}
              </span>
            </div>
          </div>

          {/* Full Interactive Code Editor with Dynamically Randomized Blanks */}
          <div className="max-h-[540px] overflow-x-auto overflow-y-auto rounded-xl border border-zinc-800 bg-zinc-950 p-4 font-mono text-[13px] leading-8 text-zinc-100 sm:p-5 sm:text-[13.5px]">
            <div className="min-w-max whitespace-pre">
              {fillDrill.segments.map((seg, idx) => {
                if (seg.type === 'code' || !activeSlotSet.has(seg.id)) {
                  return <span key={idx}>{seg.text}</span>;
                }
                const blankIndex = activeBlanks.findIndex((b) => b.id === seg.id) + 1;
                const val = inputs[seg.id] || '';
                const ok = isBlankCorrect(seg);
                let borderClass =
                  'border-zinc-600 bg-zinc-900 text-amber-200 focus:border-white focus:ring-2 focus:ring-zinc-500';
                if (isChecked) {
                  borderClass = ok
                    ? 'border-emerald-400 bg-emerald-950 text-emerald-200'
                    : 'border-rose-400 bg-rose-950 text-rose-200';
                }

                return (
                  <input
                    key={seg.id}
                    type="text"
                    value={val}
                    onChange={(e) => handleInputChange(seg.id, e.target.value)}
                    placeholder={`#${blankIndex} ${seg.placeholder}`}
                    aria-label={`Isian #${blankIndex} (${seg.topic}): ${seg.placeholder}`}
                    style={{
                      width: `${Math.max((seg.widthCh || 14) + 3, val.length + 2)}ch`,
                    }}
                    className={`mx-1 inline-block rounded-md border-2 px-2 py-0.5 font-mono text-[16px] leading-tight placeholder:text-xs placeholder:text-zinc-500 focus:outline-none sm:text-[13.5px] ${borderClass}`}
                    spellCheck={false}
                    autoComplete="off"
                  />
                );
              })}
            </div>
          </div>

          {/* Hints */}
          <div>
            <button
              type="button"
              onClick={() => setShowHint((h) => !h)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-600 hover:text-zinc-950"
            >
              <Lightbulb className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
              {showHint
                ? `Sembunyikan Petunjuk ${activeBlanks.length} Isian`
                : 'Butuh Petunjuk?'}
            </button>
            {showHint && (
              <div className="mt-2 grid grid-cols-1 gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-950 md:grid-cols-2">
                {activeBlanks.map((b, idx) => (
                  <div key={b.id}>
                    <span className="font-bold">
                      Isian #{idx + 1} ({b.topic}):
                    </span>{' '}
                    {b.hint}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setIsChecked(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Periksa Semua Isian
              </button>

              <button
                type="button"
                onClick={handleResetCurrentRound}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Ulangi Ronde Ini
              </button>

              {isChecked && (
                <button
                  type="button"
                  onClick={handleNextRandomizedRound}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-950 bg-zinc-900 px-4 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-zinc-800"
                >
                  <Shuffle className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  Acak Bagian Hilang Baru (Ronde #{roundNumber + 1})
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={handleFillKey}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-2 text-xs font-bold text-zinc-800 hover:bg-zinc-100"
            >
              Isi Kunci Referensi
            </button>
          </div>

          {/* Completion CTA Banner when 8/8 correct */}
          {allCorrect && (
            <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-emerald-300 bg-emerald-50 p-4 sm:flex-row sm:items-center">
              <div>
                <h5 className="text-sm font-bold text-emerald-950">
                  Ronde #{roundNumber} Sempurna ({correctCount}/{activeBlanks.length} Tepat)!
                </h5>
                <p className="mt-0.5 text-xs text-emerald-900">
                  Klik tombol di samping untuk mengacak 8 titik kode hilang baru dari 20 titik sintaks program Vending Machine 2x2 ini.
                </p>
              </div>
              <button
                type="button"
                onClick={handleNextRandomizedRound}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-zinc-800"
              >
                <Shuffle className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                Coba Lagi &amp; Acak Kode Baru
              </button>
            </div>
          )}

          {/* Detailed Per-Blank Feedback */}
          {isChecked && (
            <div className="grid grid-cols-1 gap-2.5 pt-1 md:grid-cols-2">
              {activeBlanks.map((b, idx) => {
                const ok = isBlankCorrect(b);
                return (
                  <div
                    key={b.id}
                    className={`rounded-xl border p-3 text-xs leading-relaxed ${
                      ok
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                        : 'border-rose-200 bg-rose-50 text-rose-950'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5 font-bold">
                      <span className="inline-flex items-center gap-1.5">
                        {ok ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                        ) : (
                          <XCircle className="h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />
                        )}
                        <span>
                          Isian #{idx + 1}: {ok ? 'Tepat!' : 'Belum tepat'}
                        </span>
                      </span>
                      <span className="rounded bg-white/80 px-1.5 py-0.5 font-mono text-[10px] text-zinc-700">
                        {b.topic}
                      </span>
                    </div>
                    <p className="mt-1">
                      {ok ? (
                        b.explanation
                      ) : (
                        <>
                          <span>{b.hint}</span>
                          <span className="mt-1 block">
                            Kunci:{' '}
                            <code className="rounded bg-white px-1.5 py-0.5 font-mono font-bold">
                              {b.answers[0]}
                            </code>{' '}
                            — {b.explanation}
                          </span>
                        </>
                      )}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
