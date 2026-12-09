import React, { useState } from 'react';
import { Boxes, ArrowRight, RotateCcw } from 'lucide-react';

export default function StructVisualizer() {
  const [accessMode, setAccessMode] = useState('dot');
  const [student, setStudent] = useState({
    nim: '2406123456',
    nama: 'Raka',
    nilai: 88.5,
  });
  const [lastUpdatedField, setLastUpdatedField] = useState(null);
  const [lastCommand, setLastCommand] = useState(
    'strcpy(mhs[0].nama, "Raka"); mhs[0].nilai = 88.5;'
  );

  const updateField = (field, value) => {
    setStudent((prev) => ({ ...prev, [field]: value }));
    setLastUpdatedField(field);
    if (accessMode === 'dot') {
      if (field === 'nilai') {
        setLastCommand(`mhs[0].nilai = ${value};`);
      } else {
        setLastCommand(`strcpy(mhs[0].${field}, "${value}");`);
      }
    } else {
      if (field === 'nilai') {
        setLastCommand(`ptrMhs->nilai = ${value};`);
      } else {
        setLastCommand(`strcpy(ptrMhs->${field}, "${value}");`);
      }
    }
  };

  const handleReset = () => {
    setStudent({ nim: '2406123456', nama: 'Raka', nilai: 88.5 });
    setLastUpdatedField(null);
    setLastCommand('strcpy(mhs[0].nama, "Raka"); mhs[0].nilai = 88.5;');
  };

  return (
    <div className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-base font-bold text-zinc-950">
            Blueprint <code className="font-mono">struct Mahasiswa</code> &amp; Operator Akses (<code className="font-mono">.</code> vs <code className="font-mono">-&gt;</code>)
          </h3>
          <p className="text-xs text-zinc-500">
            Pilih cara akses (struct biasa <code className="font-mono">mhs[0]</code> atau pointer <code className="font-mono">ptrMhs</code>) dan ubah field-nya.
          </p>
        </div>

        <div className="flex w-fit rounded-xl bg-zinc-100 p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => {
              setAccessMode('dot');
              setLastCommand('mhs[0].nilai = ' + student.nilai + '; // Pakai titik (.)');
            }}
            className={`rounded-lg px-3 py-1.5 transition ${
              accessMode === 'dot'
                ? 'bg-zinc-950 text-white shadow-2xs'
                : 'text-zinc-600 hover:text-zinc-950'
            }`}
          >
            Struct Biasa (.)
          </button>
          <button
            type="button"
            onClick={() => {
              setAccessMode('arrow');
              setLastCommand('ptrMhs->nilai = ' + student.nilai + '; // Pakai panah (->)');
            }}
            className={`rounded-lg px-3 py-1.5 transition ${
              accessMode === 'arrow'
                ? 'bg-zinc-950 text-amber-300 shadow-2xs'
                : 'text-zinc-600 hover:text-zinc-950'
            }`}
          >
            Pointer Struct (-&gt;)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Blueprint */}
        <div className="min-w-0 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 lg:col-span-5">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold tracking-wider text-zinc-600 uppercase">
            <Boxes className="h-4 w-4 text-zinc-900" aria-hidden="true" />
            Cetakan / Blueprint Struct
          </div>
          <pre className="overflow-x-auto rounded-xl bg-zinc-950 p-4 font-mono text-[13px] leading-6 text-zinc-100">
{`struct Mahasiswa {
    char nim[15];
    char nama[50];
    float nilai;
};`}
          </pre>

          <div className="mt-4 rounded-xl border border-zinc-200 bg-white p-3 text-xs leading-relaxed text-zinc-700">
            {accessMode === 'dot' ? (
              <>
                <span className="font-bold text-zinc-950">Mode Titik (.):</span>{' '}
                Karena <code className="font-mono font-bold">mhs[0]</code> adalah elemen struct langsung, akses field memakai{' '}
                <code className="font-mono font-bold text-zinc-950">mhs[0].field</code> (dan string diisi dengan <code className="font-mono">strcpy</code>).
              </>
            ) : (
              <>
                <span className="font-bold text-amber-700">Mode Panah (-&gt;):</span>{' '}
                Karena <code className="font-mono font-bold">struct Mahasiswa *ptrMhs = &amp;mhs[0];</code> adalah pointer, akses field memakai{' '}
                <code className="font-mono font-bold text-amber-700">ptrMhs-&gt;field</code>.
              </>
            )}
          </div>
        </div>

        {/* Interactive Instance & Controls */}
        <div className="min-w-0 space-y-4 lg:col-span-7">
          {accessMode === 'arrow' && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 font-mono text-xs text-amber-950">
              <span>
                <strong>struct Mahasiswa *ptrMhs</strong> = &amp;mhs[0]
              </span>
              <span className="inline-flex items-center gap-1 font-bold text-amber-700">
                ptrMhs-&gt; <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /> mhs[0] (0x200)
              </span>
            </div>
          )}

          {/* Instance Box */}
          <div className="rounded-2xl border-2 border-zinc-900 bg-white p-4 shadow-2xs">
            <div className="mb-3 flex items-center justify-between border-b border-zinc-100 pb-2">
              <span className="font-mono text-sm font-bold text-zinc-950">
                Elemen di Memori: <span className="underline decoration-zinc-400">mhs[0]</span>
              </span>
              <span className="rounded bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-500">
                Alamat: 0x200
              </span>
            </div>

            <div className="space-y-3">
              {/* Field NIM */}
              <div
                className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2.5 transition ${
                  lastUpdatedField === 'nim'
                    ? 'border-emerald-400 bg-emerald-50/70'
                    : 'border-zinc-200 bg-zinc-50'
                }`}
              >
                <div className="font-mono text-xs">
                  <span className="text-zinc-500">
                    {accessMode === 'dot' ? 'mhs[0].' : 'ptrMhs->'}
                  </span>
                  <span className="font-bold text-zinc-950">nim</span>
                  <span className="ml-2 text-zinc-400">(char[15])</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded border border-zinc-200 bg-white px-2.5 py-1 font-mono text-xs font-bold text-zinc-950">
                    &quot;{student.nim}&quot;
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateField(
                        'nim',
                        student.nim === '2406123456' ? '2406999001' : '2406123456'
                      )
                    }
                    className="rounded-lg bg-zinc-950 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-zinc-800"
                  >
                    Ganti NIM
                  </button>
                </div>
              </div>

              {/* Field Nama */}
              <div
                className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2.5 transition ${
                  lastUpdatedField === 'nama'
                    ? 'border-emerald-400 bg-emerald-50/70'
                    : 'border-zinc-200 bg-zinc-50'
                }`}
              >
                <div className="font-mono text-xs">
                  <span className="text-zinc-500">
                    {accessMode === 'dot' ? 'mhs[0].' : 'ptrMhs->'}
                  </span>
                  <span className="font-bold text-zinc-950">nama</span>
                  <span className="ml-2 text-zinc-400">(char[50])</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded border border-zinc-200 bg-white px-2.5 py-1 font-mono text-xs font-bold text-zinc-950">
                    &quot;{student.nama}&quot;
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateField('nama', student.nama === 'Raka' ? 'Budi' : 'Raka')
                    }
                    className="rounded-lg bg-zinc-950 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-zinc-800"
                  >
                    Ubah ke {student.nama === 'Raka' ? '"Budi"' : '"Raka"'}
                  </button>
                </div>
              </div>

              {/* Field Nilai */}
              <div
                className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2.5 transition ${
                  lastUpdatedField === 'nilai'
                    ? 'border-emerald-400 bg-emerald-50/70'
                    : 'border-zinc-200 bg-zinc-50'
                }`}
              >
                <div className="font-mono text-xs">
                  <span className="text-zinc-500">
                    {accessMode === 'dot' ? 'mhs[0].' : 'ptrMhs->'}
                  </span>
                  <span className="font-bold text-zinc-950">nilai</span>
                  <span className="ml-2 text-zinc-400">(float)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded border border-zinc-200 bg-white px-2.5 py-1 font-mono text-xs font-bold text-zinc-950">
                    {student.nilai.toFixed(1)}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateField('nilai', student.nilai === 88.5 ? 94.0 : 88.5)
                    }
                    className="rounded-lg bg-zinc-950 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-zinc-800"
                  >
                    Set {student.nilai === 88.5 ? '94.0' : '88.5'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 font-mono text-xs text-emerald-400">
            <span className="break-all">&gt; {lastCommand}</span>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex shrink-0 items-center gap-1 rounded-md bg-zinc-800 px-2 py-1 text-[11px] text-zinc-300 hover:bg-zinc-700"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" /> Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
