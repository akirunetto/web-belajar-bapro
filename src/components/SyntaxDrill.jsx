import React, { useState, useEffect } from 'react';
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
} from 'lucide-react';

function normalizeAnswer(str) {
  return str.trim().replace(/\s+/g, ' ');
}

export default function SyntaxDrill({ drills, challenge }) {
  // fill inputs: { [drillId]: { [blankId]: string } }
  const [inputs, setInputs] = useState({});
  // mcq selections: { [drillId]: optionId }
  const [mcqSelections, setMcqSelections] = useState({});
  // checked state: { [drillId]: boolean }
  const [checkedDrills, setCheckedDrills] = useState({});
  // checklist state for mini-project
  const [checkedTasks, setCheckedTasks] = useState({});
  const [showSolution, setShowSolution] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setInputs({});
    setMcqSelections({});
    setCheckedDrills({});
    setCheckedTasks({});
    setShowSolution(false);
    setCopied(false);
  }, [drills, challenge]);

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

  const handleMcqSelect = (drillId, optionId) => {
    setMcqSelections((prev) => ({ ...prev, [drillId]: optionId }));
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

  return (
    <div className="space-y-8">
      {/* Level 1: Varied Drills (Fill-in-the-Blank + Tebak Output / Bug Hunter) */}
      <section className="space-y-5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-zinc-950 text-white">
            <Code2 className="h-4.5 w-4.5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-zinc-950">
              Latihan Variatif: Lengkapi Kode, Tebak Output &amp; Bug Hunter
            </h3>
            <p className="text-xs text-zinc-500">
              Kerjakan seluruh variasi soal di bawah, lalu tekan &ldquo;Periksa Jawaban&rdquo;.
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {drills.map((drill) => {
            const isChecked = !!checkedDrills[drill.id];
            const isMcq = drill.type === 'mcq';

            const blanks = !isMcq
              ? drill.segments.filter((s) => s.type === 'blank')
              : [];
            const correctCount = blanks.filter((b) =>
              isBlankCorrect(drill.id, b)
            ).length;

            const selectedOptId = mcqSelections[drill.id];
            const selectedOpt = isMcq
              ? drill.options.find((o) => o.id === selectedOptId)
              : null;

            const allCorrect = isChecked && (isMcq ? !!selectedOpt?.isCorrect : correctCount === blanks.length);

            return (
              <div
                key={drill.id}
                className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs"
              >
                <div className="border-b border-zinc-100 bg-zinc-50/80 px-4 py-3.5 sm:px-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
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
                        const selected = selectedOptId === opt.id;
                        let optStyle =
                          'border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400 hover:bg-zinc-50';
                        if (selected && !isChecked) {
                          optStyle = 'border-zinc-950 bg-zinc-950 text-white';
                        } else if (isChecked && opt.isCorrect) {
                          optStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                        } else if (isChecked && selected && !opt.isCorrect) {
                          optStyle = 'border-rose-400 bg-rose-50 text-rose-950';
                        }

                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => handleMcqSelect(drill.id, opt.id)}
                            className={`flex items-start gap-3 rounded-xl border-2 px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${optStyle}`}
                          >
                            <span
                              className={`mt-0.5 flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded font-mono text-xs font-bold uppercase ${
                                selected && !isChecked
                                  ? 'bg-zinc-800 text-white'
                                  : 'bg-zinc-100 text-zinc-700'
                              }`}
                            >
                              {opt.id}
                            </span>
                            <span className="flex-1">{opt.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="overflow-x-auto bg-zinc-950 p-4 font-mono text-[13.5px] leading-8 text-zinc-100 sm:p-5 sm:text-[14px]">
                    <div className="min-w-max whitespace-pre">
                      {drill.segments.map((seg, idx) => {
                        if (seg.type === 'code') {
                          return <span key={idx}>{seg.text}</span>;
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
                            className={`mx-1 inline-block rounded-md border-2 px-2 py-0.5 font-mono text-[13.5px] leading-tight placeholder:text-xs placeholder:text-zinc-500 focus:outline-none sm:text-[14px] ${inputBorder}`}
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
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleCheckDrill(drill.id)}
                      disabled={isMcq && !selectedOptId}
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
                                  <span className="font-semibold">Petunjuk:</span> {blank.hint}{' '}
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

          {/* Checklist Spesifikasi */}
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

          {/* Toggle Referensi Solusi */}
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
