import React, { useState } from 'react';
import { Boxes, ArrowRight, RotateCcw } from 'lucide-react';

export default function StructVisualizer() {
  const [accessMode, setAccessMode] = useState('dot');
  const [student, setStudent] = useState({
    nama: 'Andi',
    nim: '260101',
    ipk: 3.75,
  });
  const [lastUpdatedField, setLastUpdatedField] = useState(null);
  const [lastCommand, setLastCommand] = useState(
    'struct Mahasiswa m1 = {"Andi", "260101", 3.75};'
  );

  const updateField = (field, value) => {
    setStudent((prev) => ({ ...prev, [field]: value }));
    setLastUpdatedField(field);
    if (accessMode === 'dot') {
      if (field === 'ipk') {
        setLastCommand(`m1.ipk = ${value};`);
      } else {
        setLastCommand(`strcpy(m1.${field}, "${value}");`);
      }
    } else {
      if (field === 'ipk') {
        setLastCommand(`ptr->ipk = ${value};`);
      } else {
        setLastCommand(`strcpy(ptr->${field}, "${value}");`);
      }
    }
  };

  const handleReset = () => {
    setStudent({ nama: 'Andi', nim: '260101', ipk: 3.75 });
    setLastUpdatedField(null);
    setLastCommand('struct Mahasiswa m1 = {"Andi", "260101", 3.75};');
  };

  return (
    <div className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-base font-bold text-zinc-950">
            Blueprint <code className="font-mono">struct Mahasiswa</code> &amp; Operator Akses (<code className="font-mono">.</code> vs <code className="font-mono">-&gt;</code>)
          </h3>
          <p className="text-xs text-zinc-500">
            Pilih cara akses (variabel biasa atau pointer) dan ubah field-nya untuk melihat sintaks yang tepat.
          </p>
        </div>

        <div className="flex w-fit rounded-xl bg-zinc-100 p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => {
              setAccessMode('dot');
              setLastCommand('m1.ipk = ' + student.ipk + '; // Pakai titik (.)');
            }}
            className={`rounded-lg px-3 py-1.5 transition ${
              accessMode === 'dot'
                ? 'bg-zinc-950 text-white shadow-2xs'
                : 'text-zinc-600 hover:text-zinc-950'
            }`}
          >
            Variabel Biasa (.)
          </button>
          <button
            type="button"
            onClick={() => {
              setAccessMode('arrow');
              setLastCommand('ptr->ipk = ' + student.ipk + '; // Pakai panah (->)');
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
        <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 lg:col-span-5">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold tracking-wider text-zinc-600 uppercase">
            <Boxes className="h-4 w-4 text-zinc-900" aria-hidden="true" />
            Cetakan / Blueprint Struct
          </div>
          <pre className="overflow-x-auto rounded-xl bg-zinc-950 p-4 font-mono text-[13px] leading-6 text-zinc-100">
{`typedef struct {
  char nama[30];
  char nim[15];
  float ipk;
} Mahasiswa;`}
          </pre>

          <div className="mt-4 rounded-xl border border-zinc-200 bg-white p-3 text-xs leading-relaxed text-zinc-700">
            {accessMode === 'dot' ? (
              <>
                <span className="font-bold text-zinc-950">Mode Titik (.):</span>{' '}
                Karena <code className="font-mono font-bold">Mahasiswa m1;</code> adalah variabel struct langsung, akses field memakai{' '}
                <code className="font-mono font-bold text-zinc-950">m1.field</code>.
              </>
            ) : (
              <>
                <span className="font-bold text-amber-700">Mode Panah (-&gt;):</span>{' '}
                Karena <code className="font-mono font-bold">Mahasiswa *ptr = &amp;m1;</code> adalah pointer, akses field memakai{' '}
                <code className="font-mono font-bold text-amber-700">ptr-&gt;field</code>.
              </>
            )}
          </div>
        </div>

        {/* Interactive Instance & Controls */}
        <div className="space-y-4 lg:col-span-7">
          {accessMode === 'arrow' && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 font-mono text-xs text-amber-950">
              <span>
                <strong>Mahasiswa *ptr</strong> = &amp;m1 (0x200)
              </span>
              <span className="inline-flex items-center gap-1 font-bold text-amber-700">
                ptr-&gt; <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /> m1 (0x200)
              </span>
            </div>
          )}

          {/* Instance Box */}
          <div className="rounded-2xl border-2 border-zinc-900 bg-white p-4 shadow-2xs">
            <div className="mb-3 flex items-center justify-between border-b border-zinc-100 pb-2">
              <span className="font-mono text-sm font-bold text-zinc-950">
                Objek di Memori: <span className="underline decoration-zinc-400">m1</span>
              </span>
              <span className="rounded bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-500">
                Alamat: 0x200
              </span>
            </div>

            <div className="space-y-3">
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
                    {accessMode === 'dot' ? 'm1.' : 'ptr->'}
                  </span>
                  <span className="font-bold text-zinc-950">nama</span>
                  <span className="ml-2 text-zinc-400">(char[30])</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded border border-zinc-200 bg-white px-2.5 py-1 font-mono text-xs font-bold text-zinc-950">
                    &quot;{student.nama}&quot;
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateField('nama', student.nama === 'Andi' ? 'Sinta' : 'Andi')
                    }
                    className="rounded-lg bg-zinc-950 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-zinc-800"
                  >
                    Ubah ke {student.nama === 'Andi' ? '"Sinta"' : '"Andi"'}
                  </button>
                </div>
              </div>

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
                    {accessMode === 'dot' ? 'm1.' : 'ptr->'}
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
                      updateField('nim', student.nim === '260101' ? '260199' : '260101')
                    }
                    className="rounded-lg bg-zinc-950 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-zinc-800"
                  >
                    Ganti NIM
                  </button>
                </div>
              </div>

              {/* Field IPK */}
              <div
                className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2.5 transition ${
                  lastUpdatedField === 'ipk'
                    ? 'border-emerald-400 bg-emerald-50/70'
                    : 'border-zinc-200 bg-zinc-50'
                }`}
              >
                <div className="font-mono text-xs">
                  <span className="text-zinc-500">
                    {accessMode === 'dot' ? 'm1.' : 'ptr->'}
                  </span>
                  <span className="font-bold text-zinc-950">ipk</span>
                  <span className="ml-2 text-zinc-400">(float)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded border border-zinc-200 bg-white px-2.5 py-1 font-mono text-xs font-bold text-zinc-950">
                    {student.ipk.toFixed(2)}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateField('ipk', student.ipk === 3.75 ? 3.92 : 3.75)
                    }
                    className="rounded-lg bg-zinc-950 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-zinc-800"
                  >
                    Set {student.ipk === 3.75 ? '3.92' : '3.75'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Executed Command Output */}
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
