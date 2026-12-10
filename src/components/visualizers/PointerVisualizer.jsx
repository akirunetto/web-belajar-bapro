import React, { useState } from 'react';
import {
  Link2,
  Zap,
  RotateCcw,
  AlertCircle,
  ArrowRight,
  Cpu,
  Layers,
  Plus,
  Trash2,
  ShieldCheck,
} from 'lucide-react';

const GARBAGE_SAMPLES = ['??? (-842150)', '??? (32761)', '??? (-10485)', '??? (19402)', '??? (4192)', '??? (-32768)'];

function PointerBasicMode() {
  const [angkaValue, setAngkaValue] = useState(20);
  const [pointerAddr, setPointerAddr] = useState(null);
  const [logs, setLogs] = useState([
    'int angka = 20;   // Stack 0x100 bernilai 20',
    'int *ptr = NULL;  // Pointer ptr belum menunjuk ke alamat mana pun',
  ]);
  const [errorMsg, setErrorMsg] = useState('');

  const isLinked = pointerAddr === '0x100';

  const handleBind = () => {
    setErrorMsg('');
    setPointerAddr('0x100');
    setLogs((prev) => [
      ...prev,
      'ptr = &angka;     // ptr sekarang menyimpan alamat angka (0x100)',
    ]);
  };

  const handleSet50 = () => {
    if (!isLinked) {
      setErrorMsg(
        'Bahaya Wild/NULL Pointer! Pointer ptr belum menunjuk ke alamat yang valid. Hubungkan dulu dengan menekan "ptr = &angka;".'
      );
      return;
    }
    setErrorMsg('');
    setAngkaValue(50);
    setLogs((prev) => [
      ...prev,
      '*ptr = 50;        // Nilai di alamat 0x100 diubah menjadi 50',
    ]);
  };

  const handleUbahNilai = () => {
    if (!isLinked) {
      setErrorMsg(
        'Hubungkan pointer terlebih dahulu ("ptr = &angka;") atau kirim &angka ke ubahNilai(&angka).'
      );
      return;
    }
    setErrorMsg('');
    setAngkaValue((v) => v + 10);
    setLogs((prev) => [
      ...prev,
      'ubahNilai(&angka); // *p = *p + 10 -> nilai di 0x100 bertambah 10',
    ]);
  };

  const handleReset = () => {
    setAngkaValue(20);
    setPointerAddr(null);
    setErrorMsg('');
    setLogs([
      'int angka = 20;   // Stack 0x100 bernilai 20',
      'int *ptr = NULL;  // Pointer ptr belum menunjuk ke alamat mana pun',
    ]);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h4 className="text-sm font-bold text-zinc-950 sm:text-base">
            Blok Memori Stack: Variabel <code className="font-mono">angka</code> vs Pointer{' '}
            <code className="font-mono">*ptr</code>
          </h4>
          <p className="text-xs text-zinc-500">
            Amati hubungan alamat memori (<code className="font-mono">&amp;angka</code>), isi nilai (
            <code className="font-mono">*ptr</code>), dan efek Pass by Reference.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-600 hover:bg-zinc-50"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset Stack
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
          {isLinked ? 'ptr sudah menunjuk &angka' : 'ptr = &angka;'}
        </button>

        <button
          type="button"
          onClick={handleSet50}
          className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 font-mono text-xs font-bold text-amber-900 transition hover:bg-amber-100"
        >
          <Zap className="h-4 w-4 text-amber-600" aria-hidden="true" />
          *ptr = 50;
        </button>

        <button
          type="button"
          onClick={handleUbahNilai}
          className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-zinc-50 px-4 py-2 font-mono text-xs font-bold text-zinc-800 transition hover:bg-zinc-100"
        >
          ubahNilai(&amp;angka); (+10)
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
        {/* Pointer Block */}
        <div
          className={`rounded-2xl border-2 p-4 transition-all md:col-span-4 ${
            isLinked ? 'border-zinc-950 bg-white shadow-sm' : 'border-zinc-300 bg-white'
          }`}
        >
          <div className="flex items-center justify-between gap-2 border-b border-zinc-100 pb-2">
            <span className="font-mono text-xs font-bold text-zinc-950">Pointer: int *ptr</span>
            <span className="rounded bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-500">
              0x104
            </span>
          </div>
          <div className="my-4 flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-zinc-50 py-4">
            <span className="text-[11px] text-zinc-500">Isi yang disimpan di ptr:</span>
            <span
              className={`mt-1 font-mono text-2xl font-bold ${
                isLinked ? 'text-zinc-950' : 'text-rose-500'
              }`}
            >
              {pointerAddr || 'NULL'}
            </span>
          </div>
          <div className="font-mono text-xs text-zinc-600">
            Dereference (*ptr):{' '}
            <span className="font-bold text-zinc-950">
              {isLinked ? angkaValue : 'Error (NULL)'}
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
            <ArrowRight
              className={`h-4 w-4 rotate-90 md:rotate-0 ${isLinked ? 'text-emerald-600' : ''}`}
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Variable Block */}
        <div
          className={`rounded-2xl border-2 p-4 transition-all md:col-span-4 ${
            isLinked
              ? 'border-emerald-500 bg-white shadow-sm ring-2 ring-emerald-100'
              : 'border-zinc-300 bg-white'
          }`}
        >
          <div className="flex items-center justify-between gap-2 border-b border-zinc-100 pb-2">
            <span className="font-mono text-xs font-bold text-emerald-700">
              Variabel: int angka
            </span>
            <span className="rounded bg-amber-100 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-800">
              &amp;angka: 0x100
            </span>
          </div>
          <div className="my-4 flex flex-col items-center justify-center rounded-xl border border-zinc-200 bg-emerald-50/40 py-4">
            <span className="text-[11px] text-zinc-500">Nilai saat ini di 0x100:</span>
            <span className="mt-1 font-mono text-3xl font-bold text-zinc-950">{angkaValue}</span>
          </div>
          <div className="font-mono text-xs text-zinc-600">
            Nilai <span className="font-bold text-zinc-950">angka</span> dan{' '}
            <span className="font-bold text-zinc-950">*ptr</span> selalu sinkron!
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
            className={idx === logs.length - 1 ? 'font-semibold text-emerald-400' : 'text-zinc-400'}
          >
            <span className="mr-2 text-zinc-600">&gt;</span>
            {entry}
          </div>
        ))}
      </div>
    </div>
  );
}

function DynamicHeapMode() {
  const [count, setCount] = useState(3);
  // heapStatus: 'unallocated' | 'allocated' | 'dangling' | 'nullified'
  const [heapStatus, setHeapStatus] = useState('unallocated');
  const [allocKind, setAllocKind] = useState(null); // 'malloc' | 'calloc'
  const [baseAddr, setBaseAddr] = useState(0x500);
  const [cells, setCells] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');
  const [logs, setLogs] = useState([
    '#include <stdlib.h>',
    'int *arr = NULL; // Pointer Stack siap menerima alamat blok memori Heap',
  ]);

  const ptrDisplay =
    heapStatus === 'allocated' || heapStatus === 'dangling'
      ? `0x${baseAddr.toString(16).toUpperCase()}`
      : 'NULL';

  const handleMalloc = () => {
    setErrorMsg('');
    const nextCells = Array.from({ length: count }, (_, idx) => ({
      value: GARBAGE_SAMPLES[idx % GARBAGE_SAMPLES.length],
      isGarbage: true,
    }));
    setBaseAddr(0x500);
    setAllocKind('malloc');
    setHeapStatus('allocated');
    setCells(nextCells);
    setLogs((prev) => [
      ...prev,
      `arr = (int*) malloc(${count} * sizeof(int)); // Alokasi ${count * 4} byte di 0x500 (isi GARBAGE / acak!)`,
    ]);
  };

  const handleCalloc = () => {
    setErrorMsg('');
    const nextCells = Array.from({ length: count }, () => ({
      value: 0,
      isGarbage: false,
    }));
    setBaseAddr(0x600);
    setAllocKind('calloc');
    setHeapStatus('allocated');
    setCells(nextCells);
    setLogs((prev) => [
      ...prev,
      `arr = (int*) calloc(${count}, sizeof(int)); // Alokasi ${count * 4} byte di 0x600 (SEMUA otomatis 0)`,
    ]);
  };

  const handleFillSample = () => {
    if (heapStatus === 'dangling') {
      setErrorMsg(
        'Dangling Pointer / Use-After-Free! Memori Heap sudah di-free(arr), namun arr masih menyimpan alamat lama. Set arr = NULL atau alokasi ulang dulu.'
      );
      return;
    }
    if (heapStatus !== 'allocated') {
      setErrorMsg(
        'Belum ada blok memori di Heap! Jalankan malloc(...) atau calloc(...) terlebih dahulu.'
      );
      return;
    }
    setErrorMsg('');
    setCells((prev) =>
      prev.map((_, idx) => ({
        value: (idx + 1) * 10,
        isGarbage: false,
      }))
    );
    setLogs((prev) => [
      ...prev,
      `for (i = 0; i < ${cells.length}; i++) *(arr + i) = (i + 1) * 10; // Mengisi 10, 20, ...`,
    ]);
  };

  const handleUpdateCell = (idx) => {
    if (heapStatus !== 'allocated') return;
    setErrorMsg('');
    setCells((prev) =>
      prev.map((c, i) => {
        if (i !== idx) return c;
        const baseVal = c.isGarbage ? 10 : Number(c.value) + 5;
        return { value: baseVal, isGarbage: false };
      })
    );
    const addrHex = `0x${(baseAddr + idx * 4).toString(16).toUpperCase()}`;
    setLogs((prev) => [
      ...prev,
      `arr[${idx}] = *(arr + ${idx}) diubah pada alamat ${addrHex}`,
    ]);
  };

  const handleRealloc = () => {
    if (heapStatus === 'dangling') {
      setErrorMsg(
        'Bahaya realloc pada Dangling Pointer! Jangan memanggil realloc setelah free(arr) tanpa alokasi baru.'
      );
      return;
    }
    if (heapStatus !== 'allocated') {
      setErrorMsg('Belum ada blok Heap aktif. Alokasikan dulu dengan malloc atau calloc.');
      return;
    }
    if (cells.length >= 6) {
      setErrorMsg('Kapasitas simulasi maksimum adalah 6 elemen agar tampilan tetap ringkas.');
      return;
    }
    setErrorMsg('');
    const newLen = Math.min(6, cells.length + 2);
    const extraCount = newLen - cells.length;
    const newBase = baseAddr === 0x500 ? 0x700 : 0x740;
    const extraCells = Array.from({ length: extraCount }, (_, i) => ({
      value: GARBAGE_SAMPLES[(cells.length + i) % GARBAGE_SAMPLES.length],
      isGarbage: true,
    }));
    setBaseAddr(newBase);
    setCells((prev) => [...prev, ...extraCells]);
    setLogs((prev) => [
      ...prev,
      `tmp = (int*) realloc(arr, ${newLen} * sizeof(int)); if (tmp != NULL) arr = tmp; // Data lama disalin ke 0x${newBase.toString(16).toUpperCase()} (${newLen * 4} byte), slot baru GARBAGE`,
    ]);
  };

  const handleFree = () => {
    if (heapStatus !== 'allocated') {
      setErrorMsg('Tidak ada memori Heap aktif untuk dibebaskan.');
      return;
    }
    setErrorMsg('');
    setHeapStatus('dangling');
    setLogs((prev) => [
      ...prev,
      `free(arr); // Blok Heap dilepas! Awas: arr kini Dangling Pointer (masih menunjuk ${ptrDisplay})`,
    ]);
  };

  const handleNullify = () => {
    setErrorMsg('');
    setHeapStatus('nullified');
    setCells([]);
    setLogs((prev) => [
      ...prev,
      'arr = NULL; // Aman! Dangling pointer dibersihkan menjadi NULL pointer',
    ]);
  };

  const handleReset = () => {
    setCount(3);
    setHeapStatus('unallocated');
    setAllocKind(null);
    setBaseAddr(0x500);
    setCells([]);
    setErrorMsg('');
    setLogs([
      '#include <stdlib.h>',
      'int *arr = NULL; // Pointer Stack siap menerima alamat blok memori Heap',
    ]);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h4 className="text-sm font-bold text-zinc-950 sm:text-base">
            Simulator Heap: <code className="font-mono">malloc</code>,{' '}
            <code className="font-mono">calloc</code>,{' '}
            <code className="font-mono">realloc</code>, &amp;{' '}
            <code className="font-mono">free</code>
          </h4>
          <p className="text-xs text-zinc-500">
            Bandingkan isi awal <code className="font-mono">malloc</code> (garbage) vs{' '}
            <code className="font-mono">calloc</code> (nol), perluas kapasitas via{' '}
            <code className="font-mono">realloc</code>, dan cegah memory leak dengan{' '}
            <code className="font-mono">free</code> + <code className="font-mono">NULL</code>.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-600 hover:bg-zinc-50"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset Heap
        </button>
      </div>

      {/* Size Selector + Action Buttons */}
      <div className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-zinc-700">Jumlah elemen (n):</span>
          {[2, 3, 4].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setCount(num)}
              className={`rounded-lg px-2.5 py-1 font-mono text-xs font-bold transition ${
                count === num
                  ? 'bg-zinc-950 text-white'
                  : 'border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100'
              }`}
            >
              n = {num} ({num * 4} byte)
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleMalloc}
            className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-3.5 py-2 font-mono text-xs font-bold text-white transition hover:bg-zinc-800"
          >
            malloc({count} * sizeof(int))
          </button>

          <button
            type="button"
            onClick={handleCalloc}
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2 font-mono text-xs font-bold text-emerald-900 transition hover:bg-emerald-100"
          >
            calloc({count}, sizeof(int))
          </button>

          <button
            type="button"
            onClick={handleFillSample}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-3.5 py-2 font-mono text-xs font-bold text-zinc-800 transition hover:bg-zinc-100"
          >
            <Zap className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
            Isi Nilai arr[i]
          </button>

          <button
            type="button"
            onClick={handleRealloc}
            className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 font-mono text-xs font-bold text-amber-900 transition hover:bg-amber-100"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            realloc(+2)
          </button>

          <button
            type="button"
            onClick={handleFree}
            disabled={heapStatus !== 'allocated'}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2 font-mono text-xs font-bold text-rose-800 transition hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            free(arr);
          </button>

          {heapStatus === 'dangling' && (
            <button
              type="button"
              onClick={handleNullify}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 font-mono text-xs font-bold text-white shadow-xs transition hover:bg-emerald-700"
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              arr = NULL; (Amankan)
            </button>
          )}
        </div>
      </div>

      {errorMsg && (
        <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Stack Pointer vs Heap Contiguous Array */}
      <div className="grid grid-cols-1 items-stretch gap-4 rounded-2xl border border-zinc-200 bg-zinc-50/70 p-4 sm:p-5 lg:grid-cols-12">
        {/* Stack Area: int *arr */}
        <div className="flex flex-col justify-between rounded-2xl border-2 border-zinc-300 bg-white p-4 lg:col-span-4">
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-zinc-100 pb-2">
              <span className="font-mono text-xs font-bold text-zinc-950">STACK: int *arr</span>
              <span className="rounded bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-500">
                0x108
              </span>
            </div>

            <div className="my-4 flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-zinc-50 py-4">
              <span className="text-[11px] text-zinc-500">Alamat Heap di arr:</span>
              <span
                className={`mt-1 font-mono text-2xl font-bold ${
                  heapStatus === 'allocated'
                    ? 'text-zinc-950'
                    : heapStatus === 'dangling'
                      ? 'text-rose-600'
                      : 'text-zinc-400'
                }`}
              >
                {ptrDisplay}
              </span>
            </div>
          </div>

          <div
            className={`rounded-xl px-3 py-2 text-xs font-medium ${
              heapStatus === 'allocated'
                ? 'bg-emerald-50 text-emerald-800'
                : heapStatus === 'dangling'
                  ? 'bg-rose-50 text-rose-800'
                  : 'bg-zinc-100 text-zinc-600'
            }`}
          >
            {heapStatus === 'allocated' &&
              `Status: Terhubung (${allocKind}) • Total ${cells.length * 4} byte (${cells.length} × sizeof(int))`}
            {heapStatus === 'dangling' &&
              'Peringatan: Dangling Pointer! Blok sudah di-free, segera klik arr = NULL;'}
            {(heapStatus === 'unallocated' || heapStatus === 'nullified') &&
              'Status: NULL (Aman, belum menunjuk blok Heap)'}
          </div>
        </div>

        {/* Heap Area */}
        <div className="flex flex-col justify-between rounded-2xl border-2 border-zinc-300 bg-white p-4 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 pb-2">
            <span className="font-mono text-xs font-bold text-zinc-950">
              HEAP MEMORY (Alokasi Dinamis via &lt;stdlib.h&gt;)
            </span>
            {heapStatus === 'allocated' && (
              <span className="rounded bg-zinc-950 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-300">
                {cells.length} Blok Berdampingan
              </span>
            )}
          </div>

          {heapStatus === 'allocated' ? (
            <>
              <div className="my-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3">
                {cells.map((cell, idx) => {
                  const addrHex = `0x${(baseAddr + idx * 4).toString(16).toUpperCase()}`;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleUpdateCell(idx)}
                      title="Klik untuk menambah/mengubah nilai di slot ini"
                      className={`flex flex-col items-start rounded-xl border-2 p-3 text-left transition hover:border-zinc-950 ${
                        cell.isGarbage
                          ? 'border-amber-300 bg-amber-50/70'
                          : 'border-emerald-300 bg-emerald-50/50'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between font-mono text-[11px]">
                        <span className="font-bold text-zinc-700">
                          arr[{idx}] / *(arr+{idx})
                        </span>
                        <span className="rounded bg-white px-1.5 py-0.5 text-zinc-500">
                          {addrHex}
                        </span>
                      </div>
                      <div
                        className={`mt-2 font-mono font-bold ${
                          cell.isGarbage ? 'text-xs text-amber-800' : 'text-xl text-zinc-950'
                        }`}
                      >
                        {cell.value}
                      </div>
                      <div className="mt-1 text-[10px] text-zinc-500">
                        {cell.isGarbage ? 'Garbage (klik untuk isi)' : 'Klik +5 nilai'}
                      </div>
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-zinc-500">
                Tip: Klik salah satu kotak Heap di atas untuk mensimulasikan penulisan via{' '}
                <code className="font-mono font-semibold text-zinc-800">arr[i]</code> atau{' '}
                <code className="font-mono font-semibold text-zinc-800">*(arr + i)</code>.
              </p>
            </>
          ) : heapStatus === 'dangling' ? (
            <div className="my-6 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-rose-300 bg-rose-50/60 p-6 text-center">
              <span className="font-mono text-sm font-bold text-rose-700">
                MEMORI SUDAH DIKEMBALIKAN KE OS (FREED)
              </span>
              <p className="mt-1.5 max-w-md text-xs text-rose-700">
                Blok di alamat {ptrDisplay} tidak lagi menjadi milik programmu. Namun variabel{' '}
                <code className="font-mono font-bold">arr</code> masih menyimpan {ptrDisplay}! Klik{' '}
                <code className="font-mono font-bold">arr = NULL;</code> untuk mencegah dangling pointer.
              </p>
            </div>
          ) : (
            <div className="my-6 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-zinc-200 bg-zinc-50 p-6 text-center">
              <span className="font-mono text-xs font-bold text-zinc-500">
                HEAP MASIH KOSONG
              </span>
              <p className="mt-1 text-xs text-zinc-500">
                Tekan tombol <code className="font-mono font-bold text-zinc-800">malloc(...)</code>{' '}
                atau <code className="font-mono font-bold text-zinc-800">calloc(...)</code> untuk
                memesan blok memori dinamis.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Live Execution Log */}
      <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-950 p-4 font-mono text-xs leading-6 text-zinc-200">
        <div className="mb-1.5 text-[11px] font-semibold text-zinc-400 uppercase">
          Jejak Perintah Eksekusi Heap
        </div>
        {logs.map((entry, idx) => (
          <div
            key={idx}
            className={idx === logs.length - 1 ? 'font-semibold text-emerald-400' : 'text-zinc-400'}
          >
            <span className="mr-2 text-zinc-600">&gt;</span>
            {entry}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PointerVisualizer() {
  const [mode, setMode] = useState('basic');

  return (
    <div className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs sm:p-5">
      {/* Mode Switcher */}
      <div className="flex flex-col gap-3 border-b border-zinc-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-base font-bold text-zinc-950">
            Lab Interaktif Pointer &amp; Alokasi Memori
          </h3>
          <p className="text-xs text-zinc-500">
            Pilih simulasi pointer dasar di Stack atau alokasi memori dinamis di Heap (<code className="font-mono">malloc</code>/<code className="font-mono">calloc</code>/<code className="font-mono">realloc</code>/<code className="font-mono">free</code>).
          </p>
        </div>

        <div className="inline-flex w-fit rounded-xl border border-zinc-200 bg-zinc-100 p-1">
          <button
            type="button"
            onClick={() => setMode('basic')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              mode === 'basic'
                ? 'bg-zinc-950 text-white shadow-xs'
                : 'text-zinc-600 hover:text-zinc-950'
            }`}
          >
            <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
            Pointer Dasar (&amp; / *)
          </button>
          <button
            type="button"
            onClick={() => setMode('heap')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              mode === 'heap'
                ? 'bg-zinc-950 text-white shadow-xs'
                : 'text-zinc-600 hover:text-zinc-950'
            }`}
          >
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            Heap (malloc / calloc)
          </button>
        </div>
      </div>

      {mode === 'basic' ? <PointerBasicMode /> : <DynamicHeapMode />}
    </div>
  );
}
