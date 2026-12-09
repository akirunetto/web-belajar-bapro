import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, StepForward, Pause, Shuffle } from 'lucide-react';

const MATRIX_2X3 = [
  [10, 20, 30],
  [40, 50, 60],
];

const MATRIX_3X3 = [
  [80, 85, 90],
  [75, 88, 92],
  [95, 78, 84],
];

export default function Array2DVisualizer() {
  const [sizeMode, setSizeMode] = useState('2x3'); // '2x3' sesuai materials.md | '3x3'
  const [matrix, setMatrix] = useState(MATRIX_2X3);
  const [step, setStep] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [inspectedCell, setInspectedCell] = useState(null);

  const rows = matrix.length;
  const cols = matrix[0].length;
  const totalCells = rows * cols;

  const activeI = step >= 0 && step < totalCells ? Math.floor(step / cols) : null;
  const activeJ = step >= 0 && step < totalCells ? step % cols : null;
  const isFinished = step >= totalCells;

  useEffect(() => {
    if (!isPlaying) return;
    if (step >= totalCells) {
      setIsPlaying(false);
      return;
    }
    const timer = setTimeout(() => {
      setStep((prev) => prev + 1);
    }, 850);
    return () => clearTimeout(timer);
  }, [isPlaying, step, totalCells]);

  const handleSizeChange = (mode) => {
    setIsPlaying(false);
    setStep(-1);
    setInspectedCell(null);
    setSizeMode(mode);
    setMatrix(mode === '2x3' ? MATRIX_2X3 : MATRIX_3X3);
  };

  const handleStepNext = () => {
    setIsPlaying(false);
    setInspectedCell(null);
    setStep((prev) => (prev < totalCells ? prev + 1 : prev));
  };

  const handleReset = () => {
    setIsPlaying(false);
    setStep(-1);
    setInspectedCell(null);
  };

  const handleRandomize = () => {
    const next = matrix.map((row) =>
      row.map(() => Math.floor(60 + Math.random() * 40))
    );
    setMatrix(next);
    handleReset();
  };

  const handleCellValueChange = (r, c, newVal) => {
    const num = Math.max(0, Math.min(100, Number(newVal) || 0));
    setMatrix((prev) =>
      prev.map((row, ri) => row.map((val, ci) => (ri === r && ci === c ? num : val)))
    );
    setInspectedCell({ r, c, val: num });
  };

  // Susun output per baris untuk memperlihatkan efek printf("\n") di luar inner loop
  const outputRows = [];
  if (step >= 0) {
    const limit = Math.min(step, totalCells - 1);
    for (let k = 0; k <= limit; k++) {
      const r = Math.floor(k / cols);
      if (!outputRows[r]) outputRows[r] = [];
      outputRows[r].push(matrix[r][k % cols]);
    }
  }

  const progressPercent =
    step < 0 ? 0 : Math.min(100, Math.round(((step + 1) / totalCells) * 100));

  return (
    <div className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-base font-bold text-zinc-950">
            Simulator Nested Loop <code className="font-mono">matriks[{rows}][{cols}]</code>
          </h3>
          <p className="text-xs text-zinc-500">
            Tekan &ldquo;Step Next&rdquo; untuk melihat pergerakan outer loop{' '}
            <code className="font-mono font-semibold text-zinc-950">i</code> (baris) dan
            inner loop <code className="font-mono font-semibold text-amber-600">j</code> (kolom).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-xl bg-zinc-100 p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => handleSizeChange('2x3')}
              className={`rounded-lg px-2.5 py-1 font-mono transition ${
                sizeMode === '2x3'
                  ? 'bg-zinc-950 text-white'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              2×3
            </button>
            <button
              type="button"
              onClick={() => handleSizeChange('3x3')}
              className={`rounded-lg px-2.5 py-1 font-mono transition ${
                sizeMode === '3x3'
                  ? 'bg-zinc-950 text-white'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              3×3
            </button>
          </div>

          <button
            type="button"
            onClick={handleStepNext}
            disabled={isFinished}
            className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-emerald-600"
          >
            <StepForward className="h-4 w-4" aria-hidden="true" />
            {step === -1 ? 'Mulai Loop' : isFinished ? 'Loop Selesai' : 'Step Next'}
          </button>

          <button
            type="button"
            onClick={() => {
              if (isFinished) setStep(0);
              setIsPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-50"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" /> Jeda
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-zinc-900" aria-hidden="true" /> Auto Play
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleRandomize}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-50"
            title="Acak angka matriks"
          >
            <Shuffle className="h-3.5 w-3.5" aria-hidden="true" /> Acak
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-50"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset
          </button>
        </div>
      </div>

      {/* Progress Bar Iterasi */}
      <div className="flex items-center gap-3">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-zinc-100">
          <div
            className="h-full rounded-full bg-zinc-950 transition-all duration-200 motion-reduce:transition-none"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <span className="font-mono text-[11px] font-semibold text-zinc-500">
          {step < 0 ? '0' : Math.min(step + 1, totalCells)}/{totalCells} sel
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Matrix Grid */}
        <div className="flex flex-col items-center justify-center overflow-x-auto rounded-2xl border border-zinc-200 bg-zinc-50/70 p-4 sm:p-5 lg:col-span-6">
          {/* Column Header Indices */}
          <div className="mb-2 flex items-center gap-1.5 pl-12 sm:gap-2 sm:pl-16">
            {Array.from({ length: cols }).map((_, colIdx) => (
              <div
                key={colIdx}
                className={`w-16 text-center font-mono text-xs font-bold transition-colors sm:w-20 ${
                  activeJ === colIdx
                    ? 'rounded-md bg-amber-100 py-0.5 text-amber-800'
                    : 'text-zinc-400'
                }`}
              >
                j = {colIdx}
              </div>
            ))}
          </div>

          <div className="space-y-1.5 sm:space-y-2">
            {matrix.map((rowArr, rIdx) => (
              <div key={rIdx} className="flex items-center gap-1.5 sm:gap-2">
                <div
                  className={`w-11 pr-1.5 text-right font-mono text-[11px] font-bold transition-colors sm:w-14 sm:pr-2 sm:text-xs ${
                    activeI === rIdx
                      ? 'rounded-md bg-zinc-950 py-1 text-white'
                      : 'text-zinc-400'
                  }`}
                >
                  i = {rIdx}
                </div>

                {rowArr.map((val, cIdx) => {
                  const isActive = activeI === rIdx && activeJ === cIdx;
                  const isRowActive = activeI === rIdx;
                  const isVisited =
                    step >= 0 && rIdx * cols + cIdx < step && !isFinished;
                  const isInspected =
                    inspectedCell?.r === rIdx && inspectedCell?.c === cIdx;

                  return (
                    <button
                      key={cIdx}
                      type="button"
                      onClick={() => setInspectedCell({ r: rIdx, c: cIdx, val })}
                      className={`relative flex h-15 w-16 flex-col items-center justify-center rounded-xl border-2 font-mono transition-all duration-150 focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:outline-none motion-reduce:transition-none sm:h-18 sm:w-20 ${
                        isActive
                          ? 'scale-105 border-zinc-950 bg-zinc-950 text-white shadow-md ring-4 ring-zinc-300'
                          : isInspected
                            ? 'border-amber-500 bg-amber-50 text-amber-900 shadow-xs'
                            : isVisited
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                              : isRowActive
                                ? 'border-zinc-400 bg-zinc-100 text-zinc-900'
                                : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400 hover:bg-zinc-50'
                      }`}
                    >
                      <span className="text-base font-bold sm:text-lg">{val}</span>
                      <span
                        className={`text-[9px] sm:text-[10px] ${
                          isActive ? 'text-zinc-300' : 'text-zinc-400'
                        }`}
                      >
                        [{rIdx}][{cIdx}]
                      </span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          <p className="mt-4 text-center text-[11px] text-zinc-500">
            Tips: Klik kotak mana saja untuk memeriksa atau mengubah nilainya.
          </p>
        </div>

        {/* Loop State & Code Inspector */}
        <div className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-6">
          <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-950 p-4 font-mono text-[13px] leading-7 text-zinc-200 sm:text-[13.5px]">
            <div className={activeI !== null ? 'font-semibold text-white' : ''}>
              for (int i = 0; i &lt; {rows}; i++) {'{'}
              {activeI !== null && (
                <span className="ml-2 rounded bg-zinc-800 px-1.5 py-0.5 text-xs text-zinc-100">
                  i = {activeI}
                </span>
              )}
            </div>
            <div className={`pl-4 ${activeJ !== null ? 'font-semibold text-amber-300' : ''}`}>
              for (int j = 0; j &lt; {cols}; j++) {'{'}
              {activeJ !== null && (
                <span className="ml-2 rounded bg-amber-500/30 px-1.5 py-0.5 text-xs text-amber-200">
                  j = {activeJ}
                </span>
              )}
            </div>
            <div
              className={`pl-8 ${
                activeI !== null && activeJ !== null
                  ? 'rounded bg-emerald-500/20 font-semibold text-emerald-300'
                  : ''
              }`}
            >
              printf(&quot;%d &quot;, matriks[i][j]);
            </div>
            <div className="pl-4">{'}'}</div>
            <div className="pl-4 text-sky-300">printf(&quot;\n&quot;);</div>
            <div>{'}'}</div>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-sm">
            <h4 className="text-xs font-bold tracking-wider text-zinc-500 uppercase">
              Status Kondisi Loop Saat Ini
            </h4>

            {step === -1 && !inspectedCell && (
              <p className="mt-2 text-zinc-600">
                Belum dimulai. Klik <strong className="text-zinc-950">Mulai Loop</strong>{' '}
                untuk menjalankan iterasi dari <code className="font-mono">i=0, j=0</code>.
              </p>
            )}

            {inspectedCell && (
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
                <div>
                  Kotak{' '}
                  <code className="font-mono font-bold">
                    matriks[{inspectedCell.r}][{inspectedCell.c}]
                  </code>{' '}
                  (Baris {inspectedCell.r + 1}, Kolom {inspectedCell.c + 1})
                </div>
                <div className="flex items-center gap-1.5">
                  <span>Ubah nilai:</span>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={inspectedCell.val}
                    onChange={(e) =>
                      handleCellValueChange(inspectedCell.r, inspectedCell.c, e.target.value)
                    }
                    className="w-16 rounded-md border border-amber-300 bg-white px-2 py-1 font-mono text-xs font-bold text-zinc-900"
                  />
                </div>
              </div>
            )}

            {activeI !== null && activeJ !== null && (
              <div className="mt-2 space-y-1.5 font-mono text-xs">
                <div className="flex items-center justify-between rounded-lg border border-zinc-200 bg-white px-3 py-2">
                  <span className="text-zinc-600">Kondisi Baris (i &lt; {rows}):</span>
                  <span className="font-bold text-zinc-950">
                    {activeI} &lt; {rows} → BENAR
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-zinc-200 bg-white px-3 py-2">
                  <span className="text-zinc-600">Kondisi Kolom (j &lt; {cols}):</span>
                  <span className="font-bold text-amber-700">
                    {activeJ} &lt; {cols} → BENAR
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-zinc-900 bg-zinc-950 px-3 py-2 text-white">
                  <span className="text-zinc-300">Akses Elemen Aktif:</span>
                  <span className="font-bold text-emerald-400">
                    matriks[{activeI}][{activeJ}] = {matrix[activeI][activeJ]}
                  </span>
                </div>
              </div>
            )}

            {isFinished && (
              <div className="mt-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs font-medium text-emerald-900">
                <code className="font-mono font-bold">i = {rows}</code> tidak memenuhi{' '}
                <code className="font-mono">i &lt; {rows}</code>, sehingga nested loop berhenti!
              </div>
            )}
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 font-mono text-xs text-zinc-300">
            <div className="mb-1.5 text-[11px] text-zinc-500">
              Output Tabel (efek <code className="text-sky-400">printf(&quot;\n&quot;)</code> di luar inner loop):
            </div>
            <div className="min-h-[40px] space-y-1">
              {outputRows.length === 0 ? (
                <span className="text-zinc-600 italic">(kosong)</span>
              ) : (
                outputRows.map((rowVals, idx) => (
                  <div key={idx} className="flex gap-2 text-emerald-400">
                    {rowVals.map((v, vi) => (
                      <span key={vi} className="rounded bg-zinc-800 px-1.5 py-0.5">
                        {v}
                      </span>
                    ))}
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
