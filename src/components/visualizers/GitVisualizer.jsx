import React, { useState } from 'react';
import {
  GitBranch,
  GitCommit,
  UploadCloud,
  FileCode2,
  PlusCircle,
  RotateCcw,
  Terminal,
  FolderGit2,
} from 'lucide-react';

export default function GitVisualizer() {
  const [initialized, setInitialized] = useState(false);
  const [workingFiles, setWorkingFiles] = useState([
    { name: 'main.c', status: 'Untracked' },
  ]);
  const [stagedFiles, setStagedFiles] = useState([]);
  const [localCommits, setLocalCommits] = useState([]);
  const [remoteCommits, setRemoteCommits] = useState([]);
  const [branches, setBranches] = useState(['main']);
  const [activeBranch, setActiveBranch] = useState('main');
  const [commitMessage, setCommitMessage] = useState('init');
  const [terminalLog, setTerminalLog] = useState([
    'Folder proyek siap. Jalankan "git init" terlebih dahulu.',
  ]);

  const appendLog = (msg) => {
    setTerminalLog((prev) => [...prev.slice(-4), msg]);
  };

  const handleGitInit = () => {
    if (initialized) {
      appendLog('$ git init -> Reinitialized existing Git repository.');
      return;
    }
    setInitialized(true);
    appendLog('$ git init -> Initialized empty Git repository in .git/');
  };

  const handleModifyFile = () => {
    setWorkingFiles([{ name: 'main.c', status: 'Modified' }]);
    appendLog('Anda mengedit main.c di Working Directory.');
  };

  const handleGitAdd = () => {
    if (!initialized) {
      appendLog('ERROR: Jalankan "git init" terlebih dahulu!');
      return;
    }
    if (workingFiles.length === 0) {
      appendLog('$ git add . -> Tidak ada perubahan di Working Directory.');
      return;
    }
    setStagedFiles(workingFiles.map((f) => ({ ...f, status: 'Staged' })));
    setWorkingFiles([]);
    appendLog('$ git add . -> File dipindahkan ke Staging Area.');
  };

  const handleGitCommit = () => {
    if (!initialized) {
      appendLog('ERROR: Jalankan "git init" terlebih dahulu!');
      return;
    }
    if (stagedFiles.length === 0) {
      appendLog('$ git commit -> Nothing to commit! Jalankan "git add ." dulu.');
      return;
    }
    const msg = commitMessage.trim() || 'init';
    const hash = Math.random().toString(16).slice(2, 8);
    const newCommit = {
      hash,
      message: msg,
      branch: activeBranch,
      files: stagedFiles.map((f) => f.name),
    };
    setLocalCommits((prev) => [newCommit, ...prev]);
    setStagedFiles([]);
    appendLog(`$ git commit -m "${msg}" -> [${activeBranch} ${hash}] ${msg}`);
  };

  const handleGitBranchFitur = () => {
    if (!initialized) {
      appendLog('ERROR: Jalankan "git init" terlebih dahulu!');
      return;
    }
    if (!branches.includes('fitur')) {
      setBranches((prev) => [...prev, 'fitur']);
    }
    setActiveBranch('fitur');
    appendLog('$ git branch fitur && git checkout fitur -> Pindah ke branch "fitur".');
  };

  const handleSwitchBranch = (branchName) => {
    if (!initialized || branchName === activeBranch) return;
    setActiveBranch(branchName);
    appendLog(`$ git checkout ${branchName} -> Switched to branch '${branchName}'.`);
  };

  const handleGitPush = () => {
    if (!initialized) {
      appendLog('ERROR: Jalankan "git init" terlebih dahulu!');
      return;
    }
    if (localCommits.length === 0) {
      appendLog('$ git push -> Belum ada commit di Local Repo untuk di-push.');
      return;
    }
    setRemoteCommits([...localCommits]);
    appendLog(`$ git push origin ${activeBranch} -> Berhasil diunggah ke GitHub!`);
  };

  const handleReset = () => {
    setInitialized(false);
    setWorkingFiles([{ name: 'main.c', status: 'Untracked' }]);
    setStagedFiles([]);
    setLocalCommits([]);
    setRemoteCommits([]);
    setBranches(['main']);
    setActiveBranch('main');
    setCommitMessage('init');
    setTerminalLog(['Playground direset. Jalankan "git init" untuk memulai lagi.']);
  };

  return (
    <div className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-base font-bold text-zinc-950">
            Git &amp; GitHub Interactive Playground (4 Area Kerja)
          </h3>
          <p className="text-xs text-zinc-500">
            Klik perintah Git berurutan untuk melihat perpindahan file dari Working Directory hingga GitHub Remote.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-xl border border-zinc-200 bg-zinc-50 p-1">
            <GitBranch className="ml-1.5 h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
            {branches.map((br) => (
              <button
                key={br}
                type="button"
                onClick={() => handleSwitchBranch(br)}
                disabled={!initialized}
                title={`Pindah ke branch ${br}`}
                className={`rounded-lg px-2 py-1 font-mono text-xs font-bold transition-colors ${
                  activeBranch === br
                    ? 'bg-zinc-950 text-white'
                    : 'text-zinc-600 hover:bg-zinc-200'
                }`}
              >
                {br}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-50"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset
          </button>
        </div>
      </div>

      {/* Command Buttons Bar */}
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-3">
        <button
          type="button"
          onClick={handleGitInit}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 font-mono text-xs font-bold transition-colors ${
            initialized
              ? 'bg-emerald-600 text-white'
              : 'bg-zinc-950 text-white hover:bg-zinc-800'
          }`}
        >
          <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
          git init
        </button>

        <button
          type="button"
          onClick={handleModifyFile}
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-2 font-mono text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-100"
        >
          <FileCode2 className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
          Edit main.c
        </button>

        <button
          type="button"
          onClick={handleGitAdd}
          className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 py-2 font-mono text-xs font-bold text-sky-900 transition-colors hover:bg-sky-100"
        >
          <PlusCircle className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
          git add .
        </button>

        <div className="flex max-w-full flex-wrap items-center gap-1 rounded-lg border border-zinc-300 bg-white p-1">
          <input
            type="text"
            value={commitMessage}
            onChange={(e) => setCommitMessage(e.target.value)}
            maxLength={24}
            aria-label="Pesan commit"
            className="w-20 rounded px-2 py-1 font-mono text-xs text-zinc-900 focus:outline-none sm:w-24"
          />
          <button
            type="button"
            onClick={handleGitCommit}
            className="inline-flex items-center gap-1.5 rounded-md bg-zinc-950 px-3 py-1.5 font-mono text-xs font-bold text-white transition-colors hover:bg-zinc-800"
          >
            <GitCommit className="h-3.5 w-3.5" aria-hidden="true" />
            git commit -m &quot;{commitMessage || 'init'}&quot;
          </button>
        </div>

        <button
          type="button"
          onClick={handleGitBranchFitur}
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-2 font-mono text-xs font-bold text-zinc-900 transition-colors hover:bg-zinc-100"
        >
          <GitBranch className="h-3.5 w-3.5 text-zinc-700" aria-hidden="true" />
          git branch fitur
        </button>

        <button
          type="button"
          onClick={handleGitPush}
          className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-3 py-2 font-mono text-xs font-bold text-white transition-colors hover:bg-zinc-800"
        >
          <UploadCloud className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
          git push
        </button>
      </div>

      {/* 4 Columns */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {/* Col 1: Working Directory */}
        <div className="flex min-h-[175px] flex-col rounded-2xl border-2 border-amber-200 bg-amber-50/40 p-3.5">
          <div className="mb-2 flex items-center justify-between border-b border-amber-200/70 pb-2">
            <span className="text-xs font-bold text-amber-900">1. Working Directory</span>
            <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
              Folder Lokal
            </span>
          </div>
          <div className="flex-1 space-y-2">
            {workingFiles.length === 0 ? (
              <p className="py-6 text-center text-xs text-zinc-400 italic">
                Working tree bersih
              </p>
            ) : (
              workingFiles.map((f, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between rounded-xl border border-amber-300 bg-white px-3 py-2.5 font-mono text-xs shadow-2xs"
                >
                  <span className="font-bold text-zinc-800">{f.name}</span>
                  <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
                    {f.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Col 2: Staging Area */}
        <div className="flex min-h-[175px] flex-col rounded-2xl border-2 border-sky-200 bg-sky-50/40 p-3.5">
          <div className="mb-2 flex items-center justify-between border-b border-sky-200/70 pb-2">
            <span className="text-xs font-bold text-sky-900">2. Staging Area</span>
            <span className="rounded bg-sky-100 px-1.5 py-0.5 text-[10px] font-semibold text-sky-800">
              Siap Commit
            </span>
          </div>
          <div className="flex-1 space-y-2">
            {stagedFiles.length === 0 ? (
              <p className="py-6 text-center text-xs text-zinc-400 italic">
                Belum ada file di-stage
              </p>
            ) : (
              stagedFiles.map((f, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between rounded-xl border border-sky-300 bg-white px-3 py-2.5 font-mono text-xs shadow-2xs"
                >
                  <span className="font-bold text-zinc-800">{f.name}</span>
                  <span className="rounded bg-sky-100 px-1.5 py-0.5 text-[10px] font-bold text-sky-800">
                    {f.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Col 3: Local Repository */}
        <div className="flex min-h-[175px] flex-col rounded-2xl border-2 border-zinc-300 bg-zinc-100/70 p-3.5">
          <div className="mb-2 flex items-center justify-between border-b border-zinc-200 pb-2">
            <span className="text-xs font-bold text-zinc-950">3. Local Repo</span>
            <span className="rounded bg-zinc-950 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
              .git {initialized ? 'Aktif' : 'Off'}
            </span>
          </div>
          <div className="flex-1 space-y-2">
            {localCommits.length === 0 ? (
              <p className="py-6 text-center text-xs text-zinc-400 italic">
                Belum ada commit lokal
              </p>
            ) : (
              localCommits.map((c) => (
                <div
                  key={c.hash}
                  className="rounded-xl border border-zinc-300 bg-white px-3 py-2 font-mono text-xs shadow-2xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-zinc-950">#{c.hash}</span>
                    <span className="rounded bg-zinc-200 px-1.5 py-0.5 text-[10px] font-bold text-zinc-900">
                      {c.branch}
                    </span>
                  </div>
                  <div className="mt-1 truncate text-zinc-700">&quot;{c.message}&quot;</div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Col 4: GitHub Remote */}
        <div className="flex min-h-[175px] flex-col rounded-2xl border-2 border-emerald-200 bg-emerald-50/40 p-3.5">
          <div className="mb-2 flex items-center justify-between border-b border-emerald-200/70 pb-2">
            <span className="text-xs font-bold text-emerald-900">4. GitHub Remote</span>
            <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800">
              origin
            </span>
          </div>
          <div className="flex-1 space-y-2">
            {remoteCommits.length === 0 ? (
              <p className="py-6 text-center text-xs text-zinc-400 italic">
                Belum ada push ke GitHub
              </p>
            ) : (
              remoteCommits.map((c) => (
                <div
                  key={c.hash}
                  className="rounded-xl border border-emerald-300 bg-white px-3 py-2 font-mono text-xs shadow-2xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-emerald-700">#{c.hash}</span>
                    <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">
                      origin/{c.branch}
                    </span>
                  </div>
                  <div className="mt-1 truncate text-zinc-700">&quot;{c.message}&quot;</div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Simulated Terminal Output */}
      <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-950 p-3.5 font-mono text-xs text-zinc-200">
        <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-zinc-400">
          <Terminal className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
          Terminal Git
        </div>
        <div className="space-y-1">
          {terminalLog.map((line, i) => (
            <div
              key={i}
              className={
                i === terminalLog.length - 1 ? 'font-semibold text-emerald-400' : 'text-zinc-400'
              }
            >
              {line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
