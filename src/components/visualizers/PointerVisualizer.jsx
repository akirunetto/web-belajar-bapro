import React, { useState } from 'react';
import { Link2, Zap, RotateCcw, AlertCircle, ArrowRight } from 'lucide-react';

export default function PointerVisualizer() {
  const [aValue, setAValue] = useState(10);
  const [pointerAddr, setPointerAddr] = useState(null);
  const [logs, setLogs] = useState([
    'int a = 10;     // Alamat 0x100 bernilai 10',
    'int *p = NULL;  // Pointer p belum menunjuk ke mana pun',
  ]);
  const [errorMsg, setErrorMsg] = useState('');

  const isLinked = pointerAddr === '0x100';

  const handleBind = () => {
    setErrorMsg('');
    setPointerAddr('0x100');
    setLogs((prev) => [...prev, 'p = &a;         // p sekarang menyimpan alamat a (0x100)']);
  };

  const handleSet25 = () => {
    if (!isLinked) {
      setErrorMsg(
        'Akses ditolak! Pointer p masih NULL. Hubungkan dulu dengan menekan tombol "p = &a".'
      );
      return;
    }
    setErrorMsg('');
    setAValue(25);
    setLogs((prev) => [...prev, '*p = 25;        // Nilai di alamat 0x100 diubah menjadi 25']);
  };

  const handleAdd10 = () => {
    if (!isLinked) {
      setErrorMsg(
        'Akses ditolak! Pointer p masih NULL. Hubungkan dulu dengan menekan tombol "p = &a".'
      );
      return;
    }
    setErrorMsg('');
    setAValue((v) => v + 10);
    setLogs((prev) => [...prev, '*p += 10;       // Nilai di alamat 0x100 ditambah 10']);
  };

  const handleReset = () => {
    setAValue(10);
    setPointerAddr(null);
    setErrorMsg('');
    setLogs([
      'int a = 10;     // Alamat 0x100 bernilai 10',
      'int *p = NULL;  // Pointer p belum menunjuk ke mana pun',
    ]);
  };

  return (
    <div className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-base font-bold text-zinc-950">
            Visualisasi Blok Memori: Variabel Biasa vs Pointer
          </h3>
          <p className="text-xs text-zinc-500">
            Amati hubungan antara alamat memori (<code className="font-mono">&amp;a</code>) dan isi memori (<code className="font-mono">*p</code>) secara langsung.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-600 hover:bg-zinc-50"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset Memori
        </button>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={handleBind}
          disabled={isLinked}
          className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2 font-mono text-xs font-bold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-emerald-600"
        >
          <Link2 className="h-4 w-4" aria-hidden="true" />
          {isLinked ? 'p sudah menunjuk &a' : 'p = &a;'}
        </button>

        <button
          type="button"
          onClick={handleSet25}
          className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 font-mono text-xs font-bold text-amber-900 transition hover:bg-amber-100"
        >
          <Zap className="h-4 w-4 text-amber-600" aria-hidden="true" />
          *p = 25;
        </button>

        <button
          type="button"
          onClick={handleAdd10}
          className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-zinc-50 px-4 py-2 font-mono text-xs font-bold text-zinc-800 transition hover:bg-zinc-100"
        >
          *p += 10;
        </button>
      </div>

      {errorMsg && (
        <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Two Memory Blocks Side-by-Side */}
      <div className="grid grid-cols-1 items-center gap-4 rounded-2xl border border-zinc-200 bg-zinc-50/70 p-4 sm:p-5 md:grid-cols-11">
        {/* Pointer Block: int *p */}
        <div
          className={`rounded-2xl border-2 p-4 transition-all md:col-span-4 ${
            isLinked
              ? 'border-zinc-950 bg-white shadow-sm'
              : 'border-zinc-300 bg-white'
          }`}
        >
          <div className="flex items-center justify-between gap-2 border-b border-zinc-100 pb-2">
            <span className="font-mono text-xs font-bold text-zinc-950">
              Pointer: int *p
            </span>
            <span className="rounded bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-500">
              0x104
            </span>
          </div>
          <div className="my-4 flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-zinc-50 py-4">
            <span className="text-[11px] text-zinc-500">Isi yang disimpan di p:</span>
            <span
              className={`mt-1 font-mono text-2xl font-bold ${
                isLinked ? 'text-zinc-950' : 'text-rose-500'
              }`}
            >
              {pointerAddr || 'NULL'}
            </span>
          </div>
          <div className="font-mono text-xs text-zinc-600">
            Dereference (*p):{' '}
            <span className="font-bold text-zinc-950">
              {isLinked ? aValue : 'Error (NULL)'}
            </span>
          </div>
        </div>

        {/* Arrow Connection */}
        <div className="flex flex-col items-center justify-center md:col-span-3">
          <div
            className={`flex items-center gap-2 rounded-full border px-3.5 py-2 font-mono text-xs font-bold transition-all ${
              isLinked
                ? 'border-emerald-300 bg-emerald-50 text-emerald-800 shadow-xs'
                : 'border-zinc-200 bg-white text-zinc-400'
            }`}
          >
            <span>{isLinked ? 'Menunjuk 0x100' : 'Belum terhubung'}</span>
            <ArrowRight className={`h-4 w-4 ${isLinked ? 'text-emerald-600' : ''}`} aria-hidden="true" />
          </div>
        </div>

        {/* Variable Block: int a */}
        <div
          className={`rounded-2xl border-2 p-4 transition-all md:col-span-4 ${
            isLinked
              ? 'border-emerald-500 bg-white shadow-sm ring-2 ring-emerald-100'
              : 'border-zinc-300 bg-white'
          }`}
        >
          <div className="flex items-center justify-between gap-2 border-b border-zinc-100 pb-2">
            <span className="font-mono text-xs font-bold text-emerald-700">
              Variabel: int a
            </span>
            <span className="rounded bg-amber-100 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-800">
              &amp;a: 0x100
            </span>
          </div>
          <div className="my-4 flex flex-col items-center justify-center rounded-xl border border-zinc-200 bg-emerald-50/40 py-4">
            <span className="text-[11px] text-zinc-500">Nilai saat ini di 0x100:</span>
            <span className="mt-1 font-mono text-3xl font-bold text-zinc-950">
              {aValue}
            </span>
          </div>
          <div className="font-mono text-xs text-zinc-600">
            Nilai <span className="font-bold text-zinc-950">a</span> dan{' '}
            <span className="font-bold text-zinc-950">*p</span> selalu sinkron!
          </div>
        </div>
      </div>

      {/* Live Execution Log */}
      <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-950 p-4 font-mono text-xs leading-6 text-zinc-200">
        <div className="mb-1.5 text-[11px] font-semibold text-zinc-400 uppercase">
          Jejak Perintah Eksekusi
        </div>
        {logs.map((entry, idx) => (
          <div
            key={idx}
            className={
              idx === logs.length - 1 ? 'font-semibold text-emerald-400' : 'text-zinc-400'
            }
          >
            <span className="mr-2 text-zinc-600">&gt;</span>
            {entry}
          </div>
        ))}
      </div>
    </div>
  );
}
