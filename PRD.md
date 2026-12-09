# PRD: CodePrep UAS — Interactive Basic Programming & Git Visualizer

## 1. Overview
**CodePrep UAS** adalah platform pembelajaran web interaktif *client-side* yang dirancang untuk membantu mahasiswa tahun pertama (pemula tanpa latar belakang IT) memahami konsep pemrograman dasar (Bahasa C) dari materi **Array 2D hingga Git**, sekaligus melatih kemampuan membaca kode (*code tracing*) dan melengkapi sintaks sebelum ujian akhir (UAS).

## 2. Target Audience & Core Problem
- **Pengguna:** Mahasiswa pemula yang kesulitan membayangkan konsep abstrak memori, iterasi bersarang, dan alur Git, serta sering mengalami *blank* saat diminta menulis kode dari nol.
- **Solusi:** Visualisasi interaktif langkah-demi-langkah, *code tracing* dengan pelacak variabel langsung, dan latihan *fill-in-the-blank* sebelum beralih ke tantangan kode penuh.

## 3. Tech Stack & Architecture
- **Framework:** React (Vite)
- **Styling:** Tailwind CSS (desain bersih, minimalis, *high-readability*, mode terang sebagai default dengan *code block* gelap).
- **Icons:** Lucide React (`lucide-react`).
- **State Management:** React `useState` / `useReducer` lokal (100% *client-side*, tanpa *backend*, tanpa *database*, tanpa *external code-execution API*).
- **Struktur Data:** Semua materi, soal *tracing*, dan latihan kode disimpan dalam file terstruktur (`src/data/curriculumData.js`).

## 4. Core Modules & Features

### A. Navigasi & Progres Belajar (Sidebar)
- Daftar 7 modul berurutan:
  1. **Array 2D (Matriks)**
  2. **String & Manipulasi Teks (C)**
  3. **Function & Scope**
  4. **Pointer & Memori**
  5. **Struct (Tipe Data Bentukan)**
  6. **File Handling (`fopen`, `fscanf`, `fprintf`)**
  7. **Git & GitHub Workflow**
- Indikator status selesai (*checkmark*) per modul yang tersimpan di `localStorage`.

### B. Tab 1: Visualisasi Konsep (Interactive Sandbox)
Setiap modul memiliki komponen visual interaktif spesifik:
- **Modul 1 (Array 2D):** Grid matriks 3x3 atau 4x4 interaktif. Tombol "Next Step" menjalankan simulasi *nested loop* (`i` dan `j`), menyorot sel `arr[i][j]` yang aktif, dan menampilkan nilai indeks saat ini.
- **Modul 2 (String):** Visualisasi kotak karakter berderet yang menunjukkan indeks array dan karakter terminator `\0` di akhir kata, serta simulasi perbandingan `strcmp()`.
- **Modul 3 (Function):** Animasi alur pelemparan argumen dari `main()` ke fungsi lain dan pengembalian nilai (`return`) vs `void`.
- **Modul 4 (Pointer):** Dua kotak memori berdampingan (Variabel `x` dengan alamat `0x100` dan Pointer `*ptr` yang menyimpan `0x100`) dengan tombol aksi (`ptr = &x`, `*ptr = 20`) yang memperbarui nilai dan panah relasi secara langsung.
- **Modul 5 (Struct):** Visualisasi cetakan *blueprint* Struct (misal `struct Mahasiswa`) dan cara mengakses properti menggunakan `.` vs `->`.
- **Modul 6 (File Handling):** Simulasi visual 3 area: Kode C $\leftrightarrow$ Buffer Memori $\leftrightarrow$ Isi File `.txt` nyata yang berubah saat tombol `fopen("data.txt", "w")`, `fprintf(...)`, dan `fclose()` diklik.
- **Modul 7 (Git):** Git Playground dengan tombol interaktif (`git init`, `git add .`, `git commit -m`, `git branch`, `git push`) yang memindahkan kartu file antar kolom: *Working Directory* $\rightarrow$ *Staging Area* $\rightarrow$ *Local Repository* $\rightarrow$ *Remote (GitHub)*.

### C. Tab 2: Code Tracing (Latihan Membaca Kode)
- Menampilkan potongan kode C/Git per baris.
- Kontrol **"Next Line"** dan **"Reset"**.
- Panel **"Memory / Variable Watch"** di sebelah kanan kode yang memperbarui nilai setiap variabel secara *real-time* saat baris dieksekusi.
- Pertanyaan tebak *output* sebelum kunci jawaban dan penjelasan logika dibuka.

### D. Tab 3: Drill Sintaks (Fill-in-the-Blank & Mini Challenge)
- **Level 1 (Fill-in-the-Blank):** Potongan kode dengan 2–3 bagian kosong (`<input>` inline) untuk melatih ketelitian sintaks (misal: batas kondisi loop, format specifier, simbol `&` atau `*`, atau perintah Git). Dilengkapi tombol "Cek Jawaban" dan petunjuk (*hint*) jika salah.
- **Level 2 (Studi Kasus Terpadu):** Instruksi pembuatan bagian dari proyek mini **"Sistem Rekap Nilai Mahasiswa"** yang menghubungkan seluruh materi, lengkap dengan daftar kriteria (*checklist*) untuk dikerjakan siswa di IDE lokalnya (DevC++/VS Code) beserta referensi solusi yang bisa dibuka setelah mencoba.

## 5. UI/UX Guidelines
- Tata letak 2 kolom utama: Sidebar navigasi kiri (260px) dan area kerja utama di kanan.
- Tipografi kode wajib menggunakan font monospace (`JetBrains Mono` / `Fira Code` / `Courier New`) dengan ukuran minimal `14px` agar nyaman dibaca pemula.
- Bahasa antarmuka dan materi: **Bahasa Indonesia** yang lugas, ramah pemula, dan bebas jargon yang tidak dijelaskan.