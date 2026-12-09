import React, { useState } from 'react';
import { ArrowRight, RotateCcw, StepForward, ArrowLeft } from 'lucide-react';

export default function FunctionVisualizer() {
  const [mode, setMode] = useState('return'); // 'return' | 'void'
  const [inputVal, setInputVal] = useState(70);
  const [step, setStep] = useState(0);

  const bonus = 15;
  const computedResult = inputVal + bonus;

  const stepsInfo =
    mode === 'return'
      ? [
          {
            title: 'Kondisi Awal di main()',
            desc: `Variabel lokal skor di main() diinisialisasi dengan nilai ${inputVal}. Fungsi tambahBonus() belum dipanggil.`,
          },
          {
            title: 'Pass by Value: Argumen Dikirim',
            desc: `main() memanggil tambahBonus(skor). Nilai ${inputVal} disalin (copy) ke parameter x milik tambahBonus().`,
          },
          {
            title: 'Proses di Local Scope Fungsi',
            desc: `Di dalam tambahBonus(), x = x + ${bonus} menjadi ${computedResult}. Perhatikan bahwa skor di main() TETAP ${inputVal}!`,
          },
          {
            title: 'Return Mengembalikan Hasil',
            desc: `Perintah return ${computedResult} mengirim nilai keluar ke main(), dan ruang memori fungsi tambahBonus() dibersihkan.`,
          },
          {
            title: 'Hasil Disimpan di main()',
            desc: `Variabel hasil di main() menerima nilai kembalian ${computedResult}.`,
          },
        ]
      : [
          {
            title: 'Kondisi Awal di main()',
            desc: `Variabel lokal skor di main() bernilai ${inputVal}. Kita akan memanggil fungsi void cetakNaik(skor).`,
          },
          {
            title: 'Pass by Value ke Fungsi Void',
            desc: `Nilai ${inputVal} disalin ke parameter x pada fungsi cetakNaik(int x).`,
          },
          {
            title: 'Aksi di Dalam Fungsi Void',
            desc: `x diubah menjadi ${computedResult} hanya di scope lokal lalu dicetak ke layar. skor asli di main() tetap ${inputVal}.`,
          },
          {
            title: 'Selesai Tanpa Return',
            desc: `Karena bertipe void, fungsi selesai dan tidak mengembalikan nilai apa pun ke main().`,
          },
        ];

  const maxStep = stepsInfo.length - 1;

  const handleModeChange = (nextMode) => {
    setMode(nextMode);
    setStep(0);
  };

  return (
    <div className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-base font-bold text-zinc-950">
            Alur Pemanggilan Fungsi: Pass by Value &amp; Return
          </h3>
          <p className="text-xs text-zinc-500">
            Lihat bagaimana data dikirim dari <code className="font-mono">main()</code> ke fungsi lain dan perbedaan <code className="font-mono">return</code> vs <code className="font-mono">void</code>.
          </p>
        </div>

        <div className="flex w-fit rounded-xl bg-zinc-100 p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => handleModeChange('return')}
            className={`rounded-lg px-3 py-1.5 transition ${
              mode === 'return'
                ? 'bg-zinc-950 text-white shadow-2xs'
                : 'text-zinc-600 hover:text-zinc-950'
            }`}
          >
            Fungsi Return (int)
          </button>
          <button
            type="button"
            onClick={() => handleModeChange('void')}
            className={`rounded-lg px-3 py-1.5 transition ${
              mode === 'void'
                ? 'bg-zinc-950 text-white shadow-2xs'
                : 'text-zinc-600 hover:text-zinc-950'
            }`}
          >
            Fungsi Void
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3">
        <div className="flex items-center gap-2 text-xs">
          <label htmlFor="fn-input" className="font-semibold text-zinc-700">
            Nilai awal <code className="font-mono">skor</code>:
          </label>
          <input
            id="fn-input"
            type="number"
            min={0}
            max={85}
            value={inputVal}
            onChange={(e) => {
              setInputVal(Number(e.target.value) || 0);
              setStep(0);
            }}
            className="w-20 rounded-lg border border-zinc-300 bg-white px-2.5 py-1 font-mono text-sm font-bold text-zinc-950"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setStep((s) => Math.min(maxStep, s + 1))}
            disabled={step >= maxStep}
            className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-emerald-600"
          >
            <StepForward className="h-4 w-4" aria-hidden="true" />
            {step === 0 ? 'Jalankan Langkah 1' : step >= maxStep ? 'Selesai' : 'Langkah Berikutnya'}
          </button>
          <button
            type="button"
            onClick={() => setStep(0)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-600 hover:bg-zinc-100"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset
          </button>
        </div>
      </div>

      {/* Visual Scope Boxes */}
      <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-11">
        {/* Scope main() */}
        <div
          className={`rounded-2xl border-2 p-4 transition-all lg:col-span-4 ${
            step === 0 || step === maxStep
              ? 'border-zinc-950 bg-zinc-50 shadow-sm'
              : 'border-zinc-200 bg-zinc-50/50'
          }`}
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="rounded-md bg-zinc-950 px-2 py-0.5 font-mono text-xs font-bold text-white">
              Scope: main()
            </span>
            <span className="text-[11px] font-semibold text-zinc-500">Pemanggil</span>
          </div>

          <div className="space-y-2.5 font-mono text-xs">
            <div className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-3 py-2.5">
              <span className="text-zinc-600">int skor</span>
              <span className="rounded bg-zinc-100 px-2 py-0.5 text-sm font-bold text-zinc-950">
                {inputVal}
              </span>
            </div>

            {mode === 'return' && (
              <div
                className={`flex items-center justify-between rounded-xl border px-3 py-2.5 transition-all ${
                  step === 4
                    ? 'border-emerald-400 bg-emerald-50 ring-2 ring-emerald-200'
                    : 'border-zinc-200 bg-white'
                }`}
              >
                <span className="text-zinc-600">int hasil</span>
                <span className="rounded bg-emerald-100 px-2 py-0.5 text-sm font-bold text-emerald-900">
                  {step === 4 ? computedResult : '?'}
                </span>
              </div>
            )}
          </div>

          <div className="mt-3 overflow-x-auto rounded-lg bg-zinc-950 p-2.5 font-mono text-[12px] text-zinc-200">
            {mode === 'return'
              ? 'int hasil = tambahBonus(skor);'
              : 'cetakNaik(skor);'}
          </div>
        </div>

        {/* Data Flow Arrows */}
        <div className="flex flex-col items-center justify-center gap-3 py-2 lg:col-span-3">
          <div
            className={`flex w-full flex-col items-center rounded-xl border px-3 py-2 text-center transition-all ${
              step === 1
                ? 'border-zinc-950 bg-zinc-950 text-white shadow-xs'
                : 'border-zinc-200 bg-zinc-50 text-zinc-400'
            }`}
          >
            <div className="flex items-center gap-1.5 font-mono text-xs font-bold">
              <span>Salin nilai ({inputVal})</span>
              <ArrowRight className="h-4 w-4 rotate-90 lg:rotate-0" aria-hidden="true" />
            </div>
            <span className="text-[10px]">Pass by Value</span>
          </div>

          <div
            className={`flex w-full flex-col items-center rounded-xl border px-3 py-2 text-center transition-all ${
              mode === 'return' && step >= 3
                ? 'border-emerald-400 bg-emerald-50 text-emerald-800 shadow-xs'
                : 'border-zinc-200 bg-zinc-50 text-zinc-400'
            }`}
          >
            {mode === 'return' ? (
              <>
                <div className="flex items-center gap-1.5 font-mono text-xs font-bold">
                  <ArrowLeft className="h-4 w-4 rotate-90 lg:rotate-0" aria-hidden="true" />
                  <span>return {step >= 3 ? computedResult : '...'}</span>
                </div>
                <span className="text-[10px]">Nilai Kembalian</span>
              </>
            ) : (
              <>
                <div className="font-mono text-xs font-bold">void (tanpa return)</div>
                <span className="text-[10px]">Tidak mengembalikan nilai</span>
              </>
            )}
          </div>
        </div>

        {/* Scope Function */}
        <div
          className={`rounded-2xl border-2 p-4 transition-all lg:col-span-4 ${
            step >= 1 && step <= 3
              ? 'border-amber-500 bg-amber-50/60 shadow-sm'
              : 'border-zinc-200 bg-zinc-50 opacity-75'
          }`}
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="rounded-md bg-amber-600 px-2 py-0.5 font-mono text-xs font-bold text-white">
              {mode === 'return' ? 'tambahBonus(int x)' : 'cetakNaik(int x)'}
            </span>
            <span className="text-[11px] font-semibold text-amber-700">Local Scope</span>
          </div>

          <div className="space-y-2.5 font-mono text-xs">
            <div
              className={`flex items-center justify-between rounded-xl border px-3 py-2.5 ${
                step === 2
                  ? 'border-amber-400 bg-amber-100/70'
                  : 'border-zinc-200 bg-white'
              }`}
            >
              <span className="text-zinc-600">int x (salinan)</span>
              <span className="rounded bg-white px-2 py-0.5 text-sm font-bold text-zinc-950">
                {step === 0 || (mode === 'return' && step === 4) || (mode === 'void' && step === 3)
                  ? '(tidak aktif)'
                  : step >= 2
                    ? computedResult
                    : inputVal}
              </span>
            </div>
          </div>

          <div className="mt-3 overflow-x-auto rounded-lg bg-zinc-950 p-2.5 font-mono text-[12px] text-zinc-200">
            <div>x = x + {bonus};</div>
            <div>
              {mode === 'return'
                ? 'return x;'
                : 'printf("Jadi: %d", x);'}
            </div>
          </div>
        </div>
      </div>

      {/* Step Note */}
      <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900">
        <span className="font-bold">
          Langkah {step + 1}/{stepsInfo.length} — {stepsInfo[step].title}:{' '}
        </span>
        <span>{stepsInfo[step].desc}</span>
      </div>
    </div>
  );
}
