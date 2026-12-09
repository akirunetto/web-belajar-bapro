import React, { useState } from 'react';
import {
  FileText,
  FolderOpen,
  PenLine,
  Lock,
  Trash2,
  AlertTriangle,
  BookOpen,
} from 'lucide-react';

export default function FileHandlingVisualizer() {
  const [selectedMode, setSelectedMode] = useState('w');
  const [fileExists, setFileExists] = useState(true);
  const [diskLines, setDiskLines] = useState(['Raka 88.5']);
  const [bufferLines, setBufferLines] = useState([]);
  const [streamStatus, setStreamStatus] = useState('closed');
  const [activeMode, setActiveMode] = useState(null);
  const [newEntry, setNewEntry] = useState('Budi 80.0');
  const [readCursor, setReadCursor] = useState(0);
  const [readOutput, setReadOutput] = useState([]);
  const [statusLog, setStatusLog] = useState(
    'Siap. Pilih mode ("w", "a", atau "r") lalu klik fopen() untuk membuka rekap_uas.txt.'
  );

  const handleFopen = () => {
    setReadOutput([]);
    setReadCursor(0);
    if (selectedMode === 'r' && !fileExists) {
      setStreamStatus('null');
      setActiveMode(null);
      setStatusLog(
        'fopen("rekap_uas.txt", "r") mengembalikan NULL karena file belum ada di disk!'
      );
      return;
    }

    setStreamStatus('open');
    setActiveMode(selectedMode);

    if (selectedMode === 'w') {
      setFileExists(true);
      setDiskLines([]);
      setBufferLines([]);
      setStatusLog(
        'File dibuka dalam mode "w" (Write). Isi lama di disk langsung dikosongkan!'
      );
    } else if (selectedMode === 'a') {
      setFileExists(true);
      setBufferLines([]);
      setStatusLog(
        'File dibuka dalam mode "a" (Append). Data lama tetap aman; tulisan baru masuk ke akhir file.'
      );
    } else {
      setBufferLines([]);
      setStatusLog(
        'File dibuka dalam mode "r" (Read). Siap membaca baris demi baris dengan fscanf().'
      );
    }
  };

  const handleFprintf = () => {
    if (streamStatus !== 'open' || activeMode === 'r') return;
    const text = newEntry.trim() || 'Sinta 92.0';
    setBufferLines((prev) => [...prev, text]);
    setStatusLog(
      `fprintf(fp, "${text}\\n") masuk ke Buffer Memori. Klik fclose(fp) agar tersimpan permanen ke disk!`
    );
  };

  const handleFscanf = () => {
    if (streamStatus !== 'open' || activeMode !== 'r') return;
    if (readCursor >= diskLines.length) {
      setStatusLog('fscanf() mencapai EOF (End of File). Tidak ada baris tersisa.');
      return;
    }
    const line = diskLines[readCursor];
    setReadOutput((prev) => [...prev, line]);
    setReadCursor((c) => c + 1);
    setStatusLog(`fscanf() membaca baris #${readCursor + 1}: "${line}"`);
  };

  const handleFclose = () => {
    if (streamStatus !== 'open') return;
    if (activeMode === 'w' || activeMode === 'a') {
      setDiskLines((prev) => [...prev, ...bufferLines]);
      setBufferLines([]);
    }
    setStreamStatus('closed');
    setActiveMode(null);
    setStatusLog(
      'fclose(fp) selesai! Seluruh data di buffer telah disinkronkan (flush) ke rekap_uas.txt dan stream ditutup.'
    );
  };

  const handleDeleteFile = () => {
    setFileExists(false);
    setDiskLines([]);
    setBufferLines([]);
    setStreamStatus('closed');
    setActiveMode(null);
    setReadOutput([]);
    setStatusLog(
      'File rekap_uas.txt dihapus dari disk. Coba buka dengan mode "r" untuk melihat efek fp == NULL!'
    );
  };

  const isOpen = streamStatus === 'open';

  return (
    <div className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-base font-bold text-zinc-950">
            Simulator Alur File Handling: Kode C ↔ Buffer Memori ↔ <code className="font-mono">rekap_uas.txt</code>
          </h3>
          <p className="text-xs text-zinc-500">
            Uji perbedaan mode <code className="font-mono">&quot;w&quot;</code>,{' '}
            <code className="font-mono">&quot;a&quot;</code>, dan{' '}
            <code className="font-mono">&quot;r&quot;</code> sebelum menutupnya dengan{' '}
            <code className="font-mono">fclose(fp)</code>.
          </p>
        </div>
        <button
          type="button"
          onClick={handleDeleteFile}
          className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" /> Hapus rekap_uas.txt
        </button>
      </div>

      {/* 3 Columns */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Column 1: C Code Controls */}
        <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
          <div className="space-y-3">
            <div className="text-xs font-bold tracking-wider text-zinc-500 uppercase">
              1. Kontrol Kode C
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
                Pilih Mode <code className="font-mono">fopen</code>:
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { id: 'w', label: '"w" Write' },
                  { id: 'a', label: '"a" Append' },
                  { id: 'r', label: '"r" Read' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    disabled={isOpen}
                    onClick={() => setSelectedMode(m.id)}
                    className={`rounded-lg border px-2 py-1.5 font-mono text-xs font-bold transition disabled:opacity-50 ${
                      selectedMode === m.id
                        ? 'border-zinc-950 bg-zinc-950 text-white'
                        : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleFopen}
              disabled={isOpen}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 px-3 py-2.5 font-mono text-xs font-bold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <FolderOpen className="h-4 w-4" aria-hidden="true" />
              fp = fopen(&quot;rekap_uas.txt&quot;, &quot;{selectedMode}&quot;);
            </button>

            {activeMode === 'r' ? (
              <button
                type="button"
                onClick={handleFscanf}
                disabled={!isOpen}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2.5 font-mono text-xs font-bold text-amber-900 hover:bg-amber-100 disabled:opacity-45"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                fscanf(fp, &quot;%s %f&quot;, ...)
              </button>
            ) : (
              <div className="space-y-2 rounded-xl border border-zinc-200 bg-white p-3">
                <label className="block text-[11px] font-semibold text-zinc-600">
                  Baris yang akan ditulis ke file:
                </label>
                <input
                  type="text"
                  value={newEntry}
                  onChange={(e) => setNewEntry(e.target.value)}
                  disabled={!isOpen}
                  className="w-full rounded-lg border border-zinc-300 px-2.5 py-1.5 font-mono text-xs text-zinc-950 disabled:bg-zinc-100"
                />
                <button
                  type="button"
                  onClick={handleFprintf}
                  disabled={!isOpen}
                  className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 font-mono text-xs font-bold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
                  fprintf(fp, &quot;{newEntry}\n&quot;);
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={handleFclose}
              disabled={!isOpen}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-zinc-800 px-3 py-2.5 font-mono text-xs font-bold text-white transition hover:bg-zinc-950 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
              fclose(fp);
            </button>
          </div>
        </div>

        {/* Column 2: Stream Pointer & RAM Buffer */}
        <div className="flex min-w-0 flex-col rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
          <div className="mb-3 text-xs font-bold tracking-wider text-zinc-500 uppercase">
            2. Stream Pointer &amp; Buffer Memori
          </div>

          <div
            className={`mb-3 rounded-xl border p-3 font-mono text-xs ${
              streamStatus === 'open'
                ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                : streamStatus === 'null'
                  ? 'border-rose-300 bg-rose-50 text-rose-900'
                  : 'border-zinc-200 bg-white text-zinc-600'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-bold">FILE *fp</span>
              <span className="rounded bg-white/80 px-2 py-0.5 font-bold">
                {streamStatus === 'open'
                  ? `AKTIF (mode "${activeMode}")`
                  : streamStatus === 'null'
                    ? 'NULL'
                    : 'CLOSED'}
              </span>
            </div>
          </div>

          {activeMode === 'r' ? (
            <div className="flex-1 rounded-xl border border-zinc-200 bg-zinc-950 p-3 font-mono text-xs text-zinc-100">
              <div className="mb-2 text-[11px] text-zinc-400">
                Hasil Pembacaan Layar (fscanf):
              </div>
              {readOutput.length === 0 ? (
                <div className="text-zinc-500 italic">
                  (Tekan fscanf untuk membaca baris...)
                </div>
              ) : (
                readOutput.map((line, idx) => (
                  <div key={idx} className="text-amber-300">
                    &gt; {line}
                  </div>
                ))
              )}
            </div>
          ) : (
            <div className="flex-1 rounded-xl border border-dashed border-amber-300 bg-amber-50/50 p-3 font-mono text-xs">
              <div className="mb-2 text-[11px] font-semibold text-amber-800">
                Buffer Sementara (Belum ditulis ke disk sebelum fclose):
              </div>
              {bufferLines.length === 0 ? (
                <div className="text-zinc-400 italic">(buffer kosong)</div>
              ) : (
                <div className="space-y-1">
                  {bufferLines.map((line, i) => (
                    <div
                      key={i}
                      className="rounded border border-amber-200 bg-white px-2 py-1 text-amber-900"
                    >
                      + {line}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Column 3: Actual .txt File on Disk */}
        <div className="flex min-h-[220px] min-w-0 flex-col rounded-2xl border border-zinc-200 bg-zinc-950 p-4 text-zinc-100">
          <div className="mb-3 flex items-center justify-between border-b border-zinc-800 pb-2">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-zinc-200">
              <FileText className="h-4 w-4 text-sky-400" aria-hidden="true" />
              3. rekap_uas.txt (Disk)
            </div>
            <span
              className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold ${
                fileExists
                  ? 'bg-emerald-500/20 text-emerald-300'
                  : 'bg-rose-500/20 text-rose-300'
              }`}
            >
              {fileExists ? 'ADA' : 'TIDAK ADA'}
            </span>
          </div>

          {!fileExists ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-2 text-center text-xs text-rose-300">
              <AlertTriangle className="h-6 w-6" aria-hidden="true" />
              <span>File belum dibuat atau sudah dihapus.</span>
            </div>
          ) : (
            <div className="flex-1 overflow-x-auto font-mono text-[13px] leading-6">
              {diskLines.length === 0 ? (
                <span className="text-zinc-500 italic">(file kosong 0 byte)</span>
              ) : (
                diskLines.map((line, idx) => (
                  <div key={idx} className="flex gap-3">
                    <span className="w-4 text-right text-zinc-600 select-none">
                      {idx + 1}
                    </span>
                    <span className="text-emerald-400">{line}</span>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-xs font-medium text-zinc-900">
        <span className="font-bold">Status: </span>
        {statusLog}
      </div>
    </div>
  );
}
