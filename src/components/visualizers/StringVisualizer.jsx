import React, { useState } from 'react';
import { ArrowRightLeft, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function StringVisualizer() {
  const [text, setText] = useState('Budi');
  const [str1, setStr1] = useState('Algoritma');
  const [str2, setStr2] = useState('Algoritma');

  const maxLen = 10;
  const trimmed = text.slice(0, maxLen);
  const chars = trimmed.split('');

  const computeStrcmp = (a, b) => {
    const len = Math.max(a.length, b.length);
    for (let i = 0; i < len; i++) {
      const codeA = i < a.length ? a.charCodeAt(i) : 0;
      const codeB = i < b.length ? b.charCodeAt(i) : 0;
      if (codeA !== codeB) {
        return { result: codeA - codeB, diffIndex: i, codeA, codeB };
      }
    }
    return { result: 0, diffIndex: -1, codeA: 0, codeB: 0 };
  };

  const cmp = computeStrcmp(str1, str2);

  return (
    <div className="space-y-6">
      {/* Bagian 1: Array of Char & Null Terminator */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-base font-bold text-zinc-950">
              1. Anatomi String di Memori: Array of <code className="font-mono">char</code> + <code className="font-mono text-rose-600">\0</code>
            </h3>
            <p className="text-xs text-zinc-500">
              Ketik kata apa saja (maks {maxLen} huruf) untuk melihat bagaimana C menyimpannya per indeks.
            </p>
          </div>
          <input
            type="text"
            value={text}
            maxLength={maxLen}
            onChange={(e) => setText(e.target.value)}
            placeholder="Ketik kata..."
            className="w-full rounded-xl border border-zinc-300 px-3.5 py-2 font-mono text-sm font-semibold text-zinc-950 focus:border-zinc-950 focus:ring-2 focus:ring-zinc-300 focus:outline-none sm:w-56"
          />
        </div>

        {/* Character Boxes */}
        <div className="mt-5 overflow-x-auto pb-2">
          <div className="inline-flex min-w-full items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 sm:p-4">
            {chars.map((ch, idx) => (
              <div key={idx} className="flex flex-col items-center gap-1">
                <span className="font-mono text-[11px] font-semibold text-zinc-400">
                  [{idx}]
                </span>
                <div className="flex h-13 w-12 items-center justify-center rounded-xl border-2 border-zinc-900 bg-white font-mono text-base font-bold text-zinc-950 shadow-2xs sm:h-14 sm:w-13 sm:text-lg">
                  {ch === ' ' ? '␣' : `'${ch}'`}
                </div>
                <span className="font-mono text-[10px] text-zinc-400">
                  ASCII {ch.charCodeAt(0)}
                </span>
              </div>
            ))}

            {/* Null Terminator Box */}
            <div className="flex flex-col items-center gap-1">
              <span className="font-mono text-[11px] font-bold text-rose-600">
                [{chars.length}]
              </span>
              <div className="flex h-13 w-13 items-center justify-center rounded-xl border-2 border-rose-400 bg-rose-50 font-mono text-sm font-bold text-rose-700 shadow-2xs sm:h-14 sm:w-14 sm:text-base">
                &apos;\0&apos;
              </div>
              <span className="font-mono text-[10px] font-semibold text-rose-600">
                Null (0)
              </span>
            </div>

            {/* Unused buffer slots up to 11 */}
            {Array.from({ length: Math.max(0, 11 - (chars.length + 1)) }).map((_, extraIdx) => {
              const idx = chars.length + 1 + extraIdx;
              return (
                <div key={idx} className="flex flex-col items-center gap-1 opacity-45">
                  <span className="font-mono text-[11px] text-zinc-400">[{idx}]</span>
                  <div className="flex h-13 w-12 items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-zinc-100 font-mono text-xs text-zinc-400 sm:h-14 sm:w-13">
                    ?
                  </div>
                  <span className="font-mono text-[10px] text-zinc-400">sisa</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Summary Metrics */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3">
            <div className="text-xs text-zinc-500">Kode C</div>
            <div className="mt-0.5 font-mono text-sm font-bold text-zinc-950">
              char teks[11] = &quot;{trimmed}&quot;;
            </div>
          </div>
          <div className="rounded-xl border border-zinc-900 bg-zinc-950 px-4 py-3 text-white">
            <div className="text-xs text-zinc-400">strlen(teks)</div>
            <div className="mt-0.5 font-mono text-sm font-bold text-emerald-400">
              {chars.length} karakter (tanpa \0)
            </div>
          </div>
          <div className="rounded-xl border border-rose-200 bg-rose-50/70 px-4 py-3">
            <div className="text-xs text-rose-700">Minimal Ukuran Array</div>
            <div className="mt-0.5 font-mono text-sm font-bold text-rose-900">
              {chars.length + 1} byte (huruf + \0)
            </div>
          </div>
        </div>
      </div>

      {/* Bagian 2: Simulasi strcmp() */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-zinc-950">
              2. Simulator Perbandingan <code className="font-mono">strcmp(str1, str2)</code>
            </h3>
            <p className="text-xs text-zinc-500">
              Ubah kedua teks di bawah untuk melihat bagaimana <code className="font-mono">strcmp</code> membandingkan huruf satu per satu.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setStr1('UAS');
                setStr2('UAS');
              }}
              className="rounded-lg bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-200"
            >
              Sama (&quot;UAS&quot;)
            </button>
            <button
              type="button"
              onClick={() => {
                setStr1('UAS');
                setStr2('uas');
              }}
              className="rounded-lg bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-200"
            >
              Beda Huruf Besar
            </button>
            <button
              type="button"
              onClick={() => {
                setStr1('apel');
                setStr2('jeruk');
              }}
              className="rounded-lg bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-200"
            >
              &quot;apel&quot; vs &quot;jeruk&quot;
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-11 sm:items-center">
          <div className="sm:col-span-5">
            <label className="mb-1 block font-mono text-xs font-semibold text-zinc-600">
              str1
            </label>
            <input
              type="text"
              value={str1}
              maxLength={15}
              onChange={(e) => setStr1(e.target.value)}
              className="w-full rounded-xl border border-zinc-300 px-3.5 py-2 font-mono text-sm font-semibold text-zinc-950 focus:border-zinc-950 focus:outline-none"
            />
          </div>

          <div className="flex justify-center sm:col-span-1 sm:pt-5">
            <ArrowRightLeft className="h-5 w-5 rotate-90 text-zinc-400 sm:rotate-0" aria-hidden="true" />
          </div>

          <div className="sm:col-span-5">
            <label className="mb-1 block font-mono text-xs font-semibold text-zinc-600">
              str2
            </label>
            <input
              type="text"
              value={str2}
              maxLength={15}
              onChange={(e) => setStr2(e.target.value)}
              className="w-full rounded-xl border border-zinc-300 px-3.5 py-2 font-mono text-sm font-semibold text-zinc-950 focus:border-zinc-950 focus:outline-none"
            />
          </div>
        </div>

        <div
          className={`mt-4 rounded-xl border p-4 ${
            cmp.result === 0
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-amber-200 bg-amber-50 text-amber-900'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-sm font-bold">
              {cmp.result === 0 ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />
              ) : (
                <AlertTriangle className="h-5 w-5 text-amber-600" aria-hidden="true" />
              )}
              <span>
                strcmp(&quot;{str1}&quot;, &quot;{str2}&quot;) == {cmp.result}
              </span>
            </div>
            <span className="rounded-lg bg-white/80 px-2.5 py-1 font-mono text-xs font-bold">
              {cmp.result === 0
                ? 'IDENTIK (return 0)'
                : cmp.result < 0
                  ? 'str1 < str2 (return < 0)'
                  : 'str1 > str2 (return > 0)'}
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed">
            {cmp.result === 0
              ? 'Seluruh karakter dari indeks 0 sampai \\0 cocok 100%, sehingga strcmp mengembalikan 0. Kondisi if (strcmp(str1, str2) == 0) bernilai BENAR.'
              : `Perbedaan pertama ditemukan pada indeks [${cmp.diffIndex}]: karakter '${
                  str1[cmp.diffIndex] ?? '\\0'
                }' (ASCII ${cmp.codeA}) vs '${
                  str2[cmp.diffIndex] ?? '\\0'
                }' (ASCII ${cmp.codeB}). Selisih = ${cmp.codeA} - ${cmp.codeB} = ${cmp.result}.`}
          </p>
        </div>
      </div>
    </div>
  );
}
