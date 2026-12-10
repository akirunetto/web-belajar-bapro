import React, { useState, useEffect, useCallback } from 'react';
import {
  CheckCircle2,
  XCircle,
  Sparkles,
  RotateCcw,
  Laptop,
  Code2,
  Eye,
  EyeOff,
  Copy,
  Check,
  HelpCircle,
  Shuffle,
  ArrowRight,
} from 'lucide-react';

import { readStorage, writeStorage } from '../utils/storage';
import {
  normalizeAnswer,
  shuffleArray,
  withMcqOptions,
  serializeQuestionRef,
} from '../utils/quizState';

const DRILL_STORAGE_PREFIX = 'codeprep_uas_drill_v1_';

function buildRoundDrills(allDrills, prevIds = []) {
  // Prioritaskan soal yang belum muncul pada ronde sebelumnya
  const unseen = allDrills.filter((d) => !prevIds.includes(d.id));
  const pool = unseen.length >= 3 ? unseen : shuffleArray(allDrills);
  const picked = shuffleArray(pool).slice(0, Math.min(3, allDrills.length));

  return picked.map((drill) => withMcqOptions(drill));
}

function hydrateRoundDrills(allDrills, savedRefs) {
  if (!Array.isArray(savedRefs) || savedRefs.length === 0) return null;
  const byId = new Map(allDrills.map((d) => [d.id, d]));
  const hydrated = savedRefs
    .map((ref) => {
      const base = byId.get(ref.id);
      return base ? withMcqOptions(base, ref.optionOrder) : null;
    })
    .filter(Boolean);
  return hydrated.length > 0 ? hydrated : null;
}

function loadInitialDrillState(moduleId, allDrills) {
  const saved = moduleId ? readStorage(`${DRILL_STORAGE_PREFIX}${moduleId}`, null) : null;
  const restoredDrills = saved ? hydrateRoundDrills(allDrills, saved.drillRefs) : null;

  if (saved && restoredDrills) {
    return {
      roundNumber: typeof saved.roundNumber === 'number' ? saved.roundNumber : 1,
      activeDrills: restoredDrills,
      inputs: saved.inputs && typeof saved.inputs === 'object' ? saved.inputs : {},
      mcqSelections:
        saved.mcqSelections && typeof saved.mcqSelections === 'object' ? saved.mcqSelections : {},
      checkedDrills:
        saved.checkedDrills && typeof saved.checkedDrills === 'object' ? saved.checkedDrills : {},
      checkedTasks:
        saved.checkedTasks && typeof saved.checkedTasks === 'object' ? saved.checkedTasks : {},
      showSolution: !!saved.showSolution,
    };
  }

  return {
    roundNumber: 1,
    activeDrills: buildRoundDrills(allDrills),
    inputs: {},
    mcqSelections: {},
    checkedDrills: {},
    checkedTasks: {},
    showSolution: false,
  };
}

export default function SyntaxDrill({ moduleId, drills, challenge }) {
  const initialState = React.useMemo(
    () => loadInitialDrillState(moduleId, drills),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [moduleId]
  );

  const [roundNumber, setRoundNumber] = useState(initialState.roundNumber);
  const [activeDrills, setActiveDrills] = useState(initialState.activeDrills);
  const [inputs, setInputs] = useState(initialState.inputs);
  const [mcqSelections, setMcqSelections] = useState(initialState.mcqSelections);
  const [checkedDrills, setCheckedDrills] = useState(initialState.checkedDrills);
  const [checkedTasks, setCheckedTasks] = useState(initialState.checkedTasks);
  const [showSolution, setShowSolution] = useState(initialState.showSolution);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!moduleId) return;
    writeStorage(`${DRILL_STORAGE_PREFIX}${moduleId}`, {
      roundNumber,
      drillRefs: activeDrills.map(serializeQuestionRef),
      inputs,
      mcqSelections,
      checkedDrills,
      checkedTasks,
      showSolution,
    });
  }, [
    moduleId,
    roundNumber,
    activeDrills,
    inputs,
    mcqSelections,
    checkedDrills,
    checkedTasks,
    showSolution,
  ]);

  const handleLoadNewSet = useCallback(() => {
    const currentIds = activeDrills.map((d) => d.id);
    setActiveDrills(buildRoundDrills(drills, currentIds));
    setRoundNumber((r) => r + 1);
    setInputs({});
    setMcqSelections({});
    setCheckedDrills({});
  }, [activeDrills, drills]);

  const handleSwapSingleDrill = (drillId) => {
    const activeIds = activeDrills.map((d) => d.id);
    const candidates = drills.filter((d) => !activeIds.includes(d.id));
    if (candidates.length === 0) {
      handleLoadNewSet();
      return;
    }
    const replacementRaw =
      candidates[Math.floor(Math.random() * candidates.length)];
    const replacement = withMcqOptions(replacementRaw);

    setActiveDrills((prev) =>
      prev.map((d) => (d.id === drillId ? replacement : d))
    );
    setInputs((prev) => ({ ...prev, [drillId]: {} }));
    setMcqSelections((prev) => ({ ...prev, [drillId]: null }));
    setCheckedDrills((prev) => ({ ...prev, [drillId]: false }));
  };

  const handleInputChange = (drillId, blankId, value) => {
    setInputs((prev) => ({
      ...prev,
      [drillId]: {
        ...(prev[drillId] || {}),
        [blankId]: value,
      },
    }));
    if (checkedDrills[drillId]) {
      setCheckedDrills((prev) => ({ ...prev, [drillId]: false }));
    }
  };

  const handleMcqSelect = (drillId, optionUid) => {
    setMcqSelections((prev) => ({ ...prev, [drillId]: optionUid }));
    if (checkedDrills[drillId]) {
      setCheckedDrills((prev) => ({ ...prev, [drillId]: false }));
    }
  };

  const handleCheckDrill = (drillId) => {
    setCheckedDrills((prev) => ({ ...prev, [drillId]: true }));
  };

  const handleResetDrill = (drillId) => {
    setInputs((prev) => ({ ...prev, [drillId]: {} }));
    setMcqSelections((prev) => ({ ...prev, [drillId]: null }));
    setCheckedDrills((prev) => ({ ...prev, [drillId]: false }));
  };

  const isBlankCorrect = (drillId, segment) => {
    const raw = inputs[drillId]?.[segment.id] || '';
    const norm = normalizeAnswer(raw);
    if (!norm) return false;
    return segment.answers.some((ans) => normalizeAnswer(ans) === norm);
  };

  const handleCopySolution = async () => {
    try {
      await navigator.clipboard.writeText(challenge.solutionCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const allDrillsChecked =
    activeDrills.length > 0 && activeDrills.every((d) => !!checkedDrills[d.id]);

  return (
    <div className="space-y-8">
      {/* Level 1: Varied Drills with Rotation & Shuffled Options */}
      <section className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-zinc-950 text-white">
              <Code2 className="h-4.5 w-4.5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-zinc-950">
                Latihan Variatif (Ronde #{roundNumber})
              </h3>
              <p className="text-xs text-zinc-500">
                Menampilkan {activeDrills.length} dari {drills.length} bank soal variatif. Jawaban pilihan ganda otomatis diacak.
              </p>
            </div>
          </div>

          {!allDrillsChecked && (
            <button
              type="button"
              onClick={handleLoadNewSet}
              className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-3.5 py-2 text-xs font-bold text-zinc-900 shadow-2xs transition-colors hover:bg-zinc-100"
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              Acak Set Soal Baru
            </button>
          )}
        </div>

        <div className="space-y-5">
          {activeDrills.map((drill, idx) => {
            const isChecked = !!checkedDrills[drill.id];
            const isMcq = drill.type === 'mcq';

            const blanks = !isMcq
              ? drill.segments.filter((s) => s.type === 'blank')
              : [];
            const correctCount = blanks.filter((b) =>
              isBlankCorrect(drill.id, b)
            ).length;

            const selectedOptUid = mcqSelections[drill.id];
            const selectedOpt = isMcq
              ? drill.options.find((o) => o.uid === selectedOptUid)
              : null;

            const allCorrect =
              isChecked &&
              (isMcq ? !!selectedOpt?.isCorrect : correctCount === blanks.length);

            return (
              <div
                key={drill.id}
                className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs"
              >
                <div className="border-b border-zinc-100 bg-zinc-50/80 px-4 py-3.5 sm:px-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-zinc-200 px-2 py-0.5 font-mono text-[11px] font-bold text-zinc-800">
                        Soal {idx + 1}
                      </span>
                      {drill.levelLabel && (
                        <span className="rounded-md bg-zinc-900 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                          {drill.levelLabel}
                        </span>
                      )}
                      <h4 className="font-bold text-zinc-950">{drill.title}</h4>
                    </div>

                    {isChecked && (
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          allCorrect
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {allCorrect ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> Tepat!
                          </>
                        ) : isMcq ? (
                          <>
                            <XCircle className="h-3.5 w-3.5" aria-hidden="true" /> Belum Tepat
                          </>
                        ) : (
                          `${correctCount} / ${blanks.length} Benar`
                        )}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-zinc-600">{drill.instruction}</p>
                </div>

                {isMcq ? (
                  <div className="space-y-4 p-4 sm:p-5">
                    {drill.code && (
                      <pre className="overflow-x-auto rounded-xl bg-zinc-950 p-4 font-mono text-[13.5px] leading-relaxed text-zinc-100 sm:text-[14px]">
                        {drill.code}
                      </pre>
                    )}

                    <div className="grid grid-cols-1 gap-2.5">
                      {drill.options.map((opt) => {
                        const selected = selectedOptUid === opt.uid;
                        let optStyle =
                          'border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400 hover:bg-zinc-50';
                        if (selected && !isChecked) {
                          optStyle = 'border-zinc-950 bg-zinc-950 text-white';
                        } else if (isChecked && opt.isCorrect) {
                          optStyle =
                            'border-emerald-500 bg-emerald-50 text-emerald-950';
                        } else if (isChecked && selected && !opt.isCorrect) {
                          optStyle = 'border-rose-400 bg-rose-50 text-rose-950';
                        }

                        return (
                          <button
                            key={opt.uid}
                            type="button"
                            onClick={() => handleMcqSelect(drill.id, opt.uid)}
                            className={`flex items-start gap-3 rounded-xl border-2 px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${optStyle}`}
                          >
                            <span
                              className={`mt-0.5 flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded font-mono text-xs font-bold ${
                                selected && !isChecked
                                  ? 'bg-zinc-800 text-white'
                                  : 'bg-zinc-100 text-zinc-700'
                              }`}
                            >
                              {opt.letter}
                            </span>
                            <span className="flex-1">{opt.text}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="overflow-x-auto bg-zinc-950 p-4 font-mono text-[13.5px] leading-8 text-zinc-100 sm:p-5 sm:text-[14px]">
                    <div className="min-w-max whitespace-pre">
                      {drill.segments.map((seg, sIdx) => {
                        if (seg.type === 'code') {
                          return <span key={sIdx}>{seg.text}</span>;
                        }
                        const val = inputs[drill.id]?.[seg.id] || '';
                        const correct = isBlankCorrect(drill.id, seg);

                        let inputBorder =
                          'border-zinc-600 bg-zinc-900 text-amber-200 focus:border-white focus:ring-2 focus:ring-zinc-500';
                        if (isChecked) {
                          inputBorder = correct
                            ? 'border-emerald-400 bg-emerald-950/80 text-emerald-200'
                            : 'border-rose-400 bg-rose-950/80 text-rose-200';
                        }

                        return (
                          <input
                            key={seg.id}
                            type="text"
                            value={val}
                            onChange={(e) =>
                              handleInputChange(drill.id, seg.id, e.target.value)
                            }
                            placeholder={seg.placeholder}
                            style={{
                              width: `${Math.max(seg.widthCh || 12, val.length + 2)}ch`,
                            }}
                            className={`mx-1 inline-block rounded-md border-2 px-2 py-0.5 font-mono text-[16px] leading-tight placeholder:text-xs placeholder:text-zinc-500 focus:outline-none sm:text-[14px] ${inputBorder}`}
                            spellCheck={false}
                            autoComplete="off"
                          />
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Action & Feedback */}
                <div className="space-y-3 bg-white px-4 py-4 sm:px-5">
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCheckDrill(drill.id)}
                        disabled={isMcq && !selectedOptUid}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Sparkles className="h-4 w-4" aria-hidden="true" />
                        Periksa Jawaban
                      </button>
                      <button
                        type="button"
                        onClick={() => handleResetDrill(drill.id)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
                      >
                        <RotateCcw className="h-4 w-4" aria-hidden="true" />
                        Ulangi
                      </button>
                    </div>

                    {isChecked && (
                      <button
                        type="button"
                        onClick={() => handleSwapSingleDrill(drill.id)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-900 bg-zinc-100 px-3 py-2 text-xs font-bold text-zinc-950 transition-colors hover:bg-zinc-200"
                      >
                        <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                        Soal Lain (Variasi Baru)
                      </button>
                    )}
                  </div>

                  {isChecked && isMcq && (
                    <div
                      className={`rounded-xl border p-3.5 text-xs leading-relaxed sm:text-sm ${
                        allCorrect
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                          : 'border-rose-200 bg-rose-50 text-rose-950'
                      }`}
                    >
                      <span className="font-bold">Penjelasan: </span>
                      {drill.explanation}
                    </div>
                  )}

                  {isChecked && !isMcq && (
                    <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2">
                      {blanks.map((blank, bIdx) => {
                        const ok = isBlankCorrect(drill.id, blank);
                        return (
                          <div
                            key={blank.id}
                            className={`rounded-xl border p-3 text-xs leading-relaxed ${
                              ok
                                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                                : 'border-rose-200 bg-rose-50 text-rose-900'
                            }`}
                          >
                            <div className="flex items-center gap-1.5 font-bold">
                              {ok ? (
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                              ) : (
                                <XCircle className="h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />
                              )}
                              <span>
                                Isian #{bIdx + 1}: {ok ? 'Tepat!' : 'Belum tepat'}
                              </span>
                            </div>
                            <p className="mt-1">
                              {ok ? (
                                blank.explanation
                              ) : (
                                <>
                                  <span className="font-semibold">Petunjuk:</span>{' '}
                                  {blank.hint}{' '}
                                  <span className="mt-1 block text-rose-800">
                                    Kunci:{' '}
                                    <code className="rounded bg-white/80 px-1.5 py-0.5 font-mono font-bold">
                                      {blank.answers[0]}
                                    </code>{' '}
                                    — {blank.explanation}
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
              </div>
            );
          })}
        </div>

        {/* Prompt untuk lanjut ke set soal berbeda setelah selesai */}
        {allDrillsChecked && (
          <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-zinc-900 bg-zinc-950 p-4 text-white sm:flex-row sm:items-center sm:p-5">
            <div>
              <div className="text-sm font-bold">
                Ronde #{roundNumber} selesai diperiksa!
              </div>
              <p className="text-xs text-zinc-300">
                Ingin latihan lagi? Muat set soal baru dengan variasi pertanyaan berbeda dari bank soal.
              </p>
            </div>
            <button
              type="button"
              onClick={handleLoadNewSet}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-zinc-950 transition hover:bg-zinc-200"
            >
              <span>Kerjakan Set Soal Berbeda</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </section>

      {/* Level 2: Tantangan Mandiri (IDE Lokal) */}
      {challenge && (
        <section className="rounded-2xl border-2 border-zinc-200 bg-zinc-50/70 p-5 shadow-xs sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-950 text-white">
                <Laptop className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <span className="inline-block rounded-md bg-zinc-200 px-2 py-0.5 text-[11px] font-bold tracking-wide text-zinc-800 uppercase">
                  Tantangan Mandiri (IDE Lokal)
                </span>
                <h3 className="mt-1 text-lg font-bold text-zinc-950">
                  {challenge.title}
                </h3>
              </div>
            </div>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-zinc-700">
            {challenge.scenario}
          </p>

          <div className="mt-4 rounded-xl border border-zinc-200 bg-white p-4">
            <h4 className="mb-2.5 text-xs font-bold tracking-wider text-zinc-500 uppercase">
              Checklist Spesifikasi (Coba di DevC++ / VS Code Anda)
            </h4>
            <ul className="space-y-2">
              {challenge.checklist.map((item, idx) => {
                const checked = !!checkedTasks[idx];
                return (
                  <li key={idx}>
                    <label className="flex cursor-pointer items-start gap-2.5 rounded-lg p-1.5 transition hover:bg-zinc-50">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          setCheckedTasks((prev) => ({ ...prev, [idx]: !prev[idx] }))
                        }
                        className="mt-0.5 h-4 w-4 rounded border-zinc-300 text-zinc-950 focus:ring-zinc-900"
                      />
                      <span
                        className={`text-sm ${
                          checked ? 'text-zinc-400 line-through' : 'text-zinc-700'
                        }`}
                      >
                        {item}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-4">
            <button
              type="button"
              onClick={() => setShowSolution((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-900 shadow-2xs transition hover:bg-zinc-100"
            >
              {showSolution ? (
                <>
                  <EyeOff className="h-4 w-4" aria-hidden="true" /> Sembunyikan Referensi Solusi
                </>
              ) : (
                <>
                  <Eye className="h-4 w-4" aria-hidden="true" /> Lihat Referensi Solusi
                </>
              )}
            </button>

            {showSolution && (
              <div className="mt-4 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-100">
                <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900 px-4 py-2.5">
                  <span className="font-mono text-xs text-zinc-400">
                    referensi_solusi
                  </span>
                  <button
                    type="button"
                    onClick={handleCopySolution}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-800 px-2.5 py-1 text-xs font-medium text-zinc-200 hover:bg-zinc-700"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" /> Tersalin
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" /> Salin Kode
                      </>
                    )}
                  </button>
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-[13.5px] leading-relaxed text-zinc-100 sm:text-[14px]">
                  {challenge.solutionCode}
                </pre>
                {challenge.solutionNotes && (
                  <div className="flex items-start gap-2 border-t border-zinc-800 bg-zinc-900/70 px-4 py-3 text-xs text-amber-200">
                    <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                    <span>{challenge.solutionNotes}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
