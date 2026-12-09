export const CURRICULUM_MODULES = [
  {
    id: 'array-2d',
    number: 1,
    title: 'Array 2D (Matriks)',
    shortTitle: 'Array 2D',
    subtitle: 'Menyimpan data berbentuk tabel baris dan kolom menggunakan indeks ganda.',
    iconName: 'Grid3x3',
    estimatedTime: '15 menit',
    conceptSummary: {
      overview:
        'Bayangkan Array 1D seperti satu baris loker berjejer. Array 2D adalah lemari loker bertingkat yang punya Baris (horizontal) dan Kolom (vertikal), persis seperti tabel Excel atau matriks matematika.',
      keyPoints: [
        {
          title: 'Deklarasi & Inisialisasi',
          code: 'int nilai[2][3] = {\n  {80, 85, 90},\n  {75, 88, 92}\n};',
          explanation: 'Angka pertama [2] adalah jumlah BARIS (indeks 0..1), angka kedua [3] adalah jumlah KOLOM (indeks 0..2).',
        },
        {
          title: 'Nested Loop (Loop Bersarang)',
          code: 'for (int i = 0; i < 2; i++) {\n  for (int j = 0; j < 3; j++) {\n    printf("%d ", nilai[i][j]);\n  }\n}',
          explanation: 'Loop luar (i) memilih baris, lalu loop dalam (j) menyusuri semua kolom pada baris tersebut sampai selesai sebelum pindah ke baris berikutnya.',
        },
      ],
      commonMistake: {
        title: 'Tertukar antara baris & kolom atau akses di luar batas indeks',
        wrongCode: 'int m[2][3];\nm[2][3] = 99; // SALAH! Indeks maks baris=1, kolom=2',
        rightCode: 'int m[2][3];\nm[1][2] = 99; // BENAR! Indeks dimulai dari 0',
        explanation: 'Jika ukuran array adalah [2][3], indeks baris yang sah hanya 0 dan 1, sedangkan indeks kolom hanya 0, 1, dan 2.',
      },
    },
    tracingCases: [
      {
        id: 'trace-array2d-1',
        title: 'Menjumlahkan Elemen Diagonal Utama Matriks 3x3',
        description:
          'Amati bagaimana nested loop memeriksa syarat i == j untuk menjumlahkan elemen diagonal utama matriks.',
        language: 'c',
        question: 'Tebak berapa nilai akhir variabel total yang tercetak di Console Output!',
        expectedOutput: 'Total diagonal: 15',
        logicSummary:
          'Kondisi i == j hanya bernilai benar pada elemen mat[0][0] = 2, mat[1][1] = 5, dan mat[2][2] = 8. Sehingga total = 2 + 5 + 8 = 15.',
        lines: [
          'int mat[3][3] = {{2, 1, 3}, {4, 5, 6}, {7, 9, 8}};',
          'int total = 0;',
          'for (int i = 0; i < 3; i++) {',
          '  for (int j = 0; j < 3; j++) {',
          '    if (i == j) {',
          '      total += mat[i][j];',
          '    }',
          '  }',
          '}',
          'printf("Total diagonal: %d", total);',
        ],
        steps: [
          {
            line: 1,
            variables: [
              { name: 'mat[0]', value: '{2, 1, 3}', type: 'int[3]', changed: true },
              { name: 'mat[1]', value: '{4, 5, 6}', type: 'int[3]', changed: true },
              { name: 'mat[2]', value: '{7, 9, 8}', type: 'int[3]', changed: true },
            ],
            output: [],
            note: 'Matriks 3x3 diinisialisasi di memori dengan 3 baris dan 3 kolom.',
          },
          {
            line: 2,
            variables: [{ name: 'total', value: '0', type: 'int', changed: true }],
            output: [],
            note: 'Variabel penampung total diinisialisasi ke 0.',
          },
          {
            line: 3,
            variables: [
              { name: 'i', value: '0', type: 'int', changed: true },
              { name: 'total', value: '0', type: 'int' },
            ],
            output: [],
            note: 'Loop baris dimulai: i = 0 (0 < 3 benar).',
          },
          {
            line: 4,
            variables: [
              { name: 'i', value: '0', type: 'int' },
              { name: 'j', value: '0', type: 'int', changed: true },
              { name: 'total', value: '0', type: 'int' },
            ],
            output: [],
            note: 'Loop kolom dimulai: j = 0 (0 < 3 benar). Elemen aktif: mat[0][0] = 2.',
          },
          {
            line: 5,
            variables: [
              { name: 'i', value: '0', type: 'int' },
              { name: 'j', value: '0', type: 'int' },
              { name: 'total', value: '0', type: 'int' },
            ],
            output: [],
            note: 'Cek kondisi (i == j): 0 == 0 bernilai BENAR.',
          },
          {
            line: 6,
            variables: [
              { name: 'i', value: '0', type: 'int' },
              { name: 'j', value: '0', type: 'int' },
              { name: 'total', value: '2', type: 'int', changed: true },
            ],
            output: [],
            note: 'total = 0 + mat[0][0] (2) = 2.',
          },
          {
            line: 4,
            variables: [
              { name: 'i', value: '0', type: 'int' },
              { name: 'j', value: '1', type: 'int', changed: true },
              { name: 'total', value: '2', type: 'int' },
            ],
            output: [],
            note: 'j naik menjadi 1. Cek i == j (0 == 1 salah), lanjut j = 2 (0 == 2 salah).',
          },
          {
            line: 3,
            variables: [
              { name: 'i', value: '1', type: 'int', changed: true },
              { name: 'total', value: '2', type: 'int' },
            ],
            output: [],
            note: 'Baris 0 selesai! Sekarang i naik menjadi 1 (1 < 3 benar).',
          },
          {
            line: 5,
            variables: [
              { name: 'i', value: '1', type: 'int' },
              { name: 'j', value: '1', type: 'int', changed: true },
              { name: 'total', value: '2', type: 'int' },
            ],
            output: [],
            note: 'Saat j = 0 (1 == 0 salah). Saat j = 1, kondisi (1 == 1) bernilai BENAR! Elemen: mat[1][1] = 5.',
          },
          {
            line: 6,
            variables: [
              { name: 'i', value: '1', type: 'int' },
              { name: 'j', value: '1', type: 'int' },
              { name: 'total', value: '7', type: 'int', changed: true },
            ],
            output: [],
            note: 'total = 2 + mat[1][1] (5) = 7. Saat j = 2, 1 == 2 salah.',
          },
          {
            line: 3,
            variables: [
              { name: 'i', value: '2', type: 'int', changed: true },
              { name: 'total', value: '7', type: 'int' },
            ],
            output: [],
            note: 'Baris 1 selesai! Sekarang i naik menjadi 2 (2 < 3 benar).',
          },
          {
            line: 5,
            variables: [
              { name: 'i', value: '2', type: 'int' },
              { name: 'j', value: '2', type: 'int', changed: true },
              { name: 'total', value: '7', type: 'int' },
            ],
            output: [],
            note: 'j=0 dan j=1 salah. Saat j = 2, kondisi (2 == 2) bernilai BENAR! Elemen: mat[2][2] = 8.',
          },
          {
            line: 6,
            variables: [
              { name: 'i', value: '2', type: 'int' },
              { name: 'j', value: '2', type: 'int' },
              { name: 'total', value: '15', type: 'int', changed: true },
            ],
            output: [],
            note: 'total = 7 + mat[2][2] (8) = 15. Loop dalam dan loop luar selesai.',
          },
          {
            line: 10,
            variables: [{ name: 'total', value: '15', type: 'int' }],
            output: ['Total diagonal: 15'],
            note: 'Mencetak hasil akhir total diagonal ke layar.',
          },
        ],
      },
    ],
    drills: [
      {
        id: 'drill-array2d-1',
        type: 'fill',
        levelLabel: 'Dasar',
        title: 'Latihan 1: Mencetak Isi Matriks 2x3',
        instruction:
          'Lengkapi deklarasi indeks dan kondisi batas perulangan bersarang untuk mencetak seluruh elemen matriks 2 baris x 3 kolom.',
        segments: [
          { type: 'code', text: 'int tabel[2][3] = {{10, 20, 30}, {40, 50, 60}};\nfor (int i = 0; ' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['i < 2', 'i<2'],
            placeholder: 'batas baris',
            widthCh: 8,
            hint: 'Matriks punya 2 baris (indeks 0 dan 1).',
            explanation: 'Kondisi i < 2 membuat loop berjalan untuk i = 0 dan i = 1.',
          },
          { type: 'code', text: '; i++) {\n  for (int j = 0; ' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['j < 3', 'j<3'],
            placeholder: 'batas kolom',
            widthCh: 8,
            hint: 'Matriks punya 3 kolom (indeks 0, 1, 2).',
            explanation: 'Kondisi j < 3 membuat loop berjalan untuk kolom 0, 1, dan 2.',
          },
          { type: 'code', text: '; j++) {\n    printf("%d ", ' },
          {
            type: 'blank',
            id: 'b3',
            answers: ['tabel[i][j]'],
            placeholder: 'akses elemen',
            widthCh: 13,
            hint: 'Gunakan variabel i untuk baris dan j untuk kolom.',
            explanation: 'tabel[i][j] mengakses nilai pada baris ke-i dan kolom ke-j.',
          },
          { type: 'code', text: ');\n  }\n  printf("\\n");\n}' },
        ],
      },
      {
        id: 'drill-array2d-2',
        type: 'fill',
        levelLabel: 'Menengah',
        title: 'Latihan 2: Mengisi Input Matriks dengan scanf',
        instruction:
          'Lengkapi format specifier dan operator alamat pada scanf agar input pengguna masuk ke posisi array 2D yang tepat.',
        segments: [
          { type: 'code', text: 'int nilai[3][2];\nfor (int r = 0; r < 3; r++) {\n  for (int c = 0; c < 2; c++) {\n    scanf("' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['%d'],
            placeholder: 'format',
            widthCh: 5,
            hint: 'Tipe datanya adalah int.',
            explanation: '%d digunakan untuk membaca bilangan bulat (integer).',
          },
          { type: 'code', text: '", ' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['&nilai[r][c]'],
            placeholder: 'alamat elemen',
            widthCh: 14,
            hint: 'Jangan lupa tanda & sebelum nama array[r][c].',
            explanation: 'scanf membutuhkan alamat memori elemen, sehingga ditulis &nilai[r][c].',
          },
          { type: 'code', text: ');\n  }\n}' },
        ],
      },
      {
        id: 'drill-array2d-3',
        type: 'mcq',
        levelLabel: 'Tebak Output',
        title: 'Latihan 3: Analisis Urutan Cetak Matriks',
        instruction: 'Perhatikan urutan loop i dan j pada kode berikut, lalu pilih output yang tepat!',
        code: 'int m[2][3] = {{1, 2, 3}, {4, 5, 6}};\nprintf("%d", m[1][0] + m[0][2]);',
        options: [
          { id: 'a', label: '6 (karena 2 + 4)', isCorrect: false },
          { id: 'b', label: '7 (karena 4 + 3)', isCorrect: true },
          { id: 'c', label: '5 (karena 1 + 4)', isCorrect: false },
          { id: 'd', label: 'Error out of bounds', isCorrect: false },
        ],
        explanation:
          'm[1][0] adalah baris indeks 1 kolom indeks 0 yaitu 4. m[0][2] adalah baris indeks 0 kolom indeks 2 yaitu 3. Jadi 4 + 3 = 7.',
      },
    ],
    challenge: {
      title: 'Proyek Mini Tahap 1: Matriks Nilai Mahasiswa',
      scenario:
        'Kita akan membangun proyek "Sistem Rekap Nilai Mahasiswa" secara bertahap dari Modul 1 hingga Modul 7. Di tahap pertama ini, simpan nilai Tugas, UTS, dan UAS untuk 3 mahasiswa dalam satu Array 2D berukuran 3x3.',
      checklist: [
        'Buat array int nilai[3][3] di dalam fungsi main().',
        'Gunakan nested loop (baris = mahasiswa 0..2, kolom = komponen 0..2) untuk meminta input dari pengguna.',
        'Hitung rata-rata nilai tiap mahasiswa dan tampilkan dalam bentuk tabel rapi.',
      ],
      solutionCode: `#include <stdio.h>

int main() {
    int nilai[3][3];
    for (int i = 0; i < 3; i++) {
        printf("Masukkan nilai Tugas, UTS, UAS Mhs %d: ", i + 1);
        for (int j = 0; j < 3; j++) {
            scanf("%d", &nilai[i][j]);
        }
    }

    printf("\\n--- Rekap Rata-rata ---\\n");
    for (int i = 0; i < 3; i++) {
        int total = 0;
        for (int j = 0; j < 3; j++) {
            total += nilai[i][j];
        }
        printf("Mahasiswa %d -> Rata-rata: %.2f\\n", i + 1, total / 3.0);
    }
    return 0;
}`,
      solutionNotes:
        'Perhatikan pembagian dengan 3.0 (bukan 3) agar hasilnya bertipe pecahan (floating-point) dan tidak terpotong menjadi integer.',
    },
  },
  {
    id: 'string',
    number: 2,
    title: 'String & <string.h>',
    shortTitle: 'String C',
    subtitle: 'Memahami array karakter, null terminator \\0, dan fungsi manipulasi teks standar.',
    iconName: 'Type',
    estimatedTime: '15 menit',
    conceptSummary: {
      overview:
        'Berbeda dengan Python atau JavaScript, bahasa C tidak punya tipe data "string" bawaan. Di C, string sebenarnya adalah Array of char yang WAJIB diakhiri dengan karakter khusus \'\\0\' (null terminator) sebagai tanda berhenti.',
      keyPoints: [
        {
          title: 'Null Terminator (\\0)',
          code: 'char nama[6] = "Budi"; // Indeks 0..3 huruf, [4] = \'\\0\'',
          explanation: 'Kata "Budi" punya 4 huruf, tetapi butuh minimal ukuran 5 di memori karena ada 1 kotak tambahan untuk \'\\0\'.',
        },
        {
          title: 'Fungsi Penting <string.h>',
          code: 'strlen(s);       // Panjang teks tanpa \\0\nstrcpy(dst, src); // Salin string\nstrcmp(a, b);     // 0 jika sama persis',
          explanation: 'String di C TIDAK bisa dibandingkan dengan tanda == atau disalin dengan =. Gunakan strcmp() untuk membandingkan dan strcpy() untuk menyalin.',
        },
      ],
      commonMistake: {
        title: 'Membandingkan dua string memakai ==',
        wrongCode: 'if (password == "1234") { ... } // SALAH! Ini membandingkan alamat memori',
        rightCode: 'if (strcmp(password, "1234") == 0) { ... } // BENAR!',
        explanation: 'Operator == hanya membandingkan alamat memori dua array, bukan isi hurufnya. strcmp() mengembalikan 0 apabila kedua string identik.',
      },
    },
    tracingCases: [
      {
        id: 'trace-string-1',
        title: 'Mengukur Panjang & Membandingkan String dengan <string.h>',
        description:
          'Ikuti bagaimana strcpy, strlen, dan strcmp bekerja langkah demi langkah pada array karakter.',
        language: 'c',
        question: 'Tebak output yang akan dicetak pada baris printf terakhir!',
        expectedOutput: 'Panjang: 4 | Sama!',
        logicSummary:
          'strcpy menyalin "Kode" ke kata2. strlen("Kode") bernilai 4 (tanpa \\0). Karena isi kata1 dan kata2 sama, strcmp mengembalikan 0 sehingga kondisi 0 == 0 benar.',
        lines: [
          'char kata1[10] = "Kode";',
          'char kata2[10];',
          'strcpy(kata2, kata1);',
          'int pjg = strlen(kata2);',
          'if (strcmp(kata1, kata2) == 0) {',
          '  printf("Panjang: %d | Sama!", pjg);',
          '} else {',
          '  printf("Berbeda!");',
          '}',
        ],
        steps: [
          {
            line: 1,
            variables: [{ name: 'kata1', value: "{'K','o','d','e','\\0'}", type: 'char[10]', changed: true }],
            output: [],
            note: 'kata1 menampung 4 huruf + 1 karakter null terminator \\0 di indeks ke-4.',
          },
          {
            line: 2,
            variables: [
              { name: 'kata1', value: '"Kode"', type: 'char[10]' },
              { name: 'kata2', value: '(belum diisi)', type: 'char[10]', changed: true },
            ],
            output: [],
            note: 'kata2 disiapkan sebagai array kosong berukuran 10 karakter.',
          },
          {
            line: 3,
            variables: [
              { name: 'kata1', value: '"Kode"', type: 'char[10]' },
              { name: 'kata2', value: '"Kode"', type: 'char[10]', changed: true },
            ],
            output: [],
            note: 'strcpy menyalin semua karakter dari kata1 beserta \\0 ke kata2.',
          },
          {
            line: 4,
            variables: [
              { name: 'kata1', value: '"Kode"', type: 'char[10]' },
              { name: 'kata2', value: '"Kode"', type: 'char[10]' },
              { name: 'pjg', value: '4', type: 'int', changed: true },
            ],
            output: [],
            note: 'strlen menghitung karakter sebelum \\0, yaitu K-o-d-e = 4.',
          },
          {
            line: 5,
            variables: [
              { name: 'kata1', value: '"Kode"', type: 'char[10]' },
              { name: 'kata2', value: '"Kode"', type: 'char[10]' },
              { name: 'pjg', value: '4', type: 'int' },
            ],
            output: [],
            note: 'strcmp("Kode", "Kode") mengembalikan 0. Kondisi 0 == 0 bernilai BENAR.',
          },
          {
            line: 6,
            variables: [{ name: 'pjg', value: '4', type: 'int' }],
            output: ['Panjang: 4 | Sama!'],
            note: 'Masuk ke blok if dan mencetak output.',
          },
        ],
      },
    ],
    drills: [
      {
        id: 'drill-string-1',
        type: 'fill',
        levelLabel: 'Dasar',
        title: 'Latihan 1: Header & Perbandingan Password',
        instruction:
          'Lengkapi header dan pemanggilan fungsi untuk mengecek kecocokan input kata sandi.',
        segments: [
          { type: 'code', text: '#include <stdio.h>\n#include <' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['string.h'],
            placeholder: 'header',
            widthCh: 10,
            hint: 'Library standar untuk manipulasi string di C.',
            explanation: '<string.h> menyediakan fungsi strlen, strcpy, strcmp, dan strcat.',
          },
          { type: 'code', text: '>\n\nint main() {\n  char pass[20] = "uas2026";\n  if (' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['strcmp(pass, "uas2026") == 0', 'strcmp(pass,"uas2026")==0', 'strcmp(pass, "uas2026")==0'],
            placeholder: 'cek kesamaan string',
            widthCh: 28,
            hint: 'Gunakan strcmp(pass, "uas2026") lalu cek apakah hasilnya == 0.',
            explanation: 'strcmp mengembalikan 0 ketika kedua string memiliki isi karakter yang sama persis.',
          },
          { type: 'code', text: ') {\n    printf("Akses Diterima\\n");\n  }\n  return 0;\n}' },
        ],
      },
      {
        id: 'drill-string-2',
        type: 'fill',
        levelLabel: 'Menengah',
        title: 'Latihan 2: Menyalin String ke Variabel Baru',
        instruction:
          'Lengkapi fungsi untuk menyalin teks dari sumber ke tujuan dan mengetahui panjangnya.',
        segments: [
          { type: 'code', text: 'char asal[] = "Algoritma";\nchar tujuan[20];\n' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['strcpy(tujuan, asal)', 'strcpy(tujuan,asal)'],
            placeholder: 'salin string',
            widthCh: 22,
            hint: 'Urutan argumen: (tujuan, sumber).',
            explanation: 'strcpy(tujuan, asal) menyalin isi asal ke array tujuan.',
          },
          { type: 'code', text: ';\nint panjang = ' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['strlen(tujuan)', 'strlen(asal)'],
            placeholder: 'hitung panjang',
            widthCh: 16,
            hint: 'Fungsi untuk menghitung panjang string.',
            explanation: 'strlen() menghitung jumlah karakter sebelum \\0.',
          },
          { type: 'code', text: ';' },
        ],
      },
      {
        id: 'drill-string-3',
        type: 'mcq',
        levelLabel: 'Bug Hunter',
        title: 'Latihan 3: Mengapa Program Ini Berbahaya?',
        instruction: 'Temukan masalah pada kode deklarasi string di bawah ini!',
        code: 'char kota[5] = "Medan";\nprintf("%s", kota);',
        options: [
          { id: 'a', label: 'Kurang header <math.h>', isCorrect: false },
          { id: 'b', label: 'Ukuran 5 tidak cukup untuk menyimpan \\0 (butuh minimal 6)', isCorrect: true },
          { id: 'c', label: 'Format %s seharusnya %c', isCorrect: false },
          { id: 'd', label: 'String tidak boleh memakai huruf kapital', isCorrect: false },
        ],
        explanation:
          '"Medan" memiliki 5 huruf (M-e-d-a-n) ditambah 1 karakter null terminator \\0, sehingga butuh minimal char kota[6]. Tanpa \\0, printf("%s") bisa membaca memori sampah.',
      },
    ],
    challenge: {
      title: 'Proyek Mini Tahap 2: Menyimpan Daftar Nama Mahasiswa',
      scenario:
        'Sekarang sistem rekap tidak hanya menyimpan angka, tetapi juga nama masing-masing mahasiswa serta status kelulusan ("LULUS" / "REMIDI") berbasis string.',
      checklist: [
        'Buat array string 2D: char nama[3][30]; untuk menampung 3 nama mahasiswa (maks 29 huruf).',
        'Baca nama menggunakan fgets() atau scanf(" %[^\\n]", nama[i]) agar nama dengan spasi terbaca.',
        'Gunakan strcpy() untuk mengisi variabel status menjadi "LULUS" jika rata-rata >= 60, atau "REMIDI" jika < 60.',
      ],
      solutionCode: `#include <stdio.h>
#include <string.h>

int main() {
    char nama[3][30];
    char status[3][10];
    float rata[3];

    for (int i = 0; i < 3; i++) {
        printf("Nama Mahasiswa %d: ", i + 1);
        scanf(" %[^\\n]", nama[i]);
        printf("Nilai rata-rata %s: ", nama[i]);
        scanf("%f", &rata[i]);

        if (rata[i] >= 60.0) {
            strcpy(status[i], "LULUS");
        } else {
            strcpy(status[i], "REMIDI");
        }
    }

    printf("\\n=== Daftar Status ===\\n");
    for (int i = 0; i < 3; i++) {
        printf("%-20s | %.2f | %s\\n", nama[i], rata[i], status[i]);
    }
    return 0;
}`,
      solutionNotes:
        'Spasi sebelum %[^\\n] di scanf sangat penting untuk membuang sisa karakter Enter (\\n) dari input sebelumnya.',
    },
  },
  {
    id: 'function',
    number: 3,
    title: 'Function & Scope',
    shortTitle: 'Function & Scope',
    subtitle: 'Memecah program besar menjadi fungsi kecil, pass by value, dan ruang lingkup variabel.',
    iconName: 'Workflow',
    estimatedTime: '15 menit',
    conceptSummary: {
      overview:
        'Function (fungsi) ibarat mesin pembuat jus: kita masukkan bahan (parameter), mesin memprosesnya di ruang tertutup (local scope), lalu mengeluarkan hasil (return value). Fungsi tanpa nilai kembalian memakai tipe void.',
      keyPoints: [
        {
          title: 'Fungsi dengan Return Value vs Void',
          code: 'int tambah(int a, int b) { return a + b; }\nvoid sapa() { printf("Halo!"); }',
          explanation: 'Fungsi bertipe int wajib mengembalikan nilai dengan return. Fungsi void hanya menjalankan aksi tanpa mengembalikan nilai.',
        },
        {
          title: 'Pass by Value & Local Scope',
          code: 'void ubah(int x) { x = 99; } // Hanya mengubah salinan x',
          explanation: 'Secara default, parameter di C dikirim dengan cara disalin (pass by value). Perubahan variabel di dalam fungsi tidak mengubah variabel asli di main().',
        },
      ],
      commonMistake: {
        title: 'Mengira perubahan parameter di fungsi otomatis mengubah variabel di main()',
        wrongCode: 'void naikkan(int skor) { skor += 10; }\n// Di main: naikkan(nilai); -> nilai tetap sama!',
        rightCode: 'int naikkan(int skor) { return skor + 10; }\n// Di main: nilai = naikkan(nilai);',
        explanation: 'Karena variabel lokal hanya hidup selama fungsi berjalan dan menerima salinan nilai, simpan hasil return ke variabel di main() atau gunakan pointer.',
      },
    },
    tracingCases: [
      {
        id: 'trace-function-1',
        title: 'Pass by Value & Nilai Kembalian (Return)',
        description:
          'Perhatikan perbedaan antara variabel x di main() dan salinannya di dalam fungsi hitung().',
        language: 'c',
        question: 'Tebak berapa nilai x dan hasil yang akan dicetak di akhir main()!',
        expectedOutput: 'x = 5, hasil = 15',
        logicSummary:
          'Fungsi hitung menerima salinan x (yaitu 5) ke parameter n. Di dalam hitung(), n diubah menjadi 15 lalu dikembalikan ke variabel hasil. Nilai x asli di main() tetap 5.',
        lines: [
          'int hitung(int n) {',
          '  n = n * 3;',
          '  return n;',
          '}',
          'int main() {',
          '  int x = 5;',
          '  int hasil = hitung(x);',
          '  printf("x = %d, hasil = %d", x, hasil);',
          '  return 0;',
          '}',
        ],
        steps: [
          {
            line: 5,
            variables: [],
            output: [],
            note: 'Eksekusi program C selalu dimulai dari fungsi main().',
          },
          {
            line: 6,
            variables: [{ name: 'main::x', value: '5', type: 'int', changed: true }],
            output: [],
            note: 'Variabel lokal x di main() bernilai 5.',
          },
          {
            line: 7,
            variables: [
              { name: 'main::x', value: '5', type: 'int' },
              { name: 'main::hasil', value: '(menunggu return)', type: 'int', changed: true },
            ],
            output: [],
            note: 'Memanggil hitung(x). Nilai 5 disalin ke parameter fungsi hitung.',
          },
          {
            line: 1,
            variables: [
              { name: 'main::x', value: '5', type: 'int' },
              { name: 'hitung::n', value: '5', type: 'int', changed: true },
            ],
            output: [],
            note: 'Masuk ke scope fungsi hitung(). Parameter n menerima salinan nilai 5.',
          },
          {
            line: 2,
            variables: [
              { name: 'main::x', value: '5', type: 'int' },
              { name: 'hitung::n', value: '15', type: 'int', changed: true },
            ],
            output: [],
            note: 'n diubah menjadi 5 * 3 = 15. Perhatikan main::x tetap 5!',
          },
          {
            line: 3,
            variables: [
              { name: 'main::x', value: '5', type: 'int' },
              { name: 'hitung::n', value: '15', type: 'int' },
            ],
            output: [],
            note: 'return 15 mengirim nilai 15 kembali ke pemanggil di main(), lalu scope hitung() dihapus.',
          },
          {
            line: 7,
            variables: [
              { name: 'main::x', value: '5', type: 'int' },
              { name: 'main::hasil', value: '15', type: 'int', changed: true },
            ],
            output: [],
            note: 'Nilai kembalian 15 disimpan ke variabel hasil.',
          },
          {
            line: 8,
            variables: [
              { name: 'main::x', value: '5', type: 'int' },
              { name: 'main::hasil', value: '15', type: 'int' },
            ],
            output: ['x = 5, hasil = 15'],
            note: 'Mencetak nilai x yang tetap 5 dan hasil yang bernilai 15.',
          },
        ],
      },
    ],
    drills: [
      {
        id: 'drill-function-1',
        type: 'fill',
        levelLabel: 'Dasar',
        title: 'Latihan 1: Membuat Fungsi Penentu Grade Huruf',
        instruction:
          'Lengkapi tipe pengembalian fungsi dan kata kunci return untuk fungsi penentu grade.',
        segments: [
          { type: 'code', text: '' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['char'],
            placeholder: 'tipe return',
            widthCh: 7,
            hint: 'Fungsi ini mengembalikan 1 huruf seperti \'A\' atau \'B\'.',
            explanation: 'Karena nilai kembalian berupa karakter tunggal, tipe fungsinya adalah char.',
          },
          { type: 'code', text: ' hitungGrade(float nilai) {\n  if (nilai >= 80) {\n    ' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['return \'A\'', "return 'A'"],
            placeholder: 'kembalikan A',
            widthCh: 12,
            hint: 'Kembalikan karakter \'A\' memakai petik tunggal.',
            explanation: 'return \'A\'; langsung mengakhiri fungsi dan mengirim karakter A.',
          },
          { type: 'code', text: ';\n  }\n  return \'B\';\n}' },
        ],
      },
      {
        id: 'drill-function-2',
        type: 'fill',
        levelLabel: 'Menengah',
        title: 'Latihan 2: Fungsi Void untuk Mencetak Header',
        instruction:
          'Lengkapi deklarasi fungsi yang hanya mencetak teks tanpa mengembalikan nilai.',
        segments: [
          { type: 'code', text: '' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['void'],
            placeholder: 'tipe fungsi',
            widthCh: 7,
            hint: 'Gunakan tipe khusus jika fungsi tidak punya return value.',
            explanation: 'void menandakan fungsi tidak mengembalikan nilai apa pun.',
          },
          { type: 'code', text: ' cetakGaris(int panjang) {\n  for (int i = 0; i < panjang; i++) printf("-");\n  printf("\\n");\n}\n\nint main() {\n  ' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['cetakGaris(20)', 'cetakGaris( 20 )'],
            placeholder: 'panggil fungsi (20)',
            widthCh: 16,
            hint: 'Panggil fungsi dengan argumen 20.',
            explanation: 'Fungsi void dipanggil langsung sebagai pernyataan berdiri sendiri: cetakGaris(20);',
          },
          { type: 'code', text: ';\n  return 0;\n}' },
        ],
      },
      {
        id: 'drill-function-3',
        type: 'mcq',
        levelLabel: 'Tebak Output',
        title: 'Latihan 3: Jebakan Variabel Lokal Bernama Sama',
        instruction: 'Tebak angka yang akan dicetak oleh fungsi main() di bawah ini!',
        code: 'void ubah(int a) {\n  a = a + 50;\n}\nint main() {\n  int a = 10;\n  ubah(a);\n  printf("%d", a);\n  return 0;\n}',
        options: [
          { id: 'a', label: '60', isCorrect: false },
          { id: 'b', label: '50', isCorrect: false },
          { id: 'c', label: '10', isCorrect: true },
          { id: 'd', label: 'Compile Error karena nama a sama', isCorrect: false },
        ],
        explanation:
          'Variabel a di ubah() adalah parameter lokal (pass by value), terpisah dari variabel a di main(). Mengubah salinan di ubah() tidak mengubah a di main(), sehingga tetap mencetak 10.',
      },
    ],
    challenge: {
      title: 'Proyek Mini Tahap 3: Modularisasi Perhitungan Nilai',
      scenario:
        'Agar fungsi main() tidak terlalu panjang dan berantakan, pisahkan logika menghitung nilai akhir dan menentukan grade ke dalam fungsi-fungsi tersendiri.',
      checklist: [
        'Buat fungsi float hitungNilaiAkhir(int tugas, int uts, int uas) dengan bobot 30% Tugas, 30% UTS, 40% UAS.',
        'Buat fungsi char tentukanGrade(float akhir) yang mengembalikan \'A\', \'B\', \'C\', \'D\', atau \'E\'.',
        'Panggil kedua fungsi tersebut dari dalam main().',
      ],
      solutionCode: `#include <stdio.h>

float hitungNilaiAkhir(int tugas, int uts, int uas) {
    return (0.3f * tugas) + (0.3f * uts) + (0.4f * uas);
}

char tentukanGrade(float akhir) {
    if (akhir >= 85) return 'A';
    if (akhir >= 75) return 'B';
    if (akhir >= 60) return 'C';
    if (akhir >= 50) return 'D';
    return 'E';
}

int main() {
    float akhir = hitungNilaiAkhir(80, 75, 90);
    char grade = tentukanGrade(akhir);
    printf("Nilai Akhir: %.2f | Grade: %c\\n", akhir, grade);
    return 0;
}`,
      solutionNotes:
        'Memisahkan logika ke dalam fungsi membuat kode lebih mudah dites, dibaca, dan digunakan kembali saat UAS.',
    },
  },
  {
    id: 'pointer',
    number: 4,
    title: 'Pointer & Memori',
    shortTitle: 'Pointer & Memori',
    subtitle: 'Memahami alamat memori (&), operator dereference (*), dan pass by reference.',
    iconName: 'Cpu',
    estimatedTime: '20 menit',
    conceptSummary: {
      overview:
        'Setiap variabel di RAM punya "nomor rumah" (alamat memori, misalnya 0x100). Variabel biasa menyimpan nilai (misalnya 10), sedangkan Pointer adalah variabel khusus yang menyimpan ALAMAT MEMORI milik variabel lain.',
      keyPoints: [
        {
          title: 'Dua Simbol Sakti: & dan *',
          code: 'int a = 10;\nint *p = &a; // &a = ambil alamat a\n*p = 25;     // *p = ubah isi di alamat yang ditunjuk',
          explanation: 'Tanda & (Address-of) berarti "alamat dari...". Tanda * saat diakses (*p = 25) berarti "isi nilai yang ada di alamat yang disimpan p".',
        },
        {
          title: 'Pass by Reference ke Fungsi',
          code: 'void reset(int *x) { *x = 0; }\n// Pemanggilan: reset(&skor);',
          explanation: 'Dengan mengirim alamat (&skor), fungsi bisa langsung mengubah variabel asli di main() tanpa perlu return.',
        },
      ],
      commonMistake: {
        title: 'Mengakses pointer yang belum diberi alamat (Wild / NULL Pointer)',
        wrongCode: 'int *p;\n*p = 10; // BAHAYA! p belum menunjuk ke variabel mana pun (crash)',
        rightCode: 'int a = 0;\nint *p = &a;\n*p = 10; // AMAN! p menunjuk ke alamat a',
        explanation: 'Selalu arahkan pointer ke sebuah alamat variabel yang sah (&a) atau inisialisasi dengan NULL sebelum digunakan.',
      },
    },
    tracingCases: [
      {
        id: 'trace-pointer-1',
        title: 'Mengubah Nilai Asli Variabel Lewat Pointer',
        description:
          'Amati bagaimana variabel pointer p menyimpan alamat memori x dan mengubah nilai x dari jarak jauh.',
        language: 'c',
        question: 'Tebak nilai x dan *p yang akan tercetak di Console Output!',
        expectedOutput: 'x = 30, *p = 30',
        logicSummary:
          'p menyimpan alamat x (0x100). Ketika *p diubah menjadi 30, data di alamat 0x100 ikut berubah menjadi 30. Karena x berada di alamat 0x100, maka nilai x ikut menjadi 30.',
        lines: [
          'int x = 10;',
          'int *p = &x;',
          '*p = *p + 20;',
          'printf("x = %d, *p = %d", x, *p);',
        ],
        steps: [
          {
            line: 1,
            variables: [{ name: 'x', value: '10', type: 'int', address: '0x100', changed: true }],
            output: [],
            note: 'Variabel x dibuat di alamat memori 0x100 dan diisi nilai 10.',
          },
          {
            line: 2,
            variables: [
              { name: 'x', value: '10', type: 'int', address: '0x100' },
              { name: 'p', value: '0x100 (→ x)', type: 'int*', address: '0x104', changed: true },
            ],
            output: [],
            note: 'Pointer p dibuat di alamat 0x104 dan menyimpan alamat milik x (0x100).',
          },
          {
            line: 3,
            variables: [
              { name: 'x', value: '30', type: 'int', address: '0x100', changed: true },
              { name: 'p', value: '0x100 (→ x)', type: 'int*', address: '0x104' },
            ],
            output: [],
            note: '*p membaca nilai di 0x100 (10), menambah 20 menjadi 30, lalu menyimpannya kembali ke 0x100. Nilai x otomatis menjadi 30!',
          },
          {
            line: 4,
            variables: [
              { name: 'x', value: '30', type: 'int', address: '0x100' },
              { name: 'p', value: '0x100 (→ x)', type: 'int*', address: '0x104' },
            ],
            output: ['x = 30, *p = 30'],
            note: 'Baik x maupun *p merujuk ke kotak memori 0x100 yang sama, yaitu 30.',
          },
        ],
      },
    ],
    drills: [
      {
        id: 'drill-pointer-1',
        type: 'fill',
        levelLabel: 'Dasar',
        title: 'Latihan 1: Menghubungkan Pointer & Mengubah Nilai',
        instruction:
          'Lengkapi simbol alamat (&) dan dereference (*) agar pointer ptr menunjuk ke nilai dan mengubahnya menjadi 100.',
        segments: [
          { type: 'code', text: 'int nilai = 50;\nint *ptr = ' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['&nilai'],
            placeholder: 'alamat nilai',
            widthCh: 10,
            hint: 'Gunakan operator alamat (&) pada variabel nilai.',
            explanation: '&nilai mengambil alamat memori variabel nilai untuk disimpan di ptr.',
          },
          { type: 'code', text: ';\n' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['*ptr'],
            placeholder: 'akses isi ptr',
            widthCh: 7,
            hint: 'Gunakan tanda bintang (*) untuk mengubah isi alamat yang ditunjuk ptr.',
            explanation: '*ptr = 100; mengubah isi memori tempat ptr menunjuk, sehingga nilai menjadi 100.',
          },
          { type: 'code', text: ' = 100;' },
        ],
      },
      {
        id: 'drill-pointer-2',
        type: 'fill',
        levelLabel: 'Sulit',
        title: 'Latihan 2: Fungsi Tukar Nilai (Swap) dengan Pointer',
        instruction:
          'Lengkapi parameter pointer dan pemanggilannya agar fungsi tukar() benar-benar menukar dua variabel di main().',
        segments: [
          { type: 'code', text: 'void tukar(int *a, int *b) {\n  int temp = *a;\n  *a = ' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['*b'],
            placeholder: 'isi b',
            widthCh: 5,
            hint: 'Ambil isi nilai yang ditunjuk pointer b.',
            explanation: '*b membaca nilai di alamat b lalu menyalinnya ke alamat a (*a).',
          },
          { type: 'code', text: ';\n  *b = temp;\n}\n\nint main() {\n  int x = 1, y = 2;\n  tukar(' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['&x, &y', '&x,&y'],
            placeholder: 'kirim alamat x, y',
            widthCh: 10,
            hint: 'Kirimkan alamat x dan alamat y.',
            explanation: 'Karena parameter bertipe int*, argumen harus berupa alamat: &x, &y.',
          },
          { type: 'code', text: ');\n  return 0;\n}' },
        ],
      },
      {
        id: 'drill-pointer-3',
        type: 'mcq',
        levelLabel: 'Tebak Output',
        title: 'Latihan 3: Dua Pointer Menunjuk Variabel yang Sama',
        instruction: 'Perhatikan pointer p1 dan p2 berikut, lalu tentukan nilai akhir yang dicetak!',
        code: 'int n = 4;\nint *p1 = &n;\nint *p2 = p1;\n*p2 = (*p1) * 5;\nprintf("%d", n);',
        options: [
          { id: 'a', label: '4', isCorrect: false },
          { id: 'b', label: '20', isCorrect: true },
          { id: 'c', label: '9', isCorrect: false },
          { id: 'd', label: 'Error tipe data pointer', isCorrect: false },
        ],
        explanation:
          'p2 = p1 menyalin alamat n ke p2. Jadi baik *p1 maupun *p2 merujuk ke n. (*p1) * 5 = 4 * 5 = 20, lalu disimpan ke *p2 yang adalah n.',
      },
    ],
    challenge: {
      title: 'Proyek Mini Tahap 4: Update Nilai Bonus via Pointer',
      scenario:
        'Terkadang dosen memberikan nilai bonus (+5 poin) untuk mahasiswa yang aktif di kelas. Gunakan pointer untuk memodifikasi nilai asli mahasiswa secara langsung melalui fungsi void.',
      checklist: [
        'Buat fungsi void beriBonus(float *nilai, float tambahan).',
        'Pastikan nilai tidak melebihi batas maksimal 100.0 di dalam fungsi tersebut.',
        'Panggil beriBonus(&nilaiMhs, 5.0) dari main() dan buktikan nilai asli berubah.',
      ],
      solutionCode: `#include <stdio.h>

void beriBonus(float *nilai, float tambahan) {
    *nilai += tambahan;
    if (*nilai > 100.0f) {
        *nilai = 100.0f;
    }
}

int main() {
    float nilaiMhs = 97.0f;
    printf("Sebelum bonus: %.1f\\n", nilaiMhs);
    beriBonus(&nilaiMhs, 5.0f);
    printf("Sesudah bonus: %.1f\\n", nilaiMhs);
    return 0;
}`,
      solutionNotes:
        'Fungsi void beriBonus tidak butuh return karena langsung memodifikasi memori asli melalui pointer *nilai.',
    },
  },
  {
    id: 'struct',
    number: 5,
    title: 'Struct (Tipe Data Bentukan)',
    shortTitle: 'Struct',
    subtitle: 'Mengelompokkan berbagai tipe data menjadi satu paket objek seperti struct Mahasiswa.',
    iconName: 'Boxes',
    estimatedTime: '15 menit',
    conceptSummary: {
      overview:
        'Array hanya bisa menyimpan satu tipe data yang sama (misal semua int). Kalau kita ingin menyimpan data 1 Mahasiswa yang punya Nama (char[]), NIM (char[]), dan IPK (float), kita membutuhkan Struct sebagai cetakan/blueprint.',
      keyPoints: [
        {
          title: 'Membuat Blueprint & Variabel Struct',
          code: 'struct Mahasiswa {\n  char nama[30];\n  float ipk;\n};\nstruct Mahasiswa m1;',
          explanation: 'Kata kunci struct membungkus beberapa variabel (field) menjadi satu tipe data baru yang rapi.',
        },
        {
          title: 'Operator Titik (.) vs Panah (->)',
          code: 'm1.ipk = 3.85;     // Variabel struct biasa -> pakai .\nptr->ipk = 3.90;   // Pointer ke struct    -> pakai ->',
          explanation: 'Jika mengakses dari variabel struct biasa gunakan titik (.). Jika mengakses lewat pointer struct gunakan tanda panah (->).',
        },
      ],
      commonMistake: {
        title: 'Lupa titik koma (;) setelah kurung kurawal tutup struct',
        wrongCode: 'struct Mahasiswa {\n  int umur;\n} // ERROR saat compile! Kurang ;',
        rightCode: 'struct Mahasiswa {\n  int umur;\n}; // BENAR! Wajib ada titik koma',
        explanation: 'Berbeda dengan fungsi atau if/for, definisi struct di bahasa C harus selalu ditutup dengan tanda titik koma (;).',
      },
    },
    tracingCases: [
      {
        id: 'trace-struct-1',
        title: 'Akses Field Struct dengan Operator Titik (.) dan Panah (->)',
        description:
          'Ikuti perubahan nilai field di dalam struct Mahasiswa baik secara langsung maupun lewat pointer.',
        language: 'c',
        question: 'Tebak output akhir yang dicetak untuk nama dan nilai m1!',
        expectedOutput: 'Rina: 92',
        logicSummary:
          'm1.nilai awalnya diisi 85. Kemudian pointer p diarahkan ke &m1, lalu p->nilai = 92 mengubah nilai milik m1 menjadi 92.',
        lines: [
          'struct Mhs { char nama[20]; int nilai; };',
          'struct Mhs m1;',
          'strcpy(m1.nama, "Rina");',
          'm1.nilai = 85;',
          'struct Mhs *p = &m1;',
          'p->nilai = 92;',
          'printf("%s: %d", m1.nama, m1.nilai);',
        ],
        steps: [
          {
            line: 1,
            variables: [{ name: 'struct Mhs', value: '(blueprint)', type: 'definition', changed: true }],
            output: [],
            note: 'Cetakan struct Mhs didefinisikan dengan 2 field: nama dan nilai.',
          },
          {
            line: 2,
            variables: [{ name: 'm1', value: '{nama: ?, nilai: ?}', type: 'struct Mhs', address: '0x200', changed: true }],
            output: [],
            note: 'Variabel m1 dibuat dari cetakan struct Mhs di alamat 0x200.',
          },
          {
            line: 3,
            variables: [{ name: 'm1', value: '{nama: "Rina", nilai: ?}', type: 'struct Mhs', address: '0x200', changed: true }],
            output: [],
            note: 'Field nama diisi "Rina" menggunakan strcpy dan operator titik (.).',
          },
          {
            line: 4,
            variables: [{ name: 'm1', value: '{nama: "Rina", nilai: 85}', type: 'struct Mhs', address: '0x200', changed: true }],
            output: [],
            note: 'Field nilai diisi 85 menggunakan m1.nilai.',
          },
          {
            line: 5,
            variables: [
              { name: 'm1', value: '{nama: "Rina", nilai: 85}', type: 'struct Mhs', address: '0x200' },
              { name: 'p', value: '0x200 (→ m1)', type: 'struct Mhs*', changed: true },
            ],
            output: [],
            note: 'Pointer p dibuat dan diarahkan ke alamat m1 (0x200).',
          },
          {
            line: 6,
            variables: [
              { name: 'm1', value: '{nama: "Rina", nilai: 92}', type: 'struct Mhs', address: '0x200', changed: true },
              { name: 'p', value: '0x200 (→ m1)', type: 'struct Mhs*' },
            ],
            output: [],
            note: 'Operator panah (p->nilai) langsung mengubah field nilai milik m1 menjadi 92!',
          },
          {
            line: 7,
            variables: [{ name: 'm1', value: '{nama: "Rina", nilai: 92}', type: 'struct Mhs', address: '0x200' }],
            output: ['Rina: 92'],
            note: 'Mencetak m1.nama dan m1.nilai yang sudah diperbarui.',
          },
        ],
      },
    ],
    drills: [
      {
        id: 'drill-struct-1',
        type: 'fill',
        levelLabel: 'Dasar',
        title: 'Latihan 1: Mendefinisikan & Mengakses Array of Struct',
        instruction:
          'Lengkapi definisi struct dan cara mengakses field pada elemen array struct.',
        segments: [
          { type: 'code', text: 'typedef ' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['struct'],
            placeholder: 'kata kunci',
            widthCh: 8,
            hint: 'Kata kunci C untuk membuat tipe data bentukan.',
            explanation: 'typedef struct digunakan agar kita tidak perlu mengetik kata struct berulang kali.',
          },
          { type: 'code', text: ' {\n  char nim[15];\n  float ipk;\n} Mahasiswa;\n\nint main() {\n  Mahasiswa kelas[2];\n  ' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['kelas[0].ipk'],
            placeholder: 'akses ipk ke-0',
            widthCh: 14,
            hint: 'Pilih indeks [0] lalu gunakan operator titik untuk field ipk.',
            explanation: 'kelas[0] adalah variabel struct biasa, sehingga diakses dengan titik: kelas[0].ipk.',
          },
          { type: 'code', text: ' = 3.75;\n  return 0;\n}' },
        ],
      },
      {
        id: 'drill-struct-2',
        type: 'fill',
        levelLabel: 'Menengah',
        title: 'Latihan 2: Mengakses Struct Melalui Pointer',
        instruction:
          'Pilih operator yang benar ketika menerima parameter berupa pointer ke struct.',
        segments: [
          { type: 'code', text: 'void tampil(Mahasiswa *m) {\n  printf("IPK: %.2f\\n", ' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['m->ipk'],
            placeholder: 'akses via pointer',
            widthCh: 9,
            hint: 'Gunakan tanda panah (->) karena m adalah pointer.',
            explanation: 'm adalah pointer ke Mahasiswa, sehingga field ipk diakses dengan m->ipk.',
          },
          { type: 'code', text: ');\n}' },
        ],
      },
      {
        id: 'drill-struct-3',
        type: 'mcq',
        levelLabel: 'Bug Hunter',
        title: 'Latihan 3: Perbaiki Operator Akses yang Salah',
        instruction: 'Baris mana yang menyebabkan error kompilasi pada kode berikut?',
        code: 'typedef struct { int id; } Buku;\nBuku rak[3];\nBuku *p = &rak[1];\n(*p)->id = 10; // Baris X',
        options: [
          { id: 'a', label: 'Benar semua, tidak ada error', isCorrect: false },
          { id: 'b', label: 'Baris X salah: (*p) sudah bertipe Buku, harusnya (*p).id atau p->id', isCorrect: true },
          { id: 'c', label: 'Buku *p = &rak[1] tidak valid di C', isCorrect: false },
          { id: 'd', label: 'Array struct tidak boleh ditunjuk oleh pointer', isCorrect: false },
        ],
        explanation:
          'p adalah pointer (pakai p->id), sedangkan *p sudah di-dereference menjadi struct biasa (pakai (*p).id). Memakai (*p)->id akan ditolak compiler!',
      },
    ],
    challenge: {
      title: 'Proyek Mini Tahap 5: Array of Struct Mahasiswa',
      scenario:
        'Gabungkan Array, String, Function, dan Struct untuk menyimpan profil lengkap 3 mahasiswa dalam satu Array of Struct bernama Mahasiswa daftar[3].',
      checklist: [
        'Buat typedef struct Mahasiswa dengan field: nim, nama, tugas, uts, uas, akhir, dan grade.',
        'Isi data 3 mahasiswa menggunakan loop.',
        'Cetak tabel rekap lengkap dengan rapi menggunakan fungsi void cetakRekap(Mahasiswa data[], int jumlah).',
      ],
      solutionCode: `#include <stdio.h>

typedef struct {
    char nim[15];
    char nama[30];
    int tugas, uts, uas;
    float akhir;
    char grade;
} Mahasiswa;

void cetakRekap(Mahasiswa data[], int n) {
    printf("\\n%-10s %-15s %-6s %-5s\\n", "NIM", "Nama", "Akhir", "Grade");
    for (int i = 0; i < n; i++) {
        printf("%-10s %-15s %-6.2f %-5c\\n",
               data[i].nim, data[i].nama, data[i].akhir, data[i].grade);
    }
}

int main() {
    Mahasiswa daftar[2] = {
        {"260101", "Andi Pratama", 85, 80, 90, 85.5f, 'A'},
        {"260102", "Siti Aminah", 70, 75, 72, 72.3f, 'C'}
    };
    cetakRekap(daftar, 2);
    return 0;
}`,
      solutionNotes:
        'Menggunakan Array of Struct jauh lebih aman dan terstruktur dibanding memelihara 5 array terpisah.',
    },
  },
  {
    id: 'file-handling',
    number: 6,
    title: 'File Handling (fopen, fprintf, fscanf)',
    shortTitle: 'File Handling',
    subtitle: 'Menyimpan dan membaca data secara permanen ke file .txt agar tidak hilang saat program ditutup.',
    iconName: 'FileText',
    estimatedTime: '15 menit',
    conceptSummary: {
      overview:
        'Variabel di RAM akan hilang begitu program selesai ditutup. Dengan File Handling di C, kita bisa menyimpan data ke harddisk dalam bentuk file teks (.txt) agar bisa dibuka lagi kapan saja.',
      keyPoints: [
        {
          title: '3 Langkah Wajib: Buka → Proses → Tutup',
          code: 'FILE *fp = fopen("data.txt", "w");\nfprintf(fp, "Halo File\\n");\nfclose(fp);',
          explanation: 'Selalu deklarasikan pointer FILE*, buka file dengan fopen(), tulis/baca dengan fprintf()/fscanf(), dan WAJIB tutup dengan fclose().',
        },
        {
          title: '3 Mode Utama fopen()',
          code: '"w" // Write  : buat baru / timpa isi lama\n"a" // Append : tambah di baris paling bawah\n"r" // Read   : hanya membaca (NULL jika file tidak ada)',
          explanation: 'Hati-hati memilih mode "w" karena akan menghapus seluruh isi file lama jika file sudah ada!',
        },
      ],
      commonMistake: {
        title: 'Tidak mengecek NULL saat mode "r" dan lupa fclose()',
        wrongCode: 'FILE *fp = fopen("tidak_ada.txt", "r");\nfscanf(fp, "%d", &x); // CRASH jika file belum ada!',
        rightCode: 'FILE *fp = fopen("data.txt", "r");\nif (fp == NULL) { printf("File tidak ditemukan!"); return 1; }',
        explanation: 'Jika file tidak ditemukan saat mode "r", fopen() mengembalikan NULL. Selalu cek if (fp == NULL) sebelum membaca file.',
      },
    },
    tracingCases: [
      {
        id: 'trace-file-1',
        title: 'Menulis & Menambah Data ke File rekap.txt',
        description:
          'Ikuti perbedaan efek mode "w" (menulis ulang) dan mode "a" (menambahkan di akhir) pada isi file.',
        language: 'c',
        question: 'Tebak apa isi akhir file rekap.txt dan output di layar!',
        expectedOutput: 'Data tersimpan!',
        logicSummary:
          'fopen dengan "w" membuat file kosong lalu menulis "Andi 85". Setelah ditutup dan dibuka lagi dengan "a", baris "Budi 90" ditambahkan di bawahnya tanpa menghapus Andi.',
        lines: [
          'FILE *fp = fopen("rekap.txt", "w");',
          'fprintf(fp, "Andi 85\\n");',
          'fclose(fp);',
          'fp = fopen("rekap.txt", "a");',
          'fprintf(fp, "Budi 90\\n");',
          'fclose(fp);',
          'printf("Data tersimpan!");',
        ],
        steps: [
          {
            line: 1,
            variables: [
              { name: 'fp', value: '0xF01 (mode: w)', type: 'FILE*', changed: true },
              { name: 'rekap.txt', value: '"" (kosong)', type: 'Disk File', changed: true },
            ],
            output: [],
            note: 'Membuka rekap.txt dengan mode "w". Jika file sudah ada sebelumnya, isinya dikosongkan.',
          },
          {
            line: 2,
            variables: [
              { name: 'fp', value: '0xF01 (mode: w)', type: 'FILE*' },
              { name: 'rekap.txt', value: '"Andi 85\\n"', type: 'Disk File', changed: true },
            ],
            output: [],
            note: 'fprintf menulis teks "Andi 85" ke dalam stream file fp.',
          },
          {
            line: 3,
            variables: [
              { name: 'fp', value: '(ditutup)', type: 'FILE*', changed: true },
              { name: 'rekap.txt', value: '"Andi 85\\n"', type: 'Disk File' },
            ],
            output: [],
            note: 'fclose(fp) menyimpan buffer ke disk secara permanen dan melepas file.',
          },
          {
            line: 4,
            variables: [
              { name: 'fp', value: '0xF02 (mode: a)', type: 'FILE*', changed: true },
              { name: 'rekap.txt', value: '"Andi 85\\n"', type: 'Disk File' },
            ],
            output: [],
            note: 'Membuka kembali rekap.txt dengan mode "a" (Append). Data lama tetap aman.',
          },
          {
            line: 5,
            variables: [
              { name: 'fp', value: '0xF02 (mode: a)', type: 'FILE*' },
              { name: 'rekap.txt', value: '"Andi 85\\nBudi 90\\n"', type: 'Disk File', changed: true },
            ],
            output: [],
            note: 'fprintf menulis "Budi 90" tepat di baris setelah "Andi 85".',
          },
          {
            line: 6,
            variables: [
              { name: 'fp', value: '(ditutup)', type: 'FILE*', changed: true },
              { name: 'rekap.txt', value: '"Andi 85\\nBudi 90\\n"', type: 'Disk File' },
            ],
            output: [],
            note: 'File kembali ditutup dengan aman.',
          },
          {
            line: 7,
            variables: [{ name: 'rekap.txt', value: '"Andi 85\\nBudi 90\\n"', type: 'Disk File' }],
            output: ['Data tersimpan!'],
            note: 'Program selesai dan mencetak konfirmasi di layar.',
          },
        ],
      },
    ],
    drills: [
      {
        id: 'drill-file-1',
        type: 'fill',
        levelLabel: 'Dasar',
        title: 'Latihan 1: Menambah Catatan Tanpa Menghapus Isi Lama',
        instruction: 'Lengkapi mode fopen, fungsi tulis file, dan fungsi penutup file.',
        segments: [
          { type: 'code', text: 'FILE *f = fopen("log.txt", "' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['a'],
            placeholder: 'mode',
            widthCh: 4,
            hint: 'Ingin menambah (append) tanpa menimpa isi lama.',
            explanation: 'Mode "a" (append) menambahkan tulisan baru di akhir file.',
          },
          { type: 'code', text: '");\nif (f != NULL) {\n  ' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['fprintf'],
            placeholder: 'fungsi tulis',
            widthCh: 9,
            hint: 'Mirip printf, tapi diawali huruf f untuk file.',
            explanation: 'fprintf(f, ...) menulis teks terformat ke dalam file f.',
          },
          { type: 'code', text: '(f, "Sesi selesai\\n");\n  ' },
          {
            type: 'blank',
            id: 'b3',
            answers: ['fclose(f)'],
            placeholder: 'tutup file',
            widthCh: 11,
            hint: 'Jangan lupa menutup pointer f.',
            explanation: 'fclose(f) memastikan seluruh data di buffer benar-benar tersimpan ke file.',
          },
          { type: 'code', text: ';\n}' },
        ],
      },
      {
        id: 'drill-file-2',
        type: 'fill',
        levelLabel: 'Menengah',
        title: 'Latihan 2: Membaca Data dari File dengan fscanf',
        instruction: 'Lengkapi pengecekan file gagal dibuka dan pembacaan baris memakai fscanf.',
        segments: [
          { type: 'code', text: 'FILE *fp = fopen("skor.txt", "r");\nif (' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['fp == NULL', 'fp==NULL'],
            placeholder: 'cek gagal',
            widthCh: 12,
            hint: 'Periksa apakah fp bernilai NULL.',
            explanation: 'Jika file skor.txt tidak ada, fopen("r") mengembalikan NULL.',
          },
          { type: 'code', text: ') {\n  printf("File tidak ada!\\n");\n  return 1;\n}\nint skor;\nwhile (' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['fscanf(fp, "%d", &skor)', 'fscanf(fp,"%d",&skor)'],
            placeholder: 'baca integer dari fp',
            widthCh: 24,
            hint: 'Gunakan fscanf(fp, "%d", &skor) untuk membaca satu angka tiap iterasi.',
            explanation: 'fscanf mengembalikan jumlah data yang berhasil dibaca (1), atau EOF jika file sudah habis.',
          },
          { type: 'code', text: ' != EOF) {\n  printf("Skor: %d\\n", skor);\n}\nfclose(fp);' },
        ],
      },
      {
        id: 'drill-file-3',
        type: 'mcq',
        levelLabel: 'Analisis Mode',
        title: 'Latihan 3: Apa Isi Akhir catatan.txt?',
        instruction: 'Telusuri urutan operasi file berikut dengan cermat!',
        code: 'FILE *f = fopen("catatan.txt", "w");\nfprintf(f, "Baris 1\\n");\nfclose(f);\n\nf = fopen("catatan.txt", "w");\nfprintf(f, "Baris 2\\n");\nfclose(f);',
        options: [
          { id: 'a', label: 'Baris 1 diikuti Baris 2', isCorrect: false },
          { id: 'b', label: 'Hanya Baris 2 saja', isCorrect: true },
          { id: 'c', label: 'Hanya Baris 1 saja', isCorrect: false },
          { id: 'd', label: 'File menjadi kosong', isCorrect: false },
        ],
        explanation:
          'Pemanggilan fopen("catatan.txt", "w") yang kedua menghapus seluruh isi file sebelumnya ("Baris 1"), lalu menuliskan "Baris 2". Jika ingin menambah, harus memakai mode "a".',
      },
    ],
    challenge: {
      title: 'Proyek Mini Tahap 6: Ekspor Rekap Nilai ke rekap_nilai.txt',
      scenario:
        'Tambahkan fitur ekspor agar data Array of Struct Mahasiswa yang sudah dihitung di Modul 5 tersimpan permanen ke dalam file rekap_nilai.txt.',
      checklist: [
        'Buat fungsi void simpanKeFile(Mahasiswa data[], int n).',
        'Buka file "rekap_nilai.txt" dengan mode "w" dan cek if (fp == NULL).',
        'Tulis seluruh baris mahasiswa menggunakan fprintf() dan tutup dengan fclose(fp).',
      ],
      solutionCode: `#include <stdio.h>

typedef struct {
    char nim[15];
    char nama[30];
    float akhir;
    char grade;
} Mahasiswa;

void simpanKeFile(Mahasiswa data[], int n) {
    FILE *fp = fopen("rekap_nilai.txt", "w");
    if (fp == NULL) {
        printf("Gagal membuat file!\\n");
        return;
    }
    fprintf(fp, "NIM,Nama,NilaiAkhir,Grade\\n");
    for (int i = 0; i < n; i++) {
        fprintf(fp, "%s,%s,%.2f,%c\\n",
                data[i].nim, data[i].nama, data[i].akhir, data[i].grade);
    }
    fclose(fp);
    printf("Berhasil disimpan ke rekap_nilai.txt!\\n");
}

int main() {
    Mahasiswa mhs[2] = {
        {"260101", "Andi", 85.5f, 'A'},
        {"260102", "Siti", 72.3f, 'C'}
    };
    simpanKeFile(mhs, 2);
    return 0;
}`,
      solutionNotes:
        'Format dipisahkan koma seperti ini juga bisa langsung dibuka di Microsoft Excel sebagai file CSV jika ekstensinya diganti .csv!',
    },
  },
  {
    id: 'git',
    number: 7,
    title: 'Git & GitHub Workflow',
    shortTitle: 'Git & GitHub',
    subtitle: 'Mengelola riwayat versi kode, membuat branch fitur, dan sinkronisasi ke GitHub.',
    iconName: 'GitBranch',
    estimatedTime: '15 menit',
    conceptSummary: {
      overview:
        'Pernah menyimpan file bernama "tugas_final.c", "tugas_final_revisi.c", "tugas_final_fix_beneran.c"? Git menyelesaikan masalah itu! Git mencatat setiap perubahan kode di 4 area kerja agar kita bisa kembali ke versi lama atau bekerja tim tanpa saling menimpa file.',
      keyPoints: [
        {
          title: '3 Area Lokal + 1 Remote GitHub',
          code: 'Working Dir  --(git add)-->  Staging Area\nStaging Area --(git commit)--> Local Repo\nLocal Repo   --(git push)-->   GitHub Remote',
          explanation: 'File yang diedit berada di Working Directory. Pilih file yang siap disimpan dengan git add, catat permanen dengan git commit, lalu kirim ke cloud GitHub dengan git push.',
        },
        {
          title: 'Branching untuk Fitur Baru',
          code: 'git branch fitur-ekspor\ngit checkout fitur-ekspor',
          explanation: 'Branch membuat jalur kerja paralel agar eksperimen fitur baru tidak merusak kode utama yang sudah stabil di branch main.',
        },
      ],
      commonMistake: {
        title: 'Menjalankan git commit sebelum git add',
        wrongCode: 'git commit -m "update kode" // ERROR: nothing added to commit!',
        rightCode: 'git add .\ngit commit -m "update kode"',
        explanation: 'Git mewajibkan kita memasukkan perubahan ke Staging Area (git add) terlebih dahulu sebelum membuat snapshot (git commit).',
      },
    },
    tracingCases: [
      {
        id: 'trace-git-1',
        title: 'Alur Harian Simpan Kode dari Lokal hingga GitHub',
        description:
          'Ikuti perpindahan status file rekap.c dan posisi branch dari awal inisialisasi hingga terunggah ke GitHub.',
        language: 'bash',
        question: 'Tebak berada di area mana file rekap.c setelah perintah git commit -m "selesai" dijalankan!',
        expectedOutput: 'Branch main | Remote synced',
        logicSummary:
          'git init mengaktifkan Git, git add . memindah perubahan ke Staging Area, git commit menyimpannya di Local Repository, dan git push mengunggah commit tersebut ke GitHub Remote.',
        lines: [
          'git init',
          'git add rekap.c',
          'git commit -m "Tambah program rekap nilai"',
          'git branch -M main',
          'git push -u origin main',
        ],
        steps: [
          {
            line: 1,
            variables: [
              { name: 'Working Dir', value: 'rekap.c (Untracked)', type: 'Area', changed: true },
              { name: 'Staging Area', value: '(kosong)', type: 'Area' },
              { name: 'Local Repo', value: '(belum ada commit)', type: 'Area' },
              { name: 'GitHub Remote', value: '(kosong)', type: 'Remote' },
            ],
            output: ['Initialized empty Git repository in .git/'],
            note: 'git init membuat folder tersembunyi .git untuk mulai melacak proyek.',
          },
          {
            line: 2,
            variables: [
              { name: 'Working Dir', value: 'rekap.c (Tracked)', type: 'Area' },
              { name: 'Staging Area', value: 'rekap.c (Staged)', type: 'Area', changed: true },
              { name: 'Local Repo', value: '(belum ada commit)', type: 'Area' },
              { name: 'GitHub Remote', value: '(kosong)', type: 'Remote' },
            ],
            output: ['(rekap.c masuk ke Staging Area)'],
            note: 'git add rekap.c menandai file siap untuk dicatat pada commit berikutnya.',
          },
          {
            line: 3,
            variables: [
              { name: 'Working Dir', value: 'clean', type: 'Area', changed: true },
              { name: 'Staging Area', value: '(kosong)', type: 'Area', changed: true },
              { name: 'Local Repo', value: 'Commit #a1b2c3 ("Tambah program...")', type: 'Area', changed: true },
              { name: 'GitHub Remote', value: '(belum sinkron)', type: 'Remote' },
            ],
            output: ['[master (root-commit) a1b2c3] Tambah program rekap nilai'],
            note: 'Snapshot permanen tercipta di Local Repo. Staging Area kembali bersih.',
          },
          {
            line: 4,
            variables: [
              { name: 'Active Branch', value: 'main', type: 'Branch', changed: true },
              { name: 'Local Repo', value: 'Commit #a1b2c3 di main', type: 'Area' },
              { name: 'GitHub Remote', value: '(belum sinkron)', type: 'Remote' },
            ],
            output: ['(branch utama dinamai main)'],
            note: 'git branch -M main memastikan nama branch utama adalah "main".',
          },
          {
            line: 5,
            variables: [
              { name: 'Active Branch', value: 'main', type: 'Branch' },
              { name: 'Local Repo', value: 'Commit #a1b2c3 di main', type: 'Area' },
              { name: 'GitHub Remote', value: 'origin/main synced (#a1b2c3)', type: 'Remote', changed: true },
            ],
            output: ['Branch main | Remote synced'],
            note: 'git push mengirim seluruh riwayat commit dari Local Repo ke GitHub Remote!',
          },
        ],
      },
    ],
    drills: [
      {
        id: 'drill-git-1',
        type: 'fill',
        levelLabel: 'Dasar',
        title: 'Latihan 1: Menyimpan Perubahan ke Local Repo & Push',
        instruction:
          'Lengkapi perintah Git untuk memasukkan semua file ke staging, membuat commit, dan mengirim ke GitHub.',
        segments: [
          { type: 'code', text: '# 1. Masukkan semua perubahan ke Staging Area\n' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['git add .', 'git add --all', 'git add -A'],
            placeholder: 'perintah staging',
            widthCh: 14,
            hint: 'Gunakan git add diikuti tanda titik (.) untuk semua file.',
            explanation: 'git add . memindahkan seluruh file baru atau terubah ke Staging Area.',
          },
          { type: 'code', text: '\n# 2. Simpan snapshot dengan pesan "Selesai UAS"\n' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['git commit -m "Selesai UAS"', "git commit -m 'Selesai UAS'"],
            placeholder: 'perintah commit',
            widthCh: 28,
            hint: 'Format: git commit -m "pesan"',
            explanation: 'Flag -m wajib disertakan agar pesan commit tertulis langsung di baris perintah.',
          },
          { type: 'code', text: '\n# 3. Kirim ke branch main di GitHub\n' },
          {
            type: 'blank',
            id: 'b3',
            answers: ['git push origin main', 'git push -u origin main', 'git push'],
            placeholder: 'perintah push',
            widthCh: 22,
            hint: 'Gunakan git push origin main.',
            explanation: 'git push origin main mengunggah commit lokal ke remote origin pada branch main.',
          },
        ],
      },
      {
        id: 'drill-git-2',
        type: 'fill',
        levelLabel: 'Menengah',
        title: 'Latihan 2: Membuat dan Pindah Branch Baru',
        instruction:
          'Lengkapi perintah untuk membuat branch bernama "fitur-cari" dan melihat status file saat ini.',
        segments: [
          { type: 'code', text: '# Cek status file di working directory & staging\n' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['git status'],
            placeholder: 'cek status',
            widthCh: 13,
            hint: 'Perintah paling sering dipakai untuk mengecek status file.',
            explanation: 'git status menampilkan file mana yang merah (unstaged) dan hijau (staged).',
          },
          { type: 'code', text: '\n# Buat branch baru bernama fitur-cari\n' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['git branch fitur-cari', 'git checkout -b fitur-cari', 'git switch -c fitur-cari'],
            placeholder: 'buat branch',
            widthCh: 26,
            hint: 'Gunakan git branch nama-branch (atau git checkout -b nama-branch).',
            explanation: 'git branch fitur-cari membuat cabang baru dari posisi commit saat ini.',
          },
        ],
      },
      {
        id: 'drill-git-3',
        type: 'mcq',
        levelLabel: 'Skenario Tim',
        title: 'Latihan 3: Mengambil Perubahan Terbaru dari GitHub',
        instruction: 'Rekan setimmu baru saja mengunggah kode terbaru ke branch main di GitHub. Perintah apa yang kamu jalankan untuk memperbarui proyek lokalmu?',
        code: '# Kamu berada di branch main lokal yang tertinggal 2 commit dari GitHub',
        options: [
          { id: 'a', label: 'git init', isCorrect: false },
          { id: 'b', label: 'git pull origin main', isCorrect: true },
          { id: 'c', label: 'git push origin main', isCorrect: false },
          { id: 'd', label: 'git add .', isCorrect: false },
        ],
        explanation:
          'git pull mengambil (fetch) commit terbaru dari GitHub Remote sekaligus menggabungkannya (merge) ke branch lokalmu.',
      },
    ],
    challenge: {
      title: 'Proyek Mini Tahap 7 (Final): Backup Proyek UAS ke GitHub',
      scenario:
        'Sebagai tahap akhir persiapan UAS, simpan seluruh kode Sistem Rekap Nilai Mahasiswa yang telah kamu buat ke dalam repositori Git lokal dan unggah ke GitHub dengan rapi.',
      checklist: [
        'Buka folder proyek di terminal VS Code lalu jalankan git init.',
        'Tambahkan file sumber C (misal main.c) dan hasil ekspor menggunakan git add .',
        'Buat commit awal dengan pesan jelas: git commit -m "Versi final sistem rekap nilai".',
        'Buat branch eksperimen (git checkout -b fitur-pencarian) untuk mencoba fitur cari NIM, lalu push ke GitHub!',
      ],
      solutionCode: `# Di terminal folder proyek Anda:
git init
git add main.c
git commit -m "Versi final sistem rekap nilai mahasiswa"
git branch -M main

# Hubungkan ke repo GitHub Anda lalu unggah:
git remote add origin https://github.com/username/rekap-nilai-c.git
git push -u origin main

# Membuat branch baru untuk fitur tambahan:
git checkout -b fitur-pencarian`,
      solutionNotes:
        'Biasakan melakukan commit kecil secara berkala setiap satu fungsi selesai, bukan menumpuk semuanya di akhir!',
    },
  },
];

// Sistem Latihan Bertingkat Level 1 (Pemula) hingga Level 10 (Boss UAS Tersulit)
export const LEVEL_CHALLENGES = [
  {
    level: 1,
    difficulty: 'Pemula',
    topic: 'Array 2D',
    type: 'mcq',
    title: 'Level 1: Memetakan Koordinat Matriks',
    question:
      'Diberikan deklarasi matriks int grid[3][4]. Berapa indeks maksimum yang sah untuk mengakses elemen paling kanan-bawah tanpa melampaui batas memori?',
    code: 'int grid[3][4] = {\n  {1, 2, 3, 4},\n  {5, 6, 7, 8},\n  {9, 10, 11, 12}\n};',
    options: [
      { id: 'a', label: 'grid[3][4]', isCorrect: false },
      { id: 'b', label: 'grid[2][3]', isCorrect: true },
      { id: 'c', label: 'grid[3][3]', isCorrect: false },
      { id: 'd', label: 'grid[1][2]', isCorrect: false },
    ],
    explanation:
      'Karena indeks di C selalu dimulai dari 0, matriks [3][4] memiliki indeks baris 0..2 dan indeks kolom 0..3. Elemen paling kanan-bawah adalah grid[2][3] = 12.',
  },
  {
    level: 2,
    difficulty: 'Pemula',
    topic: 'String C',
    type: 'fill',
    title: 'Level 2: Panjang String & Null Terminator',
    instruction:
      'Lengkapi ukuran minimal array karakter untuk kata "UAS2026" (7 karakter) dan fungsi pengecekan panjangnya.',
    segments: [
      { type: 'code', text: '#include <stdio.h>\n#include <string.h>\n\nint main() {\n  // Ukuran minimal agar muat "UAS2026" + null terminator\n  char kode[' },
      {
        type: 'blank',
        id: 'b1',
        answers: ['8'],
        placeholder: 'ukuran',
        widthCh: 4,
        hint: '7 huruf + 1 kotak wajib untuk \\0.',
        explanation: '"UAS2026" punya 7 karakter. Ditambah 1 karakter \\0 menjadi 8.',
      },
      { type: 'code', text: '] = "UAS2026";\n  int len = ' },
      {
        type: 'blank',
        id: 'b2',
        answers: ['strlen(kode)'],
        placeholder: 'panjang string',
        widthCh: 14,
        hint: 'Fungsi <string.h> yang menghitung panjang string tanpa \\0.',
        explanation: 'strlen(kode) mengembalikan nilai 7.',
      },
      { type: 'code', text: ';\n  return 0;\n}' },
    ],
  },
  {
    level: 3,
    difficulty: 'Mudah',
    topic: 'Function & Scope',
    type: 'mcq',
    title: 'Level 3: Jebakan Return Value vs Pass by Value',
    question:
      'Telusuri alur pemanggilan fungsi hitung() di bawah ini. Output apa yang muncul di layar?',
    code: 'int kaliDua(int x) {\n  x = x * 2;\n  return x;\n}\nint main() {\n  int a = 3, b = 4;\n  b = kaliDua(a);\n  printf("%d %d", a, b);\n  return 0;\n}',
    options: [
      { id: 'a', label: '6 6', isCorrect: false },
      { id: 'b', label: '3 8', isCorrect: false },
      { id: 'c', label: '3 6', isCorrect: true },
      { id: 'd', label: '6 4', isCorrect: false },
    ],
    explanation:
      'kaliDua(a) mengirim nilai 3 (pass by value). Nilai a asli di main() tetap 3, sedangkan hasil kembalian 6 disimpan ke variabel b. Jadi tercetak: 3 6.',
  },
  {
    level: 4,
    difficulty: 'Menengah',
    topic: 'Pointer & Memori',
    type: 'fill',
    title: 'Level 4: Menggandakan Nilai Variabel Asli via Pointer',
    instruction:
      'Lengkapi fungsi void kuadratkan() agar variabel skor di main() berubah dari 5 menjadi 25 tanpa return.',
    segments: [
      { type: 'code', text: 'void kuadratkan(int ' },
      {
        type: 'blank',
        id: 'b1',
        answers: ['*p', '* p'],
        placeholder: 'param pointer',
        widthCh: 5,
        hint: 'Deklarasikan parameter bertipe pointer ke int.',
        explanation: 'Parameter int *p menerima alamat memori milik variabel di main().',
      },
      { type: 'code', text: ') {\n  ' },
      {
        type: 'blank',
        id: 'b2',
        answers: ['*p = (*p) * (*p)', '*p = *p * *p', '*p *= *p'],
        placeholder: 'kalikan isi p',
        widthCh: 18,
        hint: 'Simpan hasil perkalian (*p) * (*p) kembali ke *p.',
        explanation: '*p = (*p) * (*p); mengubah nilai asli di alamat yang ditunjuk p.',
      },
      { type: 'code', text: ';\n}\n\nint main() {\n  int skor = 5;\n  kuadratkan(' },
      {
        type: 'blank',
        id: 'b3',
        answers: ['&skor'],
        placeholder: 'kirim alamat',
        widthCh: 8,
        hint: 'Gunakan operator alamat & pada variabel skor.',
        explanation: '&skor mengirim alamat memori skor ke fungsi kuadratkan().',
      },
      { type: 'code', text: ');\n  printf("%d", skor); // Harus 25\n  return 0;\n}' },
    ],
  },
  {
    level: 5,
    difficulty: 'Menengah',
    topic: 'Struct',
    type: 'mcq',
    title: 'Level 5: Debugging Array of Struct + Pointer',
    question:
      'Perhatikan kode berikut. Mengapa baris yang ditandai menghasilkan output yang salah atau error saat dikompilasi?',
    code: 'typedef struct {\n  char nama[20];\n  float ipk;\n} Mhs;\n\nint main() {\n  Mhs kelas[2] = {{"Ali", 3.5}, {"Bea", 3.9}};\n  Mhs *ptr = kelas;\n  printf("%.1f", ptr[1]->ipk); // BARIS ERROR\n}',
    options: [
      { id: 'a', label: 'Mhs *ptr = kelas; tidak boleh tanpa tanda &', isCorrect: false },
      { id: 'b', label: 'ptr[1] bertipe Mhs (bukan pointer), jadi harusnya ptr[1].ipk atau (ptr + 1)->ipk', isCorrect: true },
      { id: 'c', label: 'Format %.1f seharusnya %d', isCorrect: false },
      { id: 'd', label: 'Inisialisasi array of struct tidak boleh pakai kurung kurawal', isCorrect: false },
    ],
    explanation:
      'Nama array kelas otomatis menunjuk ke elemen ke-0 (Mhs *). Saat diindeks dengan ptr[1], hasilnya sudah menjadi nilai struct Mhs (bukan pointer lagi), sehingga wajib memakai titik: ptr[1].ipk.',
  },
  {
    level: 6,
    difficulty: 'Menengah-Sulit',
    topic: 'File Handling',
    type: 'mcq',
    title: 'Level 6: Melacak Isi File Setelah Rangkaian Mode "w", "a", "r"',
    question:
      'Anggap awalnya belum ada file data.txt di komputer. Setelah seluruh blok kode C berikut selesai dijalankan, apa isi persis file data.txt?',
    code: 'FILE *fp = fopen("data.txt", "w");\nfprintf(fp, "A\\n");\nfclose(fp);\n\nfp = fopen("data.txt", "a");\nfprintf(fp, "B\\n");\nfclose(fp);\n\nfp = fopen("data.txt", "r");\nfprintf(fp, "C\\n");\nfclose(fp);',
    options: [
      { id: 'a', label: 'Baris A, B, dan C', isCorrect: false },
      { id: 'b', label: 'Hanya C saja', isCorrect: false },
      { id: 'c', label: 'Baris A dan B (C gagal ditulis karena mode "r" hanya untuk membaca)', isCorrect: true },
      { id: 'd', label: 'File kosong karena ditutup 3 kali', isCorrect: false },
    ],
    explanation:
      'Mode "w" menulis "A", lalu mode "a" menambah "B". Pembukaan ketiga memakai mode "r" (read-only), sehingga pemanggilan fprintf(fp, "C\\n") gagal menulis ke file!',
  },
  {
    level: 7,
    difficulty: 'Sulit',
    topic: 'Array 2D (Algoritma)',
    type: 'fill',
    title: 'Level 7: Algoritma Transpose Matriks 3x3',
    instruction:
      'Transpose matriks menukar baris menjadi kolom (baris i, kolom j menjadi baris j, kolom i). Lengkapi loop transpose berikut!',
    segments: [
      { type: 'code', text: 'int asal[3][3] = {{1,2,3}, {4,5,6}, {7,8,9}};\nint trans[3][3];\nfor (int i = 0; i < 3; i++) {\n  for (int j = 0; j < 3; j++) {\n    ' },
      {
        type: 'blank',
        id: 'b1',
        answers: ['trans[j][i]'],
        placeholder: 'target transpose',
        widthCh: 13,
        hint: 'Tukar posisi indeks i dan j pada matriks tujuan.',
        explanation: 'Elemen asal[i][j] diletakkan ke trans[j][i] agar baris menjadi kolom.',
      },
      { type: 'code', text: ' = ' },
      {
        type: 'blank',
        id: 'b2',
        answers: ['asal[i][j]'],
        placeholder: 'elemen asal',
        widthCh: 12,
        hint: 'Ambil nilai dari matriks asal pada posisi [i][j].',
        explanation: 'trans[j][i] = asal[i][j] menukar setiap elemen terhadap diagonal utama.',
      },
      { type: 'code', text: ';\n  }\n}' },
    ],
  },
  {
    level: 8,
    difficulty: 'Sulit',
    topic: 'Pointer + Struct + Function',
    type: 'fill',
    title: 'Level 8: Mencari Mahasiswa IPK Tertinggi via Pointer',
    instruction:
      'Lengkapi fungsi yang menerima array struct Mahasiswa dan mengembalikan alamat (pointer) mahasiswa dengan IPK tertinggi!',
    segments: [
      { type: 'code', text: 'Mahasiswa* cariTerbaik(Mahasiswa *data, int n) {\n  Mahasiswa *best = ' },
      {
        type: 'blank',
        id: 'b1',
        answers: ['&data[0]', 'data'],
        placeholder: 'alamat awal',
        widthCh: 10,
        hint: 'Mulai dengan menganggap elemen indeks ke-0 sebagai yang terbaik (&data[0] atau data).',
        explanation: 'Pointer best awalnya menunjuk ke mahasiswa pertama (&data[0]).',
      },
      { type: 'code', text: ';\n  for (int i = 1; i < n; i++) {\n    if (data[i].ipk > ' },
      {
        type: 'blank',
        id: 'b2',
        answers: ['best->ipk'],
        placeholder: 'ipk terbaik',
        widthCh: 11,
        hint: 'best adalah pointer ke struct, akses field ipk memakai ->.',
        explanation: 'Karena best bertipe Mahasiswa*, akses IPK-nya wajib memakai best->ipk.',
      },
      { type: 'code', text: ') {\n      best = ' },
      {
        type: 'blank',
        id: 'b3',
        answers: ['&data[i]', 'data + i', 'data+i'],
        placeholder: 'alamat ke-i',
        widthCh: 10,
        hint: 'Simpan alamat elemen ke-i ke pointer best.',
        explanation: '&data[i] memperbarui pointer best agar menunjuk mahasiswa ke-i.',
      },
      { type: 'code', text: ';\n    }\n  }\n  return best;\n}' },
    ],
  },
  {
    level: 9,
    difficulty: 'Sangat Sulit',
    topic: 'File Handling + Git Workflow',
    type: 'mcq',
    title: 'Level 9: Kasus Nyata Bug EOF & Alur Branch Git',
    question:
      'Saat mengerjakan proyek UAS di branch "fitur-baca", kamu menemukan bug: baris terakhir file ikut terbaca 2x karena memakai while(!feof(fp)). Setelah kamu perbaiki menjadi while(fscanf(fp, "%s %d", nama, &nilai) == 2), urutan perintah Git yang PALING AMAN untuk menyimpannya di branch fitur lalu mengirim ke GitHub adalah...',
    code: '// Perbaikan bug pembacaan file:\nwhile (fscanf(fp, "%s %d", nama, &nilai) == 2) {\n  printf("%s: %d\\n", nama, nilai);\n}',
    options: [
      { id: 'a', label: 'git commit -m "fix" -> git push origin main', isCorrect: false },
      { id: 'b', label: 'git add . -> git commit -m "fix loop EOF" -> git push origin fitur-baca', isCorrect: true },
      { id: 'c', label: 'git init -> git push origin main -> git add .', isCorrect: false },
      { id: 'd', label: 'git branch fitur-baca -> git status -> git commit', isCorrect: false },
    ],
    explanation:
      'Perubahan wajib dimasukkan ke Staging (git add .), lalu dicatat di Local Repo (git commit -m "..."), kemudian di-push ke branch yang sama di GitHub (git push origin fitur-baca) agar tidak mencemari branch main sebelum diuji.',
  },
  {
    level: 10,
    difficulty: 'BOSS UAS (Level 10)',
    topic: 'Komprehensif: Struct + Pointer + String + File',
    type: 'fill',
    title: 'Level 10 (FINAL BOSS): Ekspor Mahasiswa Berprestasi ke File',
    instruction:
      'Ini soal simulasi UAS level tertinggi! Lengkapi fungsi yang menyaring mahasiswa dengan status "LULUS" menggunakan strcmp, mengubah pointer jumlahTersimpan, dan mengekspornya ke file teks!',
    segments: [
      { type: 'code', text: 'void eksporLulus(Mahasiswa *mhs, int n, int *jumlahTersimpan) {\n  FILE *fp = fopen("lulus.txt", "' },
      {
        type: 'blank',
        id: 'b1',
        answers: ['w'],
        placeholder: 'mode',
        widthCh: 4,
        hint: 'Kita ingin membuat laporan baru yang bersih setiap kali fungsi dipanggil.',
        explanation: 'Mode "w" membuat file lulus.txt baru atau menimpa laporan lama.',
      },
      { type: 'code', text: '");\n  if (' },
      {
        type: 'blank',
        id: 'b2',
        answers: ['fp == NULL', 'fp==NULL'],
        placeholder: 'cek gagal',
        widthCh: 11,
        hint: 'Pastikan file berhasil dibuka sebelum dipakai.',
        explanation: 'Selalu tangani kondisi fp == NULL agar program tidak crash.',
      },
      { type: 'code', text: ') return;\n  *jumlahTersimpan = 0;\n  for (int i = 0; i < n; i++) {\n    if (' },
      {
        type: 'blank',
        id: 'b3',
        answers: ['strcmp(mhs[i].status, "LULUS") == 0', 'strcmp(mhs[i].status,"LULUS")==0', 'strcmp((mhs + i)->status, "LULUS") == 0'],
        placeholder: 'bandingkan status == LULUS',
        widthCh: 35,
        hint: 'Gunakan strcmp(mhs[i].status, "LULUS") == 0.',
        explanation: 'String di C wajib dibandingkan dengan strcmp() == 0, bukan ==.',
      },
      { type: 'code', text: ') {\n      ' },
      {
        type: 'blank',
        id: 'b4',
        answers: ['fprintf'],
        placeholder: 'tulis file',
        widthCh: 9,
        hint: 'Fungsi untuk menulis string terformat ke FILE *fp.',
        explanation: 'fprintf(fp, ...) menuliskan data mahasiswa ke file lulus.txt.',
      },
      { type: 'code', text: '(fp, "%s %.2f\\n", mhs[i].nama, mhs[i].akhir);\n      (*jumlahTersimpan)++;\n    }\n  }\n  ' },
      {
        type: 'blank',
        id: 'b5',
        answers: ['fclose(fp)'],
        placeholder: 'tutup file',
        widthCh: 12,
        hint: 'Tutup stream file agar data tersimpan ke disk.',
        explanation: 'fclose(fp) menyinkronkan buffer ke disk dan menutup pointer file.',
      },
      { type: 'code', text: ';\n}' },
    ],
  },
];
