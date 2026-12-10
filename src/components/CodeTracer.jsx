import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  RotateCcw,
  StepBack,
  Terminal,
  Eye,
  EyeOff,
  Lightbulb,
  HelpCircle,
  CheckCircle2,
  XCircle,
} from 'lucide-react';

import { readStorage, writeStorage } from '../utils/storage';

const TRACER_STORAGE_PREFIX = 'codeprep_uas_tracer_v1_';

function loadInitialTracerState(moduleId, tracingCases) {
  const saved = moduleId ? readStorage(`${TRACER_STORAGE_PREFIX}${moduleId}`, null) : null;
  const maxIdx = Math.max(0, (tracingCases?.length || 1) - 1);
  const caseIdx =
    saved && typeof saved.selectedCaseIdx === 'number' && saved.selectedCaseIdx >= 0 && saved.selectedCaseIdx <= maxIdx
      ? saved.selectedCaseIdx
      : 0;
  const maxStep = Math.max(0, (tracingCases?.[caseIdx]?.steps?.length || 1) - 1);
  const stepIdx =
    saved && typeof saved.stepIndex === 'number' && saved.stepIndex >= -1 && saved.stepIndex <= maxStep
      ? saved.stepIndex
      : -1;

  return {
    selectedCaseIdx: caseIdx,
    stepIndex: stepIdx,
    userGuess: saved && typeof saved.userGuess === 'string' ? saved.userGuess : '',
    showAnswer: Boolean(saved?.showAnswer),
  };
}

export default function CodeTracer({ moduleId, tracingCases }) {
  const initialState = React.useMemo(
    () => loadInitialTracerState(moduleId, tracingCases),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [moduleId]
  );

  const [selectedCaseIdx, setSelectedCaseIdx] = useState(initialState.selectedCaseIdx);
  const [stepIndex, setStepIndex] = useState(initialState.stepIndex); // -1 = sebelum eksekusi
  const [userGuess, setUserGuess] = useState(initialState.userGuess);
  const [showAnswer, setShowAnswer] = useState(initialState.showAnswer);

  const activeCase = tracingCases[selectedCaseIdx] || tracingCases[0];
  const activeLineRef = useRef(null);

  useEffect(() => {
    if (!moduleId) return;
    writeStorage(`${TRACER_STORAGE_PREFIX}${moduleId}`, {
      selectedCaseIdx,
      stepIndex,
      userGuess,
      showAnswer,
    });
  }, [moduleId, selectedCaseIdx, stepIndex, userGuess, showAnswer]);

  useEffect(() => {
    if (stepIndex >= 0 && activeLineRef.current) {
      activeLineRef.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [stepIndex, selectedCaseIdx]);

  if (!activeCase) return null;

  const totalSteps = activeCase.steps.length;
  const currentStep = stepIndex >= 0 ? activeCase.steps[stepIndex] : null;
  const isFinished = stepIndex === totalSteps - 1;
  const tracePercent = Math.round(((stepIndex + 1) / totalSteps) * 100);

  const normalizedGuess = userGuess.trim().toLowerCase();
  const normalizedExpected = activeCase.expectedOutput.trim().toLowerCase();
  const hasGuess = normalizedGuess.length > 0;
  const isGuessExact = hasGuess && normalizedGuess === normalizedExpected;

  const handleNextLine = () => {
    if (stepIndex < totalSteps - 1) {
      setStepIndex((prev) => prev + 1);
    }
  };

  const handlePrevLine = () => {
    if (stepIndex >= 0) {
      setStepIndex((prev) => prev - 1);
    }
  };

  const handleReset = () => {
    setStepIndex(-1);
  };

  return (
    <div className="space-y-5">
      {tracingCases.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {tracingCases.map((tc, idx) => (
            <button
              key={tc.id}
              type="button"
              onClick={() => {
                setSelectedCaseIdx(idx);
                setStepIndex(-1);
                setUserGuess('');
                setShowAnswer(false);
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors ${
                idx === selectedCaseIdx
                  ? 'bg-zinc-950 text-white'
                  : 'border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100'
              }`}
            >
              <span>
                Kasus {idx + 1}: {tc.title}
              </span>
              {tc.isRealWorld && (
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                    idx === selectedCaseIdx
                      ? 'bg-emerald-500 text-zinc-950'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  Program Nyata
                </span>
              )}
              {tc.isVendingCase && (
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                    idx === selectedCaseIdx
                      ? 'bg-amber-400 text-zinc-950'
                      : 'bg-amber-100 text-amber-900'
                  }`}
                >
                  Vending Machine
                </span>
              )}
            </button>
          ))}
        </div>
      )}

      {/* Header & Guess Prompt */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <span className="inline-block rounded-md bg-zinc-950 px-2.5 py-1 text-xs font-semibold text-white">
              Latihan Membaca Kode
            </span>
            <h3 className="mt-2 text-lg font-bold text-zinc-950">{activeCase.title}</h3>
            <p className="mt-1 text-sm text-zinc-600">{activeCase.description}</p>
          </div>
          <div className="shrink-0 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-xs font-medium text-zinc-600">
            <div>
              Langkah:{' '}
              <span className="font-mono font-bold text-zinc-950">
                {stepIndex + 1} / {totalSteps}
              </span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 sm:w-24">
              <div
                className="h-full rounded-full bg-zinc-950 transition-all duration-200"
                style={{ width: `${tracePercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Tebak Output sebelum menjalankan */}
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/75 p-4">
          <div className="flex items-start gap-2.5">
            <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-amber-950">
                {activeCase.question}
              </p>
              <div className="mt-2.5 flex flex-col gap-2 sm:flex-row sm:items-center">
                <input
                  type="text"
                  value={userGuess}
                  onChange={(e) => setUserGuess(e.target.value)}
                  placeholder="Ketik tebakan output kamu di sini (opsional)..."
                  className="min-w-0 flex-1 rounded-lg border border-amber-300 bg-white px-3 py-1.5 font-mono text-sm text-zinc-900 placeholder:font-sans placeholder:text-zinc-400 focus:border-zinc-950 focus:ring-2 focus:ring-zinc-300 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowAnswer((prev) => !prev)}
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-semibold text-amber-950 transition-colors hover:bg-amber-100"
                >
                  {showAnswer ? (
                    <>
                      <EyeOff className="h-4 w-4" aria-hidden="true" /> Sembunyikan Kunci
                    </>
                  ) : (
                    <>
                      <Eye className="h-4 w-4" aria-hidden="true" /> Lihat Kunci &amp; Logika
                    </>
                  )}
                </button>
              </div>
              {showAnswer && (
                <div className="mt-3 rounded-lg border border-emerald-200 bg-white p-3 text-sm">
                  <div className="flex flex-wrap items-center gap-1.5 font-semibold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Output yang Benar:</span>
                    <code className="rounded bg-emerald-50 px-2 py-0.5 font-mono text-emerald-800">
                      {activeCase.expectedOutput}
                    </code>
                    {hasGuess && (
                      <span
                        className={`ml-auto inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold ${
                          isGuessExact
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {isGuessExact ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> Tebakanmu Persis!
                          </>
                        ) : (
                          <>
                            <XCircle className="h-3.5 w-3.5" aria-hidden="true" /> Tebakanmu berbeda
                          </>
                        )}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-zinc-700">{activeCase.logicSummary}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Tracing Split Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Code Viewer + Controls */}
        <div className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 shadow-sm lg:col-span-7">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 bg-zinc-900 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              <span className="ml-2 font-mono text-xs text-zinc-400">
                {activeCase.language === 'bash' ? 'terminal.sh' : 'program.c'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handlePrevLine}
                disabled={stepIndex < 0}
                className="inline-flex items-center gap-1 rounded-lg bg-zinc-800 px-2.5 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <StepBack className="h-3.5 w-3.5" aria-hidden="true" />
                Mundur
              </button>
              <button
                type="button"
                onClick={handleNextLine}
                disabled={isFinished}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-1.5 text-xs font-bold text-zinc-950 transition-colors hover:bg-zinc-200 disabled:cursor-not-allowed disabled:bg-emerald-500 disabled:text-white"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                {stepIndex === -1
                  ? 'Mulai Trace'
                  : isFinished
                    ? 'Selesai!'
                    : 'Next Line'}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:bg-zinc-800"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>
          </div>

          {/* Code Lines */}
          <div className="max-h-[460px] flex-1 overflow-x-auto overflow-y-auto py-3 font-mono text-[13.5px] leading-7 sm:text-[14px]">
            {activeCase.lines.map((lineText, idx) => {
              const lineNum = idx + 1;
              const isCurrent = currentStep?.line === lineNum;
              return (
                <div
                  key={lineNum}
                  ref={isCurrent ? activeLineRef : null}
                  className={`flex items-center px-3 transition-colors duration-150 sm:px-4 ${
                    isCurrent
                      ? 'border-l-4 border-amber-400 bg-amber-400/15 text-amber-100'
                      : 'border-l-4 border-transparent text-zinc-300'
                  }`}
                >
                  <span
                    className={`mr-3 w-5 shrink-0 text-right text-xs select-none sm:mr-4 sm:w-6 ${
                      isCurrent ? 'font-bold text-amber-300' : 'text-zinc-600'
                    }`}
                  >
                    {lineNum}
                  </span>
                  <span className="mr-2 w-4 shrink-0 text-xs text-amber-400 select-none">
                    {isCurrent ? '▶' : ''}
                  </span>
                  <pre className="whitespace-pre font-mono">{lineText}</pre>
                </div>
              );
            })}
          </div>

          {/* Step Explanation Banner */}
          <div className="border-t border-zinc-800 bg-zinc-900/90 px-4 py-3.5">
            <div className="flex items-start gap-2.5">
              <Lightbulb className="mt-0.5 h-4.5 w-4.5 shrink-0 text-amber-400" aria-hidden="true" />
              <p className="text-xs leading-relaxed text-zinc-200 sm:text-sm">
                {currentStep
                  ? currentStep.note
                  : 'Klik tombol "Mulai Trace" atau "Next Line" untuk mengeksekusi kode baris demi baris dan memantau isi memori.'}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Variable Watch & Console Output */}
        <div className="flex min-w-0 flex-col gap-5 lg:col-span-5">
          {/* Variable Watch Table */}
          <div className="flex-1 rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs">
            <div className="mb-3 flex items-center justify-between">
              <h4 className="text-sm font-bold text-zinc-950">
                Variable Watch (Isi Memori)
              </h4>
              <span className="rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-600">
                Real-time
              </span>
            </div>

            {!currentStep || currentStep.variables.length === 0 ? (
              <div className="flex h-36 items-center justify-center rounded-xl border border-dashed border-zinc-200 bg-zinc-50 px-4 text-center text-xs text-zinc-500">
                {stepIndex === -1
                  ? 'Belum ada variabel di memori. Tekan "Mulai Trace" untuk memulai.'
                  : 'Belum ada variabel lokal pada baris ini.'}
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-zinc-200">
                <table className="w-full text-left text-sm">
                  <thead className="bg-zinc-50 text-xs font-semibold text-zinc-600">
                    <tr>
                      <th className="px-3 py-2">Variabel</th>
                      <th className="px-3 py-2">Tipe</th>
                      <th className="px-3 py-2">Nilai Saat Ini</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 font-mono text-[13px]">
                    {currentStep.variables.map((v) => (
                      <tr
                        key={v.name}
                        className={`transition-colors ${
                          v.changed ? 'bg-emerald-50/80' : 'bg-white'
                        }`}
                      >
                        <td className="px-3 py-2.5 font-semibold text-zinc-900">
                          <div>{v.name}</div>
                          {v.address && (
                            <div className="text-[11px] font-normal text-zinc-400">
                              @{v.address}
                            </div>
                          )}
                        </td>
                        <td className="px-3 py-2.5 text-xs text-zinc-500">{v.type}</td>
                        <td className="px-3 py-2.5">
                          <span
                            className={`inline-block rounded-md px-2 py-0.5 font-semibold ${
                              v.changed
                                ? 'bg-emerald-100 text-emerald-800 ring-1 ring-emerald-300'
                                : 'bg-zinc-100 text-zinc-800'
                            }`}
                          >
                            {v.value}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Console Output */}
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4 text-zinc-100 shadow-xs">
            <div className="mb-2.5 flex items-center gap-2 border-b border-zinc-800 pb-2 text-xs font-semibold text-zinc-400">
              <Terminal className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              Console Output
            </div>
            <div className="min-h-[96px] overflow-x-auto font-mono text-[13.5px] leading-relaxed sm:text-[14px]">
              {!currentStep || currentStep.output.length === 0 ? (
                <span className="text-xs text-zinc-500 italic">
                  (Belum ada output tercetak...)
                </span>
              ) : (
                currentStep.output.map((line, i) => (
                  <div key={i} className="text-emerald-400">
                    <span className="mr-2 text-zinc-600 select-none">&gt;</span>
                    {line}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
