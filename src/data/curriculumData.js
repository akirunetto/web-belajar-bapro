export const CURRICULUM_MODULES = [
  {
    id: 'array-2d',
    number: 1,
    title: 'Array Part 2 (Array 2D / Multidimensi)',
    shortTitle: 'Array 2D',
    subtitle:
      'Menyimpan data berbentuk tabel (matriks) dengan baris (row) dan kolom (column) menggunakan nested loop.',
    iconName: 'Grid3x3',
    estimatedTime: '15 menit',
    conceptSummary: {
      overview:
        'Array 2D adalah array di dalam array yang direpresentasikan seperti tabel (matriks) dengan baris (row) dan kolom (column). Indeks selalu dimulai dari 0 dengan urutan akses wajib nama_array[indeks_baris][indeks_kolom], dan diproses menggunakan nested loop (outer loop i untuk baris, inner loop j untuk kolom).',
      pythonNote:
        'Catatan Python: Menggunakan list bersarang matriks = [[10, 20, 30], [40, 50, 60]] dan diakses via matriks[i][j].',
      keyPoints: [
        {
          title: 'Deklarasi & Inisialisasi Matriks 2x3',
          code: 'int matriks[2][3] = {\n    {10, 20, 30},\n    {40, 50, 60}\n};',
          explanation:
            'Angka pertama [2] adalah jumlah baris (indeks 0..1) dan angka kedua [3] adalah jumlah kolom (indeks 0..2).',
        },
        {
          title: 'Traversal Menggunakan Nested Loop',
          code: 'for (int i = 0; i < 2; i++) {       // Loop baris\n    for (int j = 0; j < 3; j++) {   // Loop kolom\n        printf("%d ", matriks[i][j]);\n    }\n    printf("\\n");\n}',
          explanation:
            'Outer loop (i) memilih baris, inner loop (j) mencetak seluruh kolom di baris tersebut, lalu printf("\\n") pindah baris setelah inner loop selesai.',
        },
      ],
      functionBreakdown: [
        {
          signature: 'for (int i = 0; i < 2; i++) — Outer Loop (Baris)',
          purpose:
            'Menggerakkan indeks baris dari 0 hingga 1 (kurang dari jumlah baris). Setiap satu putaran outer loop akan menjalankan inner loop sampai tuntas.',
          parameters: 'Inisialisasi i = 0, kondisi i < jumlah_baris, dan kenaikan i++.',
          returnValue: 'Menghentikan traversal baris ketika i == 2.',
          example: 'for (int i = 0; i < 2; i++) { /* proses baris ke-i */ }',
        },
        {
          signature: 'for (int j = 0; j < 3; j++) — Inner Loop (Kolom)',
          purpose:
            'Menyusuri setiap kolom pada baris ke-i secara berurutan dari indeks 0 hingga 2.',
          parameters: 'Inisialisasi j = 0, kondisi j < jumlah_kolom, dan kenaikan j++.',
          returnValue: 'Selesai untuk baris i, lalu lanjut ke printf("\\n") di outer loop.',
          example: 'printf("%d ", matriks[i][j]);',
        },
        {
          signature: 'printf("%d ", matriks[i][j]) & printf("\\n")',
          purpose:
            'printf("%d ", ...) mencetak nilai integer pada baris i dan kolom j ke layar; printf("\\n") di luar inner loop membuat baris baru agar hasil rapi berbentuk tabel.',
          parameters: 'Format "%d " dan nilai matriks[i][j].',
          returnValue: 'int (jumlah karakter yang dicetak).',
          example: 'Baris 0 mencetak "10 20 30 ", lalu "\\n" turun ke baris berikutnya.',
        },
      ],
      commonMistakes: [
        {
          title: '1. Tertukar Urutan Indeks',
          wrongCode: 'printf("%d", matriks[j][i]); // SALAH! Kolom ditaruh di depan',
          rightCode: 'printf("%d", matriks[i][j]); // BENAR! [baris][kolom]',
          explanation:
            'Urutan akses di C wajib nama_array[indeks_baris][indeks_kolom], bukan [kolom][baris].',
        },
        {
          title: '2. Out-of-Bounds Loop (<= bukan <)',
          wrongCode: 'for (int i = 0; i <= 2; i++) // SALAH! Mengakses matriks[2] yang di luar batas',
          rightCode: 'for (int i = 0; i < 2; i++)  // BENAR! Hanya indeks 0 dan 1',
          explanation:
            'Menulis i <= baris atau j <= kolom membaca memori di luar array (out-of-bounds).',
        },
        {
          title: '3. Salah Meletakkan printf("\\n")',
          wrongCode: 'for (int j = 0; j < 3; j++) {\n  printf("%d\\n", matriks[i][j]); // Tercetak ke bawah semua!\n}',
          rightCode: 'for (int j = 0; j < 3; j++) {\n  printf("%d ", matriks[i][j]);\n}\nprintf("\\n"); // Di luar inner loop',
          explanation:
            'Meletakkan printf("\\n") di dalam inner loop membuat setiap angka turun ke baris baru, tidak membentuk grid tabel.',
        },
      ],
    },
    tracingCases: [
      {
        id: 'trace-array2d-1',
        title: 'Traversal Matriks 2x3 & Posisi printf("\\n")',
        description:
          'Ikuti bagaimana outer loop (i) dan inner loop (j) mencetak matriks[2][3] menjadi tabel 2 baris x 3 kolom.',
        language: 'c',
        question: 'Tebak apa yang tercetak di Console Output baris per baris!',
        expectedOutput: '10 20 30 | 40 50 60',
        logicSummary:
          'Saat i = 0, inner loop mencetak 10 20 30 lalu printf("\\n") turun baris. Saat i = 1, inner loop mencetak 40 50 60 lalu turun baris.',
        lines: [
          'int matriks[2][3] = {{10, 20, 30}, {40, 50, 60}};',
          'for (int i = 0; i < 2; i++) {',
          '  for (int j = 0; j < 3; j++) {',
          '    printf("%d ", matriks[i][j]);',
          '  }',
          '  printf("\\n");',
          '}',
        ],
        steps: [
          {
            line: 1,
            variables: [
              { name: 'matriks[0]', value: '{10, 20, 30}', type: 'int[3]', changed: true },
              { name: 'matriks[1]', value: '{40, 50, 60}', type: 'int[3]', changed: true },
            ],
            output: [],
            note: 'Matriks 2 baris x 3 kolom disiapkan di memori.',
          },
          {
            line: 2,
            variables: [{ name: 'i', value: '0', type: 'int', changed: true }],
            output: [],
            note: 'Outer loop dimulai: i = 0 (0 < 2 benar).',
          },
          {
            line: 3,
            variables: [
              { name: 'i', value: '0', type: 'int' },
              { name: 'j', value: '0', type: 'int', changed: true },
            ],
            output: [],
            note: 'Inner loop: j = 0 (0 < 3 benar).',
          },
          {
            line: 4,
            variables: [
              { name: 'i', value: '0', type: 'int' },
              { name: 'j', value: '0', type: 'int' },
            ],
            output: ['10 '],
            note: 'Mencetak matriks[0][0] yaitu 10.',
          },
          {
            line: 4,
            variables: [
              { name: 'i', value: '0', type: 'int' },
              { name: 'j', value: '1', type: 'int', changed: true },
            ],
            output: ['10 20 '],
            note: 'j = 1 -> mencetak matriks[0][1] yaitu 20 pada baris yang sama.',
          },
          {
            line: 4,
            variables: [
              { name: 'i', value: '0', type: 'int' },
              { name: 'j', value: '2', type: 'int', changed: true },
            ],
            output: ['10 20 30 '],
            note: 'j = 2 -> mencetak matriks[0][2] yaitu 30. Berikutnya j = 3 (3 < 3 salah), inner loop selesai.',
          },
          {
            line: 6,
            variables: [{ name: 'i', value: '0', type: 'int' }],
            output: ['10 20 30 ', '(baris baru)'],
            note: 'printf("\\n") di luar inner loop memindahkan kursor ke baris ke-2.',
          },
          {
            line: 2,
            variables: [{ name: 'i', value: '1', type: 'int', changed: true }],
            output: ['10 20 30 '],
            note: 'Outer loop naik: i = 1 (1 < 2 benar).',
          },
          {
            line: 4,
            variables: [
              { name: 'i', value: '1', type: 'int' },
              { name: 'j', value: '0..2', type: 'int', changed: true },
            ],
            output: ['10 20 30 ', '40 50 60 '],
            note: 'Inner loop mencetak matriks[1][0], [1][1], [1][2] -> 40 50 60.',
          },
          {
            line: 6,
            variables: [{ name: 'i', value: '1', type: 'int' }],
            output: ['10 20 30 ', '40 50 60 '],
            note: 'printf("\\n") menutup baris ke-2, lalu i = 2 membuat outer loop berhenti.',
          },
        ],
      },
      {
        id: 'trace-array2d-2',
        title: 'Menjumlahkan Elemen Baris Tertentu pada Matriks',
        description:
          'Uji ketelitian indeks [baris][kolom] saat menjumlahkan seluruh kolom pada baris indeks 1.',
        language: 'c',
        question: 'Tebak berapa nilai akhir variabel total yang dicetak!',
        expectedOutput: 'Total baris 1: 150',
        logicSummary:
          'Loop j berjalan dari 0..2 mengakses matriks[1][0] (40), matriks[1][1] (50), dan matriks[1][2] (60), sehingga total = 40 + 50 + 60 = 150.',
        lines: [
          'int matriks[2][3] = {{10, 20, 30}, {40, 50, 60}};',
          'int total = 0;',
          'for (int j = 0; j < 3; j++) {',
          '  total += matriks[1][j];',
          '}',
          'printf("Total baris 1: %d", total);',
        ],
        steps: [
          {
            line: 1,
            variables: [
              { name: 'matriks[0]', value: '{10, 20, 30}', type: 'int[3]', changed: true },
              { name: 'matriks[1]', value: '{40, 50, 60}', type: 'int[3]', changed: true },
            ],
            output: [],
            note: 'Matriks 2x3 diinisialisasi.',
          },
          {
            line: 2,
            variables: [{ name: 'total', value: '0', type: 'int', changed: true }],
            output: [],
            note: 'total diinisialisasi ke 0 agar tidak berisi nilai sampah.',
          },
          {
            line: 3,
            variables: [
              { name: 'j', value: '0', type: 'int', changed: true },
              { name: 'total', value: '0', type: 'int' },
            ],
            output: [],
            note: 'Loop kolom dimulai: j = 0 (0 < 3 benar).',
          },
          {
            line: 4,
            variables: [
              { name: 'j', value: '0', type: 'int' },
              { name: 'total', value: '40', type: 'int', changed: true },
            ],
            output: [],
            note: 'total += matriks[1][0] (40) -> total menjadi 40.',
          },
          {
            line: 4,
            variables: [
              { name: 'j', value: '1', type: 'int', changed: true },
              { name: 'total', value: '90', type: 'int', changed: true },
            ],
            output: [],
            note: 'j = 1 -> total += matriks[1][1] (50) -> total menjadi 90.',
          },
          {
            line: 4,
            variables: [
              { name: 'j', value: '2', type: 'int', changed: true },
              { name: 'total', value: '150', type: 'int', changed: true },
            ],
            output: [],
            note: 'j = 2 -> total += matriks[1][2] (60) -> total menjadi 150. Berikutnya j = 3 loop berhenti.',
          },
          {
            line: 6,
            variables: [{ name: 'total', value: '150', type: 'int' }],
            output: ['Total baris 1: 150'],
            note: 'Mencetak hasil akhir total baris 1.',
          },
        ],
      },
      {
        id: 'trace-array2d-realworld',
        isRealWorld: true,
        title: 'Use Case Nyata: Cek Kursi Kosong Bioskop (Denah 2x3)',
        description:
          'Program asli memeriksa denah kursi (1 = terisi, 0 = kosong), menampilkan koordinat kursi yang masih kosong, lalu menghitung total kursi tersedia.',
        language: 'c',
        question: 'Tebak posisi kursi kosong mana saja yang tercetak dan berapa total kursi kosongnya!',
        expectedOutput: 'Kosong: [0][1] [1][2] | Total: 2',
        logicSummary:
          'Nested loop memeriksa setiap kursi[i][j] == 0. Kursi bernilai 0 hanya ditemukan pada baris 0 kolom 1 dan baris 1 kolom 2, sehingga total kursi kosong = 2.',
        lines: [
          '#include <stdio.h>',
          'int main() {',
          '  int kursi[2][3] = {{1, 0, 1}, {1, 1, 0}};',
          '  int kosong = 0;',
          '  for (int i = 0; i < 2; i++) {',
          '    for (int j = 0; j < 3; j++) {',
          '      if (kursi[i][j] == 0) {',
          '        printf("[%d][%d] ", i, j);',
          '        kosong++;',
          '      }',
          '    }',
          '  }',
          '  printf("| Total: %d", kosong);',
          '  return 0;',
          '}',
        ],
        steps: [
          {
            line: 3,
            variables: [
              { name: 'kursi[0]', value: '{1, 0, 1}', type: 'int[3]', changed: true },
              { name: 'kursi[1]', value: '{1, 1, 0}', type: 'int[3]', changed: true },
            ],
            output: [],
            note: 'Denah kursi 2 baris x 3 kolom disiapkan: 1 = terisi, 0 = kosong.',
          },
          {
            line: 4,
            variables: [{ name: 'kosong', value: '0', type: 'int', changed: true }],
            output: [],
            note: 'Penghitung kursi kosong diinisialisasi ke 0.',
          },
          {
            line: 7,
            variables: [
              { name: 'i', value: '0', type: 'int', changed: true },
              { name: 'j', value: '0', type: 'int', changed: true },
              { name: 'kosong', value: '0', type: 'int' },
            ],
            output: [],
            note: 'Cek kursi[0][0] == 0 -> bernilai 1 (terisi), kondisi salah.',
          },
          {
            line: 7,
            variables: [
              { name: 'i', value: '0', type: 'int' },
              { name: 'j', value: '1', type: 'int', changed: true },
              { name: 'kosong', value: '0', type: 'int' },
            ],
            output: [],
            note: 'j naik menjadi 1. Cek kursi[0][1] == 0 -> BENAR! Kursi kosong ditemukan.',
          },
          {
            line: 8,
            variables: [
              { name: 'i', value: '0', type: 'int' },
              { name: 'j', value: '1', type: 'int' },
              { name: 'kosong', value: '0', type: 'int' },
            ],
            output: ['Kosong: [0][1] '],
            note: 'Mencetak posisi kursi kosong [0][1].',
          },
          {
            line: 9,
            variables: [
              { name: 'i', value: '0', type: 'int' },
              { name: 'j', value: '1', type: 'int' },
              { name: 'kosong', value: '1', type: 'int', changed: true },
            ],
            output: ['Kosong: [0][1] '],
            note: 'kosong bertambah menjadi 1. Lanjut j=2: kursi[0][2] = 1 (terisi).',
          },
          {
            line: 5,
            variables: [
              { name: 'i', value: '1', type: 'int', changed: true },
              { name: 'kosong', value: '1', type: 'int' },
            ],
            output: ['Kosong: [0][1] '],
            note: 'Pindah ke baris i = 1. j=0 (1) dan j=1 (1) keduanya terisi.',
          },
          {
            line: 7,
            variables: [
              { name: 'i', value: '1', type: 'int' },
              { name: 'j', value: '2', type: 'int', changed: true },
              { name: 'kosong', value: '1', type: 'int' },
            ],
            output: ['Kosong: [0][1] '],
            note: 'Saat j = 2, kursi[1][2] == 0 bernilai BENAR!',
          },
          {
            line: 8,
            variables: [
              { name: 'i', value: '1', type: 'int' },
              { name: 'j', value: '2', type: 'int' },
              { name: 'kosong', value: '1', type: 'int' },
            ],
            output: ['Kosong: [0][1] [1][2] '],
            note: 'Mencetak posisi kursi kosong [1][2].',
          },
          {
            line: 9,
            variables: [
              { name: 'i', value: '1', type: 'int' },
              { name: 'j', value: '2', type: 'int' },
              { name: 'kosong', value: '2', type: 'int', changed: true },
            ],
            output: ['Kosong: [0][1] [1][2] '],
            note: 'kosong bertambah menjadi 2. Nested loop selesai.',
          },
          {
            line: 13,
            variables: [{ name: 'kosong', value: '2', type: 'int' }],
            output: ['Kosong: [0][1] [1][2] | Total: 2'],
            note: 'Mencetak ringkasan jumlah total kursi yang masih tersedia.',
          },
        ],
      },
    ],
    drills: [
      {
        id: 'drill-array2d-1',
        type: 'fill',
        levelLabel: 'Dasar',
        title: 'Mencetak Isi matriks[2][3] Membentuk Tabel',
        instruction:
          'Lengkapi batas kondisi loop dan pemanggilan printf("\\n") di posisi yang benar.',
        segments: [
          { type: 'code', text: 'int matriks[2][3] = {{10, 20, 30}, {40, 50, 60}};\nfor (int i = 0; ' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['i < 2', 'i<2'],
            placeholder: 'batas baris',
            widthCh: 8,
            hint: 'Matriks punya 2 baris (indeks 0 dan 1), gunakan < bukan <=.',
            explanation: 'Kondisi i < 2 mencegah out-of-bounds karena indeks baris yang sah adalah 0 dan 1.',
          },
          { type: 'code', text: '; i++) {\n  for (int j = 0; ' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['j < 3', 'j<3'],
            placeholder: 'batas kolom',
            widthCh: 8,
            hint: 'Matriks punya 3 kolom (indeks 0, 1, 2).',
            explanation: 'Kondisi j < 3 membuat loop kolom berjalan untuk j = 0, 1, dan 2.',
          },
          { type: 'code', text: '; j++) {\n    printf("%d ", ' },
          {
            type: 'blank',
            id: 'b3',
            answers: ['matriks[i][j]'],
            placeholder: 'akses elemen',
            widthCh: 15,
            hint: 'Urutan wajib: nama_array[baris][kolom].',
            explanation: 'matriks[i][j] mengakses baris ke-i dan kolom ke-j.',
          },
          { type: 'code', text: ');\n  }\n  printf("\\n");\n}' },
        ],
      },
      {
        id: 'drill-array2d-2',
        type: 'fill',
        levelLabel: 'Menengah',
        title: 'Mengisi Input Matriks 3x3 dengan scanf',
        instruction:
          'Lengkapi format specifier dan alamat elemen untuk mengisi nilai 3 mata kuliah bagi 3 mahasiswa.',
        segments: [
          { type: 'code', text: 'int nilai[3][3];\nfor (int i = 0; i < 3; i++) {\n  for (int j = 0; j < 3; j++) {\n    scanf("' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['%d'],
            placeholder: 'format',
            widthCh: 5,
            hint: 'Tipe array adalah int.',
            explanation: '%d digunakan untuk membaca bilangan bulat.',
          },
          { type: 'code', text: '", ' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['&nilai[i][j]'],
            placeholder: 'alamat elemen',
            widthCh: 14,
            hint: 'Tambahkan tanda & di depan nilai[i][j].',
            explanation: 'scanf membutuhkan alamat memori tempat angka disimpan (&nilai[i][j]).',
          },
          { type: 'code', text: ');\n  }\n}' },
        ],
      },
      {
        id: 'drill-array2d-3',
        type: 'mcq',
        levelLabel: 'Jebakan Umum',
        title: 'Salah Menaruh printf("\\n") di Inner Loop',
        instruction: 'Apa yang terjadi pada tampilan output kode di bawah ini?',
        code: 'int m[2][2] = {{1, 2}, {3, 4}};\nfor (int i = 0; i < 2; i++) {\n  for (int j = 0; j < 2; j++) {\n    printf("%d\\n", m[i][j]);\n  }\n}',
        options: [
          { text: 'Semua angka (1, 2, 3, 4) tercetak ke bawah satu per satu, tidak membentuk tabel 2x2', isCorrect: true },
          { text: 'Angka tercetak menjadi tabel 2 baris x 2 kolom dengan rapi', isCorrect: false },
          { text: 'Terjadi error kompilasi karena printf tidak boleh di dalam loop', isCorrect: false },
          { text: 'Hanya mencetak angka 1 dan 3 saja', isCorrect: false },
        ],
        explanation:
          'Karena \\n diletakkan di dalam inner loop, setiap satu elemen langsung ganti baris. Taruh printf("\\n"); di luar inner loop.',
      },
      {
        id: 'drill-array2d-4',
        type: 'mcq',
        levelLabel: 'Jebakan Umum',
        title: 'Mengakses Indeks Out-of-Bounds',
        instruction: 'Manakah baris kode yang menyebabkan akses di luar batas array int m[2][3];?',
        code: 'int m[2][3] = {{10, 20, 30}, {40, 50, 60}};',
        options: [
          { text: 'for (int i = 0; i <= 2; i++) printf("%d", m[i][0]);', isCorrect: true },
          { text: 'printf("%d", m[1][2]);', isCorrect: false },
          { text: 'for (int j = 0; j < 3; j++) printf("%d", m[0][j]);', isCorrect: false },
          { text: 'm[0][0] = 99;', isCorrect: false },
        ],
        explanation:
          'Pada m[2][3], indeks baris hanya 0 dan 1. Memakai i <= 2 akan mengakses m[2][0] yang berada di luar batas array.',
      },
      {
        id: 'drill-array2d-5',
        type: 'fill',
        levelLabel: 'Menengah',
        title: 'Menghitung Rata-Rata Satu Mahasiswa (1 Baris)',
        instruction: 'Lengkapi kode untuk menjumlahkan 3 nilai mata kuliah milik mahasiswa indeks ke-0.',
        segments: [
          { type: 'code', text: 'int nilai[2][3] = {{80, 90, 70}, {60, 75, 85}};\nint sum = 0;\nfor (int j = 0; j < 3; j++) {\n  sum += ' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['nilai[0][j]'],
            placeholder: 'elemen baris 0',
            widthCh: 13,
            hint: 'Baris tetap 0 (mahasiswa pertama), kolom mengikuti j.',
            explanation: 'nilai[0][j] mengakses 80, 90, 70 sehingga sum = 240.',
          },
          { type: 'code', text: ';\n}\nfloat rata = (float)sum / 3;' },
        ],
      },
      {
        id: 'drill-array2d-6',
        type: 'mcq',
        levelLabel: 'Tebak Output',
        title: 'Tertukar Baris & Kolom',
        instruction: 'Berapa hasil dari ekspresi m[0][2] + m[1][1] pada matriks berikut?',
        code: 'int m[2][3] = {\n  {10, 20, 30},\n  {40, 50, 60}\n};',
        options: [
          { text: '80 (karena 30 + 50)', isCorrect: true },
          { text: '70 (karena 20 + 50)', isCorrect: false },
          { text: '90 (karena 30 + 60)', isCorrect: false },
          { text: '60 (karena 10 + 50)', isCorrect: false },
        ],
        explanation: 'm[0][2] adalah baris 0 kolom 2 (30), dan m[1][1] adalah baris 1 kolom 1 (50). 30 + 50 = 80.',
      },
    ],
    challenge: {
      title: 'Proyek Mini Tahap 1: Matriks Nilai 3 Mata Kuliah',
      scenario:
        'Sesuai Studi Kasus Terpadu "Sistem Rekap Nilai Mahasiswa", langkah awal adalah menyiapkan Array 2D untuk menampung nilai 3 mata kuliah bagi beberapa mahasiswa (misal int nilai[3][3]).',
      checklist: [
        'Deklarasikan array int nilai[3][3]; di dalam main().',
        'Gunakan nested loop (i untuk mahasiswa 0..2, j untuk 3 mata kuliah 0..2) untuk membaca input nilai dengan scanf("%d", &nilai[i][j]).',
        'Cetak tabel nilai dengan printf("\\n") di luar inner loop agar terbentuk tabel 3x3 yang rapi.',
      ],
      solutionCode: `#include <stdio.h>

int main() {
    int nilai[3][3];
    for (int i = 0; i < 3; i++) {
        printf("Input 3 nilai matkul Mhs %d: ", i + 1);
        for (int j = 0; j < 3; j++) {
            scanf("%d", &nilai[i][j]);
        }
    }

    printf("\\n=== Matriks Nilai ===\\n");
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            printf("%d\\t", nilai[i][j]);
        }
        printf("\\n");
    }
    return 0;
}`,
      solutionNotes:
        'Pastikan kondisi batas memakai < 3 (bukan <= 3) dan printf("\\n") berada di luar inner loop.',
    },
  },
  {
    id: 'string',
    number: 2,
    title: 'String & Manipulasi Teks',
    shortTitle: 'String C',
    subtitle:
      'Memahami array of char, null terminator \'\\0\', serta fungsi standar <string.h>.',
    iconName: 'Type',
    estimatedTime: '15 menit',
    conceptSummary: {
      overview:
        'Di Bahasa C tidak ada tipe data string primitif; string adalah array of char yang diakhiri karakter null terminator (\'\\0\'). Karena itu ukuran array char harus minimal jumlah karakter + 1, dan seluruh operasinya memakai library #include <string.h>.',
      pythonNote:
        'Catatan Python: String bersifat immutable, mendukung slicing s[0:4], len(s), .lower(), .upper(), dan perbandingan langsung pakai ==.',
      keyPoints: [
        {
          title: 'Deklarasi String & Ruang Null Terminator (\\0)',
          code: 'char nama[20] = "Budi"; // Indeks 0..3 huruf, [4] = \'\\0\'\nchar salinan[20];',
          explanation:
            'Ukuran array char wajib minimal panjang kata + 1 untuk menampung \'\\0\' sebagai penanda akhir teks.',
        },
        {
          title: '4 Fungsi Wajib <string.h>',
          code: '#include <string.h>\nint panjang = strlen(nama);          // -> 4\nstrcpy(salinan, nama);               // -> "Budi"\nstrcat(salinan, " Santoso");         // -> "Budi Santoso"\nint hasil = strcmp("apel", "jeruk"); // 0 jika sama persis',
          explanation:
            'Gunakan strlen() untuk panjang, strcpy() untuk menyalin, strcat() untuk menggabung, dan strcmp() untuk membandingkan isi teks.',
        },
      ],
      functionBreakdown: [
        {
          signature: 'strlen(nama)',
          purpose:
            'Menghitung jumlah karakter di dalam string mulai dari indeks 0 hingga tepat sebelum karakter null terminator \'\\0\'.',
          parameters: 'nama: array karakter yang diakhiri \'\\0\'.',
          returnValue: 'Bilangan bulat panjang karakter (tanpa menghitung \'\\0\').',
          example: 'strlen("Budi") -> menghasilkan 4.',
        },
        {
          signature: 'strcpy(salinan, nama)',
          purpose:
            'Menyalin isi string sumber (nama) ke array tujuan (salinan). Wajib digunakan karena di C tidak boleh menulis salinan = "Andi"; setelah deklarasi.',
          parameters: 'Argumen 1: array tujuan. Argumen 2: string sumber.',
          returnValue: 'Pointer ke string tujuan (salinan).',
          example: 'strcpy(salinan, "Andi"); // Mengisi salinan dengan "Andi"',
        },
        {
          signature: 'strcat(salinan, " Santoso")',
          purpose:
            'Menyambungkan string tambahan tepat ke bagian belakang string tujuan (memastikan kapasitas array tujuan cukup besar).',
          parameters: 'Argumen 1: string awal. Argumen 2: teks tambahan.',
          returnValue: 'Pointer ke string hasil penggabungan.',
          example: 'strcat(salinan, " Santoso"); // "Budi" menjadi "Budi Santoso"',
        },
        {
          signature: 'strcmp(str1, str2)',
          purpose:
            'Membandingkan isi dua string secara leksikografis (kode ASCII). Menggantikan operator == yang hanya membandingkan alamat memori.',
          parameters: 'str1 dan str2: dua string yang akan dibandingkan.',
          returnValue: '0 jika sama persis; < 0 jika str1 lebih kecil; > 0 jika str1 lebih besar.',
          example: 'if (strcmp(str1, str2) == 0) { printf("Sama"); }',
        },
      ],
      commonMistakes: [
        {
          title: '1. Membandingkan String di C dengan ==',
          wrongCode: 'if (str1 == str2) // SALAH! Membandingkan alamat memori, bukan isi teks',
          rightCode: 'if (strcmp(str1, str2) == 0) // BENAR! Mengecek isi karakter',
          explanation:
            'Operator == hanya mengecek apakah alamat memori dua array sama. Gunakan strcmp(str1, str2) == 0.',
        },
        {
          title: '2. Assign Ulang String dengan =',
          wrongCode: 'char salinan[20];\nsalinan = "Andi"; // ERROR saat compile!',
          rightCode: 'char salinan[20];\nstrcpy(salinan, "Andi"); // BENAR!',
          explanation:
            'Setelah deklarasi, mengisi atau mengganti isi array string wajib memakai strcpy().',
        },
        {
          title: '3. Buffer Overflow / Lupa Ruang \\0',
          wrongCode: 'char kata[5] = "Rakas"; // BAHAYA! 5 huruf butuh minimal [6]',
          rightCode: 'char kata[6] = "Rakas"; // BENAR! 5 huruf + 1 ruang \\0',
          explanation:
            'Menyimpan kata 5 huruf ke char kata[5] tidak menyisakan tempat untuk \'\\0\'. Ukuran wajib minimal jumlah karakter + 1.',
        },
      ],
    },
    tracingCases: [
      {
        id: 'trace-string-1',
        title: 'Menyalin, Menggabung, dan Mengukur Panjang String',
        description:
          'Ikuti alur contoh resmi di materi: strcpy, strcat, dan strlen bekerja pada array nama dan salinan.',
        language: 'c',
        question: 'Tebak nilai panjang dan teks akhir yang dicetak untuk salinan!',
        expectedOutput: '4 | Budi Santoso',
        logicSummary:
          'strlen("Budi") bernilai 4. strcpy menyalin "Budi" ke salinan, lalu strcat menambahkan " Santoso" sehingga menjadi "Budi Santoso".',
        lines: [
          'char nama[20] = "Budi";',
          'char salinan[20];',
          'int panjang = strlen(nama);',
          'strcpy(salinan, nama);',
          'strcat(salinan, " Santoso");',
          'printf("%d | %s", panjang, salinan);',
        ],
        steps: [
          {
            line: 1,
            variables: [{ name: 'nama', value: "{'B','u','d','i','\\0'}", type: 'char[20]', changed: true }],
            output: [],
            note: 'nama menampung "Budi" (4 huruf + \\0 di indeks ke-4).',
          },
          {
            line: 2,
            variables: [
              { name: 'nama', value: '"Budi"', type: 'char[20]' },
              { name: 'salinan', value: '(belum diisi)', type: 'char[20]', changed: true },
            ],
            output: [],
            note: 'Array salinan berukuran 20 disiapkan di memori.',
          },
          {
            line: 3,
            variables: [
              { name: 'nama', value: '"Budi"', type: 'char[20]' },
              { name: 'panjang', value: '4', type: 'int', changed: true },
            ],
            output: [],
            note: 'strlen(nama) menghitung huruf sebelum \\0 -> 4.',
          },
          {
            line: 4,
            variables: [
              { name: 'salinan', value: '"Budi"', type: 'char[20]', changed: true },
              { name: 'panjang', value: '4', type: 'int' },
            ],
            output: [],
            note: 'strcpy menyalin isi nama beserta \\0 ke array salinan.',
          },
          {
            line: 5,
            variables: [
              { name: 'salinan', value: '"Budi Santoso"', type: 'char[20]', changed: true },
              { name: 'panjang', value: '4', type: 'int' },
            ],
            output: [],
            note: 'strcat menempelkan " Santoso" di belakang "Budi".',
          },
          {
            line: 6,
            variables: [
              { name: 'salinan', value: '"Budi Santoso"', type: 'char[20]' },
              { name: 'panjang', value: '4', type: 'int' },
            ],
            output: ['4 | Budi Santoso'],
            note: 'Mencetak panjang (4) dan isi salinan ("Budi Santoso").',
          },
        ],
      },
      {
        id: 'trace-string-2',
        title: 'Membandingkan String: Jebakan == vs strcmp()',
        description:
          'Amati bagaimana strcmp() mengembalikan 0 saat dua string identik, dan nilai != 0 saat berbeda.',
        language: 'c',
        question: 'Tebak output yang dicetak ke Console Output!',
        expectedOutput: 'Cocok! | Beda',
        logicSummary:
          'strcmp("apel", "apel") == 0 bernilai benar sehingga mencetak "Cocok!". Lalu strcmp("apel", "jeruk") < 0 (tidak sama dengan 0), mencetak "Beda".',
        lines: [
          'char a[10] = "apel";',
          'char b[10] = "apel";',
          'if (strcmp(a, b) == 0) printf("Cocok! | ");',
          'if (strcmp(a, "jeruk") == 0) printf("Sama");',
          'else printf("Beda");',
        ],
        steps: [
          {
            line: 1,
            variables: [{ name: 'a', value: '"apel"', type: 'char[10]', changed: true }],
            output: [],
            note: 'Array a diisi "apel".',
          },
          {
            line: 2,
            variables: [
              { name: 'a', value: '"apel"', type: 'char[10]' },
              { name: 'b', value: '"apel"', type: 'char[10]', changed: true },
            ],
            output: [],
            note: 'Array b diisi "apel" di lokasi memori terpisah dari a.',
          },
          {
            line: 3,
            variables: [
              { name: 'a', value: '"apel"', type: 'char[10]' },
              { name: 'b', value: '"apel"', type: 'char[10]' },
            ],
            output: ['Cocok! | '],
            note: 'strcmp(a, b) membandingkan isi huruf dan menghasilkan 0 (sama persis).',
          },
          {
            line: 4,
            variables: [{ name: 'hasil_cmp', value: '< 0 (\'a\' < \'j\')', type: 'int', changed: true }],
            output: ['Cocok! | '],
            note: 'strcmp("apel", "jeruk") tidak bernilai 0, sehingga kondisi if salah.',
          },
          {
            line: 5,
            variables: [],
            output: ['Cocok! | Beda'],
            note: 'Masuk ke cabang else dan mencetak "Beda".',
          },
        ],
      },
      {
        id: 'trace-string-realworld',
        isRealWorld: true,
        title: 'Use Case Nyata: Validasi Login & Susun Nama Lengkap',
        description:
          'Program asli memeriksa kecocokan username memakai strcmp(), lalu merangkai pesan sambutan nama lengkap memakai strcpy() dan strcat().',
        language: 'c',
        question: 'Tebak pesan sambutan dan jumlah karakter yang tercetak di layar!',
        expectedOutput: 'Halo, Budi Santoso! (12 huruf)',
        logicSummary:
          'strcmp("budi", "budi") == 0 bernilai benar. strcpy menyalin "Budi", strcat menyambung " Santoso" menjadi "Budi Santoso" (12 karakter termasuk spasi).',
        lines: [
          '#include <stdio.h>',
          '#include <string.h>',
          'int main() {',
          '  char user[20] = "budi";',
          '  char lengkap[30];',
          '  if (strcmp(user, "budi") == 0) {',
          '    strcpy(lengkap, "Budi");',
          '    strcat(lengkap, " Santoso");',
          '    int len = strlen(lengkap);',
          '    printf("Halo, %s! (%d huruf)", lengkap, len);',
          '  }',
          '  return 0;',
          '}',
        ],
        steps: [
          {
            line: 4,
            variables: [{ name: 'user', value: '"budi"', type: 'char[20]', changed: true }],
            output: [],
            note: 'Input username login disimpan di array user.',
          },
          {
            line: 5,
            variables: [
              { name: 'user', value: '"budi"', type: 'char[20]' },
              { name: 'lengkap', value: '(belum diisi)', type: 'char[30]', changed: true },
            ],
            output: [],
            note: 'Menyiapkan buffer lengkap berukuran 30 byte.',
          },
          {
            line: 6,
            variables: [{ name: 'strcmp(user,"budi")', value: '0 (Cocok)', type: 'int', changed: true }],
            output: [],
            note: 'Validasi login: strcmp mengembalikan 0 karena username identik dengan "budi".',
          },
          {
            line: 7,
            variables: [{ name: 'lengkap', value: '"Budi"', type: 'char[30]', changed: true }],
            output: [],
            note: 'strcpy menyalin nama depan "Budi" ke array lengkap.',
          },
          {
            line: 8,
            variables: [{ name: 'lengkap', value: '"Budi Santoso"', type: 'char[30]', changed: true }],
            output: [],
            note: 'strcat menempelkan " Santoso" tepat di belakang "Budi".',
          },
          {
            line: 9,
            variables: [
              { name: 'lengkap', value: '"Budi Santoso"', type: 'char[30]' },
              { name: 'len', value: '12', type: 'int', changed: true },
            ],
            output: [],
            note: 'strlen menghitung panjang "Budi Santoso" = 12 karakter (4 huruf + 1 spasi + 7 huruf).',
          },
          {
            line: 10,
            variables: [
              { name: 'lengkap', value: '"Budi Santoso"', type: 'char[30]' },
              { name: 'len', value: '12', type: 'int' },
            ],
            output: ['Halo, Budi Santoso! (12 huruf)'],
            note: 'Mencetak pesan sambutan lengkap setelah login berhasil.',
          },
        ],
      },
    ],
    drills: [
      {
        id: 'drill-string-1',
        type: 'fill',
        levelLabel: 'Dasar',
        title: 'Header & Perbandingan String dengan strcmp',
        instruction:
          'Lengkapi header dan fungsi pembanding agar kode memeriksa apakah input nama sama dengan "Raka".',
        segments: [
          { type: 'code', text: '#include <stdio.h>\n#include <' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['string.h'],
            placeholder: 'header string',
            widthCh: 10,
            hint: 'Library C untuk fungsi string.',
            explanation: '<string.h> wajib disertakan agar strlen, strcpy, strcat, dan strcmp dikenali.',
          },
          { type: 'code', text: '>\n\nint main() {\n  char nama[20] = "Raka";\n  if (' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['strcmp(nama, "Raka") == 0', 'strcmp(nama,"Raka")==0'],
            placeholder: 'bandingkan dengan Raka',
            widthCh: 25,
            hint: 'Gunakan strcmp(nama, "Raka") == 0.',
            explanation: 'Di C tidak boleh memakai == untuk string; strcmp mengembalikan 0 jika sama.',
          },
          { type: 'code', text: ') {\n    printf("Ditemukan!\\n");\n  }\n  return 0;\n}' },
        ],
      },
      {
        id: 'drill-string-2',
        type: 'fill',
        levelLabel: 'Menengah',
        title: 'Menyalin & Menggabungkan String',
        instruction:
          'Lengkapi pemanggilan fungsi untuk menyalin "Budi" lalu menggabungkannya dengan " Santoso".',
        segments: [
          { type: 'code', text: 'char nama[20] = "Budi";\nchar salinan[20];\n' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['strcpy(salinan, nama)', 'strcpy(salinan,nama)'],
            placeholder: 'salin nama ke salinan',
            widthCh: 23,
            hint: 'Gunakan strcpy(tujuan, sumber).',
            explanation: 'strcpy(salinan, nama) menyalin "Budi" ke salinan.',
          },
          { type: 'code', text: ';\n' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['strcat(salinan, " Santoso")', 'strcat(salinan," Santoso")'],
            placeholder: 'gabungkan " Santoso"',
            widthCh: 28,
            hint: 'Gunakan strcat(salinan, " Santoso").',
            explanation: 'strcat menambahkan " Santoso" di belakang "Budi".',
          },
          { type: 'code', text: ';' },
        ],
      },
      {
        id: 'drill-string-3',
        type: 'mcq',
        levelLabel: 'Jebakan Umum',
        title: 'Mengapa salinan = "Andi" Error?',
        instruction: 'Temukan alasan error kompilasi pada baris kedua berikut!',
        code: 'char salinan[20];\nsalinan = "Andi";',
        options: [
          { text: 'Array char tidak bisa di-assign ulang dengan = setelah deklarasi; wajib pakai strcpy(salinan, "Andi")', isCorrect: true },
          { text: 'Ukuran array 20 terlalu besar untuk kata "Andi"', isCorrect: false },
          { text: 'Harus memakai tanda petik tunggal \'Andi\'', isCorrect: false },
          { text: 'Kurang deklarasi tipe int di depan salinan', isCorrect: false },
        ],
        explanation: 'Di C, mengisi teks ke variabel string setelah deklarasi wajib menggunakan strcpy().',
      },
      {
        id: 'drill-string-4',
        type: 'mcq',
        levelLabel: 'Jebakan Umum',
        title: 'Ukuran Array Minimal untuk Null Terminator',
        instruction: 'Jika ingin menyimpan kata "Lulus" (5 huruf), berapakah ukuran array char minimal yang aman?',
        code: 'char status[ ??? ] = "Lulus";',
        options: [
          { text: '6 (5 huruf + 1 ruang wajib untuk \'\\0\')', isCorrect: true },
          { text: '5 (sama persis dengan jumlah huruf)', isCorrect: false },
          { text: '4 (indeks dimulai dari 0)', isCorrect: false },
          { text: '10 (aturan standar C)', isCorrect: false },
        ],
        explanation: 'Ukuran array char harus minimal jumlah karakter + 1 untuk menampung karakter \'\\0\'.',
      },
      {
        id: 'drill-string-5',
        type: 'mcq',
        levelLabel: 'Tebak Output',
        title: 'Perbandingan strlen() dan sizeof()',
        instruction: 'Berapa dua angka yang dicetak ke layar oleh kode berikut?',
        code: 'char s[15] = "C";\nprintf("%d %d", (int)strlen(s), (int)sizeof(s));',
        options: [
          { text: '1 15', isCorrect: true },
          { text: '2 15', isCorrect: false },
          { text: '1 2', isCorrect: false },
          { text: '15 15', isCorrect: false },
        ],
        explanation:
          'strlen(s) menghitung jumlah huruf aktif sebelum \\0 yaitu 1, sedangkan sizeof(s) menghitung kapasitas total array yaitu 15 byte.',
      },
      {
        id: 'drill-string-6',
        type: 'fill',
        levelLabel: 'Dasar',
        title: 'Mengukur Panjang String dengan strlen()',
        instruction: 'Lengkapi fungsi untuk menyimpan panjang teks "Budi" ke variabel panjang.',
        segments: [
          { type: 'code', text: 'char nama[20] = "Budi";\nint panjang = ' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['strlen(nama)'],
            placeholder: 'hitung panjang',
            widthCh: 14,
            hint: 'Gunakan strlen().',
            explanation: 'strlen(nama) mengembalikan 4 (jumlah karakter tanpa \'\\0\').',
          },
          { type: 'code', text: ';' },
        ],
      },
    ],
    challenge: {
      title: 'Proyek Mini Tahap 2: Pencarian & Status String Mahasiswa',
      scenario:
        'Pada "Sistem Rekap Nilai Mahasiswa", library <string.h> digunakan untuk menyalin status kelulusan (strcpy) dan mencari nama mahasiswa di daftar (strcmp).',
      checklist: [
        'Sertakan #include <string.h> di baris paling atas program.',
        'Gunakan strcpy(status, "LULUS") atau strcpy(status, "REMIDI") berdasarkan nilai rata-rata (>= 60).',
        'Implementasikan pencarian nama memakai strcmp(daftar[i], namaCari) == 0.',
      ],
      solutionCode: `#include <stdio.h>
#include <string.h>

int main() {
    char daftar[3][50] = {"Raka", "Budi", "Sinta"};
    char cari[50] = "Budi";
    int ketemu = 0;

    for (int i = 0; i < 3; i++) {
        if (strcmp(daftar[i], cari) == 0) {
            printf("Mahasiswa %s ditemukan di indeks %d!\\n", daftar[i], i);
            ketemu = 1;
        }
    }
    if (!ketemu) printf("Tidak ditemukan.\\n");
    return 0;
}`,
      solutionNotes:
        'Jangan lupa #include <string.h> dan pastikan ukuran array nama cukup besar (misal [50]) agar menampung nama lengkap + \'\\0\'.',
    },
  },
  {
    id: 'function',
    number: 3,
    title: 'Function (Modularitas & Scope)',
    shortTitle: 'Function & Scope',
    subtitle:
      'Memecah program besar menjadi fungsi void / return-value, parameter vs argumen, dan scope variabel.',
    iconName: 'Workflow',
    estimatedTime: '15 menit',
    conceptSummary: {
      overview:
        'Function memecah program besar menjadi blok kecil yang reusable. Fungsi void hanya menjalankan aksi tanpa return, sedangkan fungsi bernilai kembalian (seperti float/int) mengolah data dan mengirim hasil via return. Variabel di dalam {} bersifat lokal (local scope).',
      keyPoints: [
        {
          title: 'Function Prototype & Pemanggilan di main()',
          code: 'float hitungRata(int total, int jumlah);\nvoid cetakGaris();\n\nint main() {\n    cetakGaris();\n    float rata = hitungRata(240, 3); // 240 dan 3 adalah argumen\n    printf("Rata-rata: %.2f\\n", rata);\n    return 0;\n}',
          explanation:
            'Deklarasikan prototipe fungsi di atas main() apabila definisi lengkap fungsinya ditulis di bawah main().',
        },
        {
          title: 'Definisi Void vs Return-Value Function',
          code: 'void cetakGaris() {\n    printf("====================\\n");\n}\n\nfloat hitungRata(int total, int jumlah) {\n    return (float)total / jumlah;\n}',
          explanation:
            'total dan jumlah adalah parameter. (float)total memastikan pembagian menghasilkan angka desimal, bukan integer yang terpotong.',
        },
      ],
      functionBreakdown: [
        {
          signature: 'float hitungRata(int total, int jumlah); — Prototype',
          purpose:
            'Memberitahu compiler di bagian atas file mengenai nama, tipe return, dan tipe parameter fungsi yang definisinya diletakkan di bawah main().',
          parameters: 'Daftar tipe parameter fungsi (diakhiri tanda titik koma ;).',
          returnValue: 'Mencegah error/warning "implicit declaration" saat main() memanggil fungsi.',
          example: 'float hitungRata(int total, int jumlah);',
        },
        {
          signature: 'void cetakGaris()',
          purpose:
            'Fungsi bertipe void yang hanya menjalankan tugas mencetak garis pembatas ke layar tanpa mengembalikan nilai.',
          parameters: 'Kosong () berarti tidak memerlukan data masukan.',
          returnValue: 'Tidak ada (void). Tidak boleh ditulis int x = cetakGaris();.',
          example: 'cetakGaris(); // Mencetak "===================="',
        },
        {
          signature: 'float hitungRata(int total, int jumlah)',
          purpose:
            'Menerima argumen 240 dan 3 (pass by value), lalu mengembalikan hasil pembagian pecahan menggunakan kata kunci return.',
          parameters: 'total (int) dan jumlah (int): parameter lokal yang menerima salinan argumen.',
          returnValue: 'float ((float)total / jumlah).',
          example: 'float rata = hitungRata(240, 3); // rata bernilai 80.00',
        },
      ],
      commonMistakes: [
        {
          title: '1. Lupa Function Prototype',
          wrongCode: 'int main() { cetakGaris(); }\nvoid cetakGaris() { ... } // Compiler belum kenal cetakGaris!',
          rightCode: 'void cetakGaris(); // Prototype di atas main()\nint main() { cetakGaris(); }\nvoid cetakGaris() { ... }',
          explanation:
            'Jika definisi fungsi berada di bawah main(), wajib tulis function prototype-nya di atas main().',
        },
        {
          title: '2. Menyimpan Hasil Fungsi void ke Variabel',
          wrongCode: 'int x = cetakGaris(); // ERROR! Fungsi void tidak punya return value',
          rightCode: 'cetakGaris();         // BENAR! Panggil berdiri sendiri',
          explanation:
            'Fungsi void hanya menjalankan perintah (seperti printf), bukan menghasilkan nilai untuk disimpan ke variabel.',
        },
        {
          title: '3. Efek Pass-by-Value',
          wrongCode: 'void naik(int x) { x += 10; }\n// Di main: naik(nilai); -> nilai di main() tetap!',
          rightCode: 'int naik(int x) { return x + 10; }\n// Di main: nilai = naik(nilai);',
          explanation:
            'Mengubah parameter biasa di dalam fungsi hanya mengubah salinan lokal, tidak mengubah variabel asli di main().',
        },
      ],
    },
    tracingCases: [
      {
        id: 'trace-function-1',
        title: 'Alur Prototype, cetakGaris(), & hitungRata(240, 3)',
        description:
          'Telusuri urutan eksekusi dari main() melompat ke fungsi void lalu ke fungsi return-value.',
        language: 'c',
        question: 'Tebak output lengkap yang dicetak ke Console Output!',
        expectedOutput: 'Rata-rata: 80.00',
        logicSummary:
          'cetakGaris() mencetak garis pemisah, lalu hitungRata(240, 3) menghitung (float)240 / 3 = 80.00 dan mengembalikannya ke variabel rata.',
        lines: [
          'float hitungRata(int total, int jumlah);',
          'void cetakGaris() { printf("====================\\n"); }',
          'int main() {',
          '  cetakGaris();',
          '  float rata = hitungRata(240, 3);',
          '  printf("Rata-rata: %.2f", rata);',
          '  return 0;',
          '}',
          'float hitungRata(int total, int jumlah) {',
          '  return (float)total / jumlah;',
          '}',
        ],
        steps: [
          {
            line: 1,
            variables: [{ name: 'Prototype', value: 'hitungRata dikenal', type: 'deklarasi', changed: true }],
            output: [],
            note: 'Compiler mengenali prototipe fungsi hitungRata sebelum masuk main().',
          },
          {
            line: 3,
            variables: [],
            output: [],
            note: 'Eksekusi program selalu dimulai dari fungsi main().',
          },
          {
            line: 4,
            variables: [],
            output: ['===================='],
            note: 'Memanggil fungsi void cetakGaris(), mencetak garis lalu kembali ke main().',
          },
          {
            line: 5,
            variables: [{ name: 'rata', value: '(menunggu return)', type: 'float', changed: true }],
            output: ['===================='],
            note: 'Memanggil hitungRata(240, 3): 240 disalin ke total, 3 disalin ke jumlah.',
          },
          {
            line: 9,
            variables: [
              { name: 'hitungRata::total', value: '240', type: 'int', changed: true },
              { name: 'hitungRata::jumlah', value: '3', type: 'int', changed: true },
            ],
            output: ['===================='],
            note: 'Masuk ke definisi hitungRata di bawah main().',
          },
          {
            line: 10,
            variables: [
              { name: 'hitungRata::total', value: '240', type: 'int' },
              { name: 'hitungRata::jumlah', value: '3', type: 'int' },
            ],
            output: ['===================='],
            note: '(float)240 / 3 menghasilkan 80.00 dan dikirim kembali ke main().',
          },
          {
            line: 5,
            variables: [{ name: 'main::rata', value: '80.00', type: 'float', changed: true }],
            output: ['===================='],
            note: 'Nilai kembalian 80.00 disimpan ke variabel rata di main().',
          },
          {
            line: 6,
            variables: [{ name: 'main::rata', value: '80.00', type: 'float' }],
            output: ['====================', 'Rata-rata: 80.00'],
            note: 'Mencetak Rata-rata: 80.00 ke layar.',
          },
        ],
      },
      {
        id: 'trace-function-2',
        title: 'Jebakan Pass-by-Value & Local Scope',
        description:
          'Lihat mengapa mengubah parameter x di dalam fungsi tambah() tidak memengaruhi variabel x di main().',
        language: 'c',
        question: 'Tebak berapa nilai x yang dicetak di akhir main()!',
        expectedOutput: 'x di main = 50',
        logicSummary:
          'Variabel x di fungsi tambah() hanya menerima salinan nilai 50. Saat ditambah 20 menjadi 70, itu hanya terjadi pada scope lokal tambah(). Nilai x asli di main() tetap 50.',
        lines: [
          'void tambah(int x) {',
          '  x = x + 20;',
          '}',
          'int main() {',
          '  int x = 50;',
          '  tambah(x);',
          '  printf("x di main = %d", x);',
          '  return 0;',
          '}',
        ],
        steps: [
          {
            line: 4,
            variables: [],
            output: [],
            note: 'Program dimulai dari main().',
          },
          {
            line: 5,
            variables: [{ name: 'main::x', value: '50', type: 'int', changed: true }],
            output: [],
            note: 'Variabel lokal x di main() bernilai 50.',
          },
          {
            line: 1,
            variables: [
              { name: 'main::x', value: '50', type: 'int' },
              { name: 'tambah::x', value: '50', type: 'int', changed: true },
            ],
            output: [],
            note: 'tambah(x) menyalin angka 50 ke parameter lokal tambah::x.',
          },
          {
            line: 2,
            variables: [
              { name: 'main::x', value: '50', type: 'int' },
              { name: 'tambah::x', value: '70', type: 'int', changed: true },
            ],
            output: [],
            note: 'tambah::x menjadi 70, tetapi main::x tidak ikut berubah!',
          },
          {
            line: 7,
            variables: [{ name: 'main::x', value: '50', type: 'int' }],
            output: ['x di main = 50'],
            note: 'Scope tambah() telah hilang. main() mencetak x miliknya sendiri yaitu 50.',
          },
        ],
      },
      {
        id: 'trace-function-realworld',
        isRealWorld: true,
        title: 'Use Case Nyata: Kalkulator Nilai Akhir & Predikat Mahasiswa',
        description:
          'Program modular nyata dengan 3 fungsi (hitungAkhir, tentukanGrade, dan void cetakKartu) lengkap dengan function prototype di atas main().',
        language: 'c',
        question: 'Tebak nilai akhir dan grade huruf yang dicetak oleh cetakKartu()!',
        expectedOutput: 'Akhir: 82.00 | Grade: B',
        logicSummary:
          'hitungAkhir(80, 80, 85) = 0.3*80 + 0.3*80 + 0.4*85 = 24 + 24 + 34 = 82.00. Karena 82.00 >= 75 dan < 85, tentukanGrade mengembalikan \'B\'.',
        lines: [
          '#include <stdio.h>',
          'float hitungAkhir(int tgs, int uts, int uas);',
          'char tentukanGrade(float nilai);',
          'void cetakKartu(float akhir, char grade);',
          'int main() {',
          '  float skor = hitungAkhir(80, 80, 85);',
          '  char grade = tentukanGrade(skor);',
          '  cetakKartu(skor, grade);',
          '  return 0;',
          '}',
          'float hitungAkhir(int tgs, int uts, int uas) {',
          '  return 0.3f * tgs + 0.3f * uts + 0.4f * uas;',
          '}',
          'char tentukanGrade(float nilai) {',
          '  if (nilai >= 85) return \'A\';',
          '  if (nilai >= 75) return \'B\';',
          '  return \'C\';',
          '}',
          'void cetakKartu(float akhir, char grade) {',
          '  printf("Akhir: %.2f | Grade: %c", akhir, grade);',
          '}',
        ],
        steps: [
          {
            line: 6,
            variables: [{ name: 'main::skor', value: '(menunggu return)', type: 'float', changed: true }],
            output: [],
            note: 'main() memanggil hitungAkhir(80, 80, 85).',
          },
          {
            line: 12,
            variables: [
              { name: 'hitungAkhir::tgs', value: '80', type: 'int', changed: true },
              { name: 'hitungAkhir::uts', value: '80', type: 'int', changed: true },
              { name: 'hitungAkhir::uas', value: '85', type: 'int', changed: true },
            ],
            output: [],
            note: 'Menghitung 0.3*80 (24) + 0.3*80 (24) + 0.4*85 (34) = 82.00.',
          },
          {
            line: 7,
            variables: [
              { name: 'main::skor', value: '82.00', type: 'float', changed: true },
              { name: 'main::grade', value: '(menunggu return)', type: 'char', changed: true },
            ],
            output: [],
            note: 'skor bernilai 82.00, lalu memanggil tentukanGrade(82.00).',
          },
          {
            line: 15,
            variables: [{ name: 'tentukanGrade::nilai', value: '82.00', type: 'float', changed: true }],
            output: [],
            note: 'Cek nilai >= 85 (82.00 >= 85 salah), lanjut ke baris berikutnya.',
          },
          {
            line: 16,
            variables: [{ name: 'tentukanGrade::nilai', value: '82.00', type: 'float' }],
            output: [],
            note: 'Cek nilai >= 75 (82.00 >= 75 BENAR) -> langsung return \'B\'.',
          },
          {
            line: 8,
            variables: [
              { name: 'main::skor', value: '82.00', type: 'float' },
              { name: 'main::grade', value: '\'B\'', type: 'char', changed: true },
            ],
            output: [],
            note: 'grade menerima \'B\', lalu memanggil fungsi void cetakKartu(82.00, \'B\').',
          },
          {
            line: 20,
            variables: [
              { name: 'cetakKartu::akhir', value: '82.00', type: 'float', changed: true },
              { name: 'cetakKartu::grade', value: '\'B\'', type: 'char', changed: true },
            ],
            output: ['Akhir: 82.00 | Grade: B'],
            note: 'Fungsi void mencetak kartu hasil studi ke konsol.',
          },
        ],
      },
    ],
    drills: [
      {
        id: 'drill-function-1',
        type: 'fill',
        levelLabel: 'Dasar',
        title: 'Menulis Function Prototype & Return Pecahan',
        instruction:
          'Lengkapi prototipe di atas main() dan casting (float) agar pembagian akurat.',
        segments: [
          { type: 'code', text: '// Function prototype\n' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['float hitungRata(int total, int jumlah);', 'float hitungRata(int, int);'],
            placeholder: 'prototipe hitungRata',
            widthCh: 38,
            hint: 'Tulis deklarasi float hitungRata(int total, int jumlah); diakhiri titik koma.',
            explanation: 'Function prototype wajib ditulis di atas main() jika definisinya berada di bawah main().',
          },
          { type: 'code', text: '\n\nint main() {\n  printf("%.2f", hitungRata(240, 3));\n  return 0;\n}\n\nfloat hitungRata(int total, int jumlah) {\n  return ' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['(float)total / jumlah', '(float) total / jumlah', 'total / (float)jumlah'],
            placeholder: 'bagi sebagai float',
            widthCh: 23,
            hint: 'Gunakan (float)total / jumlah agar tidak terpotong jadi int.',
            explanation: 'Casting (float) memastikan hasil pembagian bernilai 80.00.',
          },
          { type: 'code', text: ';\n}' },
        ],
      },
      {
        id: 'drill-function-2',
        type: 'fill',
        levelLabel: 'Menengah',
        title: 'Fungsi Void Cetak Garis',
        instruction:
          'Lengkapi tipe fungsi tanpa return value dan cara memanggilnya dari main().',
        segments: [
          { type: 'code', text: '' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['void'],
            placeholder: 'tipe fungsi',
            widthCh: 7,
            hint: 'Gunakan void jika fungsi tidak mengembalikan nilai.',
            explanation: 'Fungsi void langsung menjalankan printf tanpa return.',
          },
          { type: 'code', text: ' cetakGaris() {\n  printf("====================\\n");\n}\n\nint main() {\n  ' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['cetakGaris()'],
            placeholder: 'panggil fungsi',
            widthCh: 14,
            hint: 'Panggil cetakGaris() berdiri sendiri.',
            explanation: 'cetakGaris(); memanggil fungsi void.',
          },
          { type: 'code', text: ';\n  return 0;\n}' },
        ],
      },
      {
        id: 'drill-function-3',
        type: 'mcq',
        levelLabel: 'Jebakan Umum',
        title: 'Menyimpan Nilai Fungsi Void',
        instruction: 'Mengapa kode di bawah ini gagal dikompilasi?',
        code: 'void sapa() { printf("Halo!"); }\nint main() {\n  int x = sapa();\n  return 0;\n}',
        options: [
          { text: 'Fungsi sapa() bertipe void sehingga tidak mengembalikan nilai untuk disimpan ke int x', isCorrect: true },
          { text: 'Di dalam fungsi void tidak boleh ada perintah printf()', isCorrect: false },
          { text: 'Fungsi sapa() wajib memiliki minimal 1 parameter', isCorrect: false },
          { text: 'Kurang header <string.h>', isCorrect: false },
        ],
        explanation: 'Fungsi void tidak punya return value. Cukup panggil dengan sapa();.',
      },
      {
        id: 'drill-function-4',
        type: 'mcq',
        levelLabel: 'Jebakan Umum',
        title: 'Pass-by-Value & Scope Lokal',
        instruction: 'Apa yang dicetak ke layar oleh program berikut?',
        code: 'void ubah(int a) {\n  a = a + 50;\n}\nint main() {\n  int a = 10;\n  ubah(a);\n  printf("%d", a);\n  return 0;\n}',
        options: [
          { text: '10', isCorrect: true },
          { text: '60', isCorrect: false },
          { text: '50', isCorrect: false },
          { text: 'Error karena nama variabel sama', isCorrect: false },
        ],
        explanation:
          'Variabel a di ubah() adalah parameter lokal (pass-by-value), sehingga perubahan di dalam fungsi tidak mengubah a milik main().',
      },
      {
        id: 'drill-function-5',
        type: 'mcq',
        levelLabel: 'Konsep',
        title: 'Membedakan Parameter vs Argumen',
        instruction: 'Pada potongan kode berikut, manakah yang disebut ARGUMEN?',
        code: 'float hitungRata(int total, int jumlah) {\n  return (float)total / jumlah;\n}\nint main() {\n  float r = hitungRata(240, 3);\n}',
        options: [
          { text: '240 dan 3 saat memanggil hitungRata(240, 3)', isCorrect: true },
          { text: 'total dan jumlah pada definisi fungsi', isCorrect: false },
          { text: 'float r di dalam main()', isCorrect: false },
          { text: 'return (float)total / jumlah', isCorrect: false },
        ],
        explanation:
          'Parameter adalah variabel di definisi fungsi (total, jumlah), sedangkan argumen adalah nilai nyata yang dikirim saat pemanggilan (240, 3).',
      },
      {
        id: 'drill-function-6',
        type: 'fill',
        levelLabel: 'Dasar',
        title: 'Fungsi Return Status Kelulusan',
        instruction: 'Lengkapi fungsi untuk mengembalikan huruf \'L\' jika nilai >= 60, atau \'R\' jika kurang.',
        segments: [
          { type: 'code', text: '' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['char'],
            placeholder: 'tipe return',
            widthCh: 7,
            hint: 'Nilai kembaliannya berupa 1 karakter huruf.',
            explanation: 'Gunakan tipe char untuk mengembalikan \'L\' atau \'R\'.',
          },
          { type: 'code', text: ' cekStatus(float rata) {\n  if (rata >= 60) ' },
          {
            type: 'blank',
            id: 'b2',
            answers: ["return 'L'", 'return \'L\''],
            placeholder: 'return L',
            widthCh: 12,
            hint: 'Kembalikan karakter \'L\'.',
            explanation: 'return \'L\'; mengakhiri fungsi dan mengirim \'L\'.',
          },
          { type: 'code', text: ';\n  return \'R\';\n}' },
        ],
      },
    ],
    challenge: {
      title: 'Proyek Mini Tahap 3: Modularisasi Hitung Rata-Rata Nilai',
      scenario:
        'Pecah logika perhitungan rata-rata 3 mata kuliah dan cetak garis header pada "Sistem Rekap Nilai Mahasiswa" menjadi fungsi modular lengkap dengan function prototype di atas main().',
      checklist: [
        'Tulis function prototype float hitungRata(int total, int jumlah); dan void cetakGaris(); di atas main().',
        'Implementasikan fungsi cetakGaris() dan hitungRata() di bawah main().',
        'Pastikan pembagian memakai (float)total / jumlah agar angka desimal tetap akurat.',
      ],
      solutionCode: `#include <stdio.h>

float hitungRata(int total, int jumlah);
void cetakGaris();

int main() {
    cetakGaris();
    float rata = hitungRata(240, 3);
    printf("Rata-rata: %.2f\\n", rata);
    cetakGaris();
    return 0;
}

void cetakGaris() {
    printf("====================\\n");
}

float hitungRata(int total, int jumlah) {
    return (float)total / jumlah;
}`,
      solutionNotes:
        'Memasang prototype di atas main() mencegah error kompilasi di DevC++ saat fungsi didefinisikan di bawah main().',
    },
  },
  {
    id: 'pointer',
    number: 4,
    title: 'Pointer & Memori',
    shortTitle: 'Pointer & Memori',
    subtitle:
      'Menyimpan alamat memori (&), mengakses nilai via dereference (*), dan pass by reference.',
    iconName: 'Cpu',
    estimatedTime: '20 menit',
    conceptSummary: {
      overview:
        'Pointer adalah variabel khusus yang menyimpan alamat memori dari variabel lain, bukan nilai langsung. Dengan operator Address-of (&) dan Dereference (*), fungsi dapat melakukan pass by reference untuk mengubah variabel asli di main().',
      keyPoints: [
        {
          title: 'Deklarasi Pointer, & dan *',
          code: 'int angka = 20;\nint *ptr = &angka; // ptr menyimpan alamat memori angka\nprintf("Via pointer: %d\\n", *ptr); // 20',
          explanation:
            'Saat deklarasi (int *ptr), tanda * menandakan ptr adalah pointer. Saat digunakan di ekspresi (*ptr), tanda * mengambil isi nilai di alamat tujuan.',
        },
        {
          title: 'Pass by Reference ke Fungsi',
          code: 'void ubahNilai(int *p) {\n    *p = *p + 10; // Mengubah nilai asli melalui alamat memori\n}\n// Di main: ubahNilai(&angka); -> angka jadi 30',
          explanation:
            'Kirimkan alamat variabel (&angka) agar parameter pointer int *p dapat memodifikasi nilai variabel asli di main().',
        },
      ],
      functionBreakdown: [
        {
          signature: '&angka (Operator Address-of)',
          purpose:
            'Mengambil alamat memori (lokasi RAM) milik variabel angka agar bisa disimpan ke pointer atau dikirim ke fungsi.',
          parameters: 'Nama variabel yang sudah dideklarasikan (misal angka).',
          returnValue: 'Alamat memori bertipe pointer (int* untuk variabel int).',
          example: 'int *ptr = &angka; // atau ubahNilai(&angka);',
        },
        {
          signature: '*ptr (Operator Dereference)',
          purpose:
            'Mengakses atau mengubah nilai asli yang tersimpan di alamat memori yang sedang ditunjuk oleh pointer ptr.',
          parameters: 'Variabel pointer yang sudah diarahkan ke alamat valid (bukan wild/NULL pointer).',
          returnValue: 'Nilai di alamat tujuan (20, atau bisa diubah dengan *ptr = 50).',
          example: '*p = *p + 10; // Menambah nilai di alamat yang ditunjuk p sebesar 10',
        },
        {
          signature: 'void ubahNilai(int *p) — Pass by Reference',
          purpose:
            'Mengubah nilai variabel asli di main() secara langsung tanpa perlu return value, dengan cara menerima alamat memorinya.',
          parameters: 'p (int*): pointer penampung alamat dari pemanggil.',
          returnValue: 'void (perubahan langsung menimpa memori variabel asli).',
          example: 'ubahNilai(&angka); // Nilai angka di main() berubah dari 20 menjadi 30',
        },
      ],
      commonMistakes: [
        {
          title: '1. Tertukar Makna * (Deklarasi vs Ekspresi)',
          wrongCode: 'int *ptr;\n*ptr = &angka; // SALAH! *ptr mengharapkan nilai int, bukan alamat',
          rightCode: 'int *ptr = &angka; // BENAR! ptr (tanpa *) diisi alamat &angka',
          explanation:
            'Tanda * saat deklarasi (int *ptr) menandakan tipe pointer; sedangkan *ptr di baris ekspresi artinya mengisi nilai di alamat tujuan.',
        },
        {
          title: '2. Wild / Uninitialized Pointer',
          wrongCode: 'int *ptr;\n*ptr = 10; // BAHAYA! ptr belum menunjuk ke alamat yang sah (crash)',
          rightCode: 'int angka = 0;\nint *ptr = &angka;\n*ptr = 10; // AMAN!',
          explanation:
            'Jangan pernah langsung menulis *ptr = 10 sebelum ptr diarahkan ke alamat variabel yang valid (ptr = &angka).',
        },
        {
          title: '3. Salah Kirim Argumen ke Fungsi Pointer',
          wrongCode: 'ubahNilai(angka);  // SALAH! Mengirim angka 20, bukan alamatnya',
          rightCode: 'ubahNilai(&angka); // BENAR! Mengirim alamat memori angka',
          explanation:
            'Jika parameter fungsi bertipe pointer (int *p), argumen pemanggilnya wajib berupa alamat (&angka).',
        },
      ],
    },
    tracingCases: [
      {
        id: 'trace-pointer-1',
        title: 'Pass by Reference dengan ubahNilai(&angka)',
        description:
          'Ikuti contoh resmi di materi: ptr menunjuk ke angka (20), lalu ubahNilai(&angka) mengubah nilai asli menjadi 30.',
        language: 'c',
        question: 'Tebak nilai angka yang dicetak sebelum dan sesudah ubahNilai(&angka)!',
        expectedOutput: '20 | 30',
        logicSummary:
          'ptr menyimpan alamat angka. Saat ubahNilai(&angka) dipanggil, *p = *p + 10 menambah isi alamat angka dari 20 menjadi 30.',
        lines: [
          'void ubahNilai(int *p) {',
          '  *p = *p + 10;',
          '}',
          'int main() {',
          '  int angka = 20;',
          '  int *ptr = &angka;',
          '  printf("%d | ", *ptr);',
          '  ubahNilai(&angka);',
          '  printf("%d", angka);',
          '  return 0;',
          '}',
        ],
        steps: [
          {
            line: 5,
            variables: [{ name: 'angka', value: '20', type: 'int', address: '0x100', changed: true }],
            output: [],
            note: 'Variabel angka dibuat di alamat 0x100 dengan nilai 20.',
          },
          {
            line: 6,
            variables: [
              { name: 'angka', value: '20', type: 'int', address: '0x100' },
              { name: 'ptr', value: '0x100 (→ angka)', type: 'int*', address: '0x104', changed: true },
            ],
            output: [],
            note: 'Pointer ptr menyimpan alamat milik angka (0x100).',
          },
          {
            line: 7,
            variables: [
              { name: 'angka', value: '20', type: 'int', address: '0x100' },
              { name: 'ptr', value: '0x100 (→ angka)', type: 'int*', address: '0x104' },
            ],
            output: ['20 | '],
            note: '*ptr membaca isi alamat 0x100, sehingga mencetak 20.',
          },
          {
            line: 1,
            variables: [
              { name: 'angka', value: '20', type: 'int', address: '0x100' },
              { name: 'ubahNilai::p', value: '0x100 (→ angka)', type: 'int*', changed: true },
            ],
            output: ['20 | '],
            note: 'ubahNilai(&angka) mengirim alamat 0x100 ke parameter p.',
          },
          {
            line: 2,
            variables: [
              { name: 'angka', value: '30', type: 'int', address: '0x100', changed: true },
              { name: 'ubahNilai::p', value: '0x100 (→ angka)', type: 'int*' },
            ],
            output: ['20 | '],
            note: '*p = *p + 10 mengubah nilai di alamat 0x100 dari 20 menjadi 30!',
          },
          {
            line: 9,
            variables: [
              { name: 'angka', value: '30', type: 'int', address: '0x100' },
              { name: 'ptr', value: '0x100 (→ angka)', type: 'int*', address: '0x104' },
            ],
            output: ['20 | 30'],
            note: 'Kembali ke main(), variabel asli angka kini bernilai 30.',
          },
        ],
      },
      {
        id: 'trace-pointer-2',
        title: 'Mengalihkan Arah Pointer ke Dua Variabel',
        description:
          'Amati perbedaan antara mengubah isi pointer (*p = ...) vs mengubah alamat tujuan pointer (p = &b).',
        language: 'c',
        question: 'Tebak nilai a dan b di akhir program!',
        expectedOutput: 'a = 50, b = 30',
        logicSummary:
          'Awalnya p menunjuk &a sehingga *p = 50 mengubah a menjadi 50. Lalu p dialihkan ke &b dan *p = 30 mengubah b menjadi 30.',
        lines: [
          'int a = 10, b = 20;',
          'int *p = &a;',
          '*p = 50;',
          'p = &b;',
          '*p = *p + 10;',
          'printf("a = %d, b = %d", a, b);',
        ],
        steps: [
          {
            line: 1,
            variables: [
              { name: 'a', value: '10', type: 'int', address: '0x100', changed: true },
              { name: 'b', value: '20', type: 'int', address: '0x104', changed: true },
            ],
            output: [],
            note: 'Dua variabel biasa dibuat di alamat 0x100 dan 0x104.',
          },
          {
            line: 2,
            variables: [
              { name: 'a', value: '10', type: 'int', address: '0x100' },
              { name: 'b', value: '20', type: 'int', address: '0x104' },
              { name: 'p', value: '0x100 (→ a)', type: 'int*', changed: true },
            ],
            output: [],
            note: 'p diarahkan ke alamat a (0x100).',
          },
          {
            line: 3,
            variables: [
              { name: 'a', value: '50', type: 'int', address: '0x100', changed: true },
              { name: 'b', value: '20', type: 'int', address: '0x104' },
              { name: 'p', value: '0x100 (→ a)', type: 'int*' },
            ],
            output: [],
            note: '*p = 50 mengubah isi 0x100 (variabel a) menjadi 50.',
          },
          {
            line: 4,
            variables: [
              { name: 'a', value: '50', type: 'int', address: '0x100' },
              { name: 'b', value: '20', type: 'int', address: '0x104' },
              { name: 'p', value: '0x104 (→ b)', type: 'int*', changed: true },
            ],
            output: [],
            note: 'p = &b mengalihkan pointer p agar sekarang menunjuk alamat b (0x104).',
          },
          {
            line: 5,
            variables: [
              { name: 'a', value: '50', type: 'int', address: '0x100' },
              { name: 'b', value: '30', type: 'int', address: '0x104', changed: true },
              { name: 'p', value: '0x104 (→ b)', type: 'int*' },
            ],
            output: [],
            note: '*p = *p + 10 menambah isi 0x104 (variabel b) dari 20 menjadi 30.',
          },
          {
            line: 6,
            variables: [
              { name: 'a', value: '50', type: 'int', address: '0x100' },
              { name: 'b', value: '30', type: 'int', address: '0x104' },
            ],
            output: ['a = 50, b = 30'],
            note: 'Mencetak hasil akhir a = 50 dan b = 30.',
          },
        ],
      },
      {
        id: 'trace-pointer-realworld',
        isRealWorld: true,
        title: 'Use Case Nyata: Tukar Peringkat Skor Pemain (Swap) + Bonus',
        description:
          'Program turnamen nyata menukar skor pemain A dan B memakai pointer (tukarSkor) lalu menambah bonus juara 1 (+10) via pass by reference.',
        language: 'c',
        question: 'Tebak nilai akhir skorA dan skorB yang dicetak oleh main()!',
        expectedOutput: 'Juara 1: 95 | Juara 2: 70',
        logicSummary:
          'Awalnya skorA = 70, skorB = 85. tukarSkor(&skorA, &skorB) menukar nilainya menjadi skorA = 85, skorB = 70. Kemudian tambahBonus(&skorA, 10) menaikkan skorA menjadi 95.',
        lines: [
          '#include <stdio.h>',
          'void tukarSkor(int *a, int *b) {',
          '  int temp = *a;',
          '  *a = *b;',
          '  *b = temp;',
          '}',
          'void tambahBonus(int *juara, int bonus) {',
          '  *juara = *juara + bonus;',
          '}',
          'int main() {',
          '  int skorA = 70, skorB = 85;',
          '  tukarSkor(&skorA, &skorB);',
          '  tambahBonus(&skorA, 10);',
          '  printf("Juara 1: %d | Juara 2: %d", skorA, skorB);',
          '  return 0;',
          '}',
        ],
        steps: [
          {
            line: 11,
            variables: [
              { name: 'skorA', value: '70', type: 'int', address: '0x100', changed: true },
              { name: 'skorB', value: '85', type: 'int', address: '0x104', changed: true },
            ],
            output: [],
            note: 'Dua skor pemain disiapkan di alamat 0x100 dan 0x104.',
          },
          {
            line: 12,
            variables: [
              { name: 'skorA', value: '70', type: 'int', address: '0x100' },
              { name: 'skorB', value: '85', type: 'int', address: '0x104' },
            ],
            output: [],
            note: 'Memanggil tukarSkor(&skorA, &skorB) agar skor terbesar pindah ke posisi A.',
          },
          {
            line: 3,
            variables: [
              { name: 'temp', value: '70', type: 'int', changed: true },
              { name: '*a (skorA)', value: '70', type: 'int', address: '0x100' },
              { name: '*b (skorB)', value: '85', type: 'int', address: '0x104' },
            ],
            output: [],
            note: 'temp menyimpan sementara nilai di alamat *a (70) agar tidak hilang saat ditimpa.',
          },
          {
            line: 4,
            variables: [
              { name: 'temp', value: '70', type: 'int' },
              { name: 'skorA (*a)', value: '85', type: 'int', address: '0x100', changed: true },
              { name: 'skorB (*b)', value: '85', type: 'int', address: '0x104' },
            ],
            output: [],
            note: '*a = *b menyalin nilai 85 ke alamat 0x100 (skorA).',
          },
          {
            line: 5,
            variables: [
              { name: 'skorA (*a)', value: '85', type: 'int', address: '0x100' },
              { name: 'skorB (*b)', value: '70', type: 'int', address: '0x104', changed: true },
            ],
            output: [],
            note: '*b = temp menyalin 70 ke alamat 0x104 (skorB). Kedua skor resmi bertukar!',
          },
          {
            line: 8,
            variables: [
              { name: 'skorA (*juara)', value: '95', type: 'int', address: '0x100', changed: true },
              { name: 'skorB', value: '70', type: 'int', address: '0x104' },
            ],
            output: [],
            note: 'tambahBonus(&skorA, 10) menambah nilai di alamat 0x100 menjadi 85 + 10 = 95.',
          },
          {
            line: 14,
            variables: [
              { name: 'skorA', value: '95', type: 'int', address: '0x100' },
              { name: 'skorB', value: '70', type: 'int', address: '0x104' },
            ],
            output: ['Juara 1: 95 | Juara 2: 70'],
            note: 'Mencetak peringkat akhir kedua pemain.',
          },
        ],
      },
    ],
    drills: [
      {
        id: 'drill-pointer-1',
        type: 'fill',
        levelLabel: 'Dasar',
        title: 'Menghubungkan Pointer & Mengubah Nilai',
        instruction:
          'Lengkapi operator & dan * agar ptr menunjuk ke angka dan mengubah nilainya menjadi 50.',
        segments: [
          { type: 'code', text: 'int angka = 20;\nint *ptr = ' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['&angka'],
            placeholder: 'alamat angka',
            widthCh: 10,
            hint: 'Gunakan operator alamat (&) pada angka.',
            explanation: '&angka mengambil alamat memori angka untuk disimpan di ptr.',
          },
          { type: 'code', text: ';\n' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['*ptr'],
            placeholder: 'dereference ptr',
            widthCh: 7,
            hint: 'Gunakan *ptr untuk mengubah nilai di alamat yang ditunjuk.',
            explanation: '*ptr = 50; langsung mengubah isi variabel angka menjadi 50.',
          },
          { type: 'code', text: ' = 50;' },
        ],
      },
      {
        id: 'drill-pointer-2',
        type: 'fill',
        levelLabel: 'Menengah',
        title: 'Pass by Reference pada Fungsi ubahNilai',
        instruction:
          'Lengkapi parameter pointer dan pemanggilan fungsi agar variabel asli di main() bertambah 10.',
        segments: [
          { type: 'code', text: 'void ubahNilai(int ' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['*p', '* p'],
            placeholder: 'param pointer',
            widthCh: 5,
            hint: 'Tambahkan * untuk menjadikan p sebagai pointer.',
            explanation: 'Parameter int *p menerima alamat memori dari main().',
          },
          { type: 'code', text: ') {\n  *p = *p + 10;\n}\n\nint main() {\n  int angka = 20;\n  ubahNilai(' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['&angka'],
            placeholder: 'kirim alamat',
            widthCh: 9,
            hint: 'Jangan kirim angka langsung; kirimkan alamatnya (&angka).',
            explanation: 'ubahNilai(&angka) mengirim alamat memori variabel angka.',
          },
          { type: 'code', text: ');\n  return 0;\n}' },
        ],
      },
      {
        id: 'drill-pointer-3',
        type: 'mcq',
        levelLabel: 'Jebakan Umum',
        title: 'Bahaya Wild / Uninitialized Pointer',
        instruction: 'Mengapa potongan kode ini sangat berbahaya dan bisa membuat program langsung crash?',
        code: 'int *ptr;\n*ptr = 10;',
        options: [
          { text: 'ptr belum diarahkan ke alamat variabel yang valid (ptr = &x) sebelum diisi via *ptr', isCorrect: true },
          { text: 'Pointer tidak boleh menyimpan nilai angka bulat 10', isCorrect: false },
          { text: 'Seharusnya ditulis int ptr = 10; tanpa bintang', isCorrect: false },
          { text: 'Harus memakai printf() sebelum mengisi *ptr', isCorrect: false },
        ],
        explanation:
          'Pointer yang belum diinisialisasi menunjuk alamat acak di memori (wild pointer). Mengisinya dengan *ptr = 10 menyebabkan crash.',
      },
      {
        id: 'drill-pointer-4',
        type: 'mcq',
        levelLabel: 'Jebakan Umum',
        title: 'Salah Kirim Argumen ke Fungsi Pointer',
        instruction: 'Apa kesalahan pada pemanggilan fungsi di main() berikut?',
        code: 'void bonus(int *p) { *p += 5; }\nint main() {\n  int skor = 80;\n  bonus(skor);\n}',
        options: [
          { text: 'Seharusnya memanggil bonus(&skor); bukan bonus(skor);', isCorrect: true },
          { text: 'Di dalam fungsi bonus harus ada return *p;', isCorrect: false },
          { text: 'Fungsi void tidak boleh menerima parameter pointer', isCorrect: false },
          { text: 'Tipe skor harus float', isCorrect: false },
        ],
        explanation:
          'Karena parameter fungsi adalah int *p (pointer), argumen yang dikirim wajib berupa alamat memori (&skor).',
      },
      {
        id: 'drill-pointer-5',
        type: 'fill',
        levelLabel: 'Sulit',
        title: 'Menukar Dua Nilai (Swap) Menggunakan Pointer',
        instruction: 'Lengkapi isi fungsi tukar() agar x dan y di main() benar-benar bertukar nilai.',
        segments: [
          { type: 'code', text: 'void tukar(int *a, int *b) {\n  int temp = *a;\n  *a = ' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['*b'],
            placeholder: 'isi b',
            widthCh: 5,
            hint: 'Ambil nilai di alamat b dengan *b.',
            explanation: '*a = *b menyalin nilai b ke alamat a.',
          },
          { type: 'code', text: ';\n  *b = temp;\n}\nint main() {\n  int x = 1, y = 2;\n  tukar(' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['&x, &y', '&x,&y'],
            placeholder: 'alamat x, y',
            widthCh: 10,
            hint: 'Kirimkan alamat x dan y.',
            explanation: 'tukar(&x, &y) mengirim kedua alamat ke pointer a dan b.',
          },
          { type: 'code', text: ');\n}' },
        ],
      },
      {
        id: 'drill-pointer-6',
        type: 'mcq',
        levelLabel: 'Tebak Output',
        title: 'Dua Pointer Menunjuk Variabel yang Sama',
        instruction: 'Berapa nilai akhir yang tercetak oleh printf?',
        code: 'int n = 4;\nint *p1 = &n;\nint *p2 = p1;\n*p2 = (*p1) * 5;\nprintf("%d", n);',
        options: [
          { text: '20', isCorrect: true },
          { text: '4', isCorrect: false },
          { text: '9', isCorrect: false },
          { text: 'Compile error', isCorrect: false },
        ],
        explanation:
          'p2 = p1 membuat keduanya menunjuk alamat n. (*p1) * 5 = 20 lalu disimpan ke *p2 sehingga n menjadi 20.',
      },
    ],
    challenge: {
      title: 'Proyek Mini Tahap 4: Update Nilai & Status via Pass by Reference',
      scenario:
        'Pada "Sistem Rekap Nilai Mahasiswa", gunakan fungsi dengan parameter pointer agar rata-rata dan status kelulusan mahasiswa bisa diperbarui langsung di fungsi.',
      checklist: [
        'Buat fungsi void prosesKelulusan(float *rata, char status[], float tambahan) untuk menambahkan bonus ke *rata (maks 100.0).',
        'Di dalam fungsi, perbarui string status menjadi "LULUS" jika *rata >= 60.0 atau "REMIDI" jika < 60.0 memakai strcpy().',
        'Panggil dari main() dengan mengirimkan alamat variabel rata-rata (&rataMhs).',
      ],
      solutionCode: `#include <stdio.h>
#include <string.h>

void prosesKelulusan(float *rata, char status[], float tambahan) {
    *rata = *rata + tambahan;
    if (*rata > 100.0f) *rata = 100.0f;

    if (*rata >= 60.0f) {
        strcpy(status, "LULUS");
    } else {
        strcpy(status, "REMIDI");
    }
}

int main() {
    float rataMhs = 58.0f;
    char status[10];
    prosesKelulusan(&rataMhs, status, 5.0f);
    printf("Rata-rata: %.1f | Status: %s\\n", rataMhs, status);
    return 0;
}`,
      solutionNotes:
        'Perhatikan cara memanggilnya: &rataMhs memakai &, sedangkan array status dikirim langsung karena nama array sudah berupa alamat.',
    },
  },
  {
    id: 'struct',
    number: 5,
    title: 'Struct (Tipe Data Bentukan)',
    shortTitle: 'Struct',
    subtitle:
      'Mengelompokkan berbagai tipe data dalam satu wadah logis, Array of Struct, serta operator . vs ->.',
    iconName: 'Boxes',
    estimatedTime: '15 menit',
    conceptSummary: {
      overview:
        'struct mengelompokkan beberapa variabel dengan tipe data yang berbeda ke dalam satu wadah logis (misal nim, nama, nilai). Dapat dikombinasikan menjadi Array of Struct untuk menyimpan banyak record. Akses struct biasa memakai titik (.), sedangkan lewat pointer struct memakai panah (->).',
      keyPoints: [
        {
          title: 'Definisi struct Mahasiswa & Array of Struct',
          code: 'struct Mahasiswa {\n    char nim[15];\n    char nama[50];\n    float nilai;\n};\nstruct Mahasiswa mhs[2];',
          explanation:
            'Definisi struct wajib diakhiri titik koma (;). Variabel mhs[2] menampung 2 record mahasiswa.',
        },
        {
          title: 'Mengisi Field & Akses Titik (.) vs Panah (->)',
          code: 'strcpy(mhs[0].nim, "2406123456");\nstrcpy(mhs[0].nama, "Raka");\nmhs[0].nilai = 88.5;\n\nstruct Mahasiswa *ptrMhs = &mhs[0];\nprintf("%s - %.1f\\n", ptrMhs->nama, ptrMhs->nilai);',
          explanation:
            'Field string diisi memakai strcpy(), angka memakai mhs[0].nilai, dan akses via pointer ptrMhs memakai operator panah (->).',
        },
      ],
      functionBreakdown: [
        {
          signature: 'struct Mahasiswa { ... };',
          purpose:
            'Membuat tipe data bentukan baru yang membungkus nim, nama, dan nilai menjadi satu kesatuan objek.',
          parameters: 'Daftar field di dalam blok {} (harus ditutup tanda titik koma ;).',
          returnValue: 'Blueprint tipe data struct Mahasiswa siap dideklarasikan sebagai variabel atau array.',
          example: 'struct Mahasiswa mhs[2]; // Membuat 2 slot mahasiswa',
        },
        {
          signature: 'mhs[0].nilai (Operator Titik .)',
          purpose:
            'Mengakses field dari variabel struct non-pointer (langsung). Termasuk elemen array of struct seperti mhs[0].',
          parameters: 'Variabel struct di kiri, nama field di kanan tanda titik.',
          returnValue: 'Langsung merujuk ke field milik elemen tersebut.',
          example: 'strcpy(mhs[0].nama, "Raka"); mhs[0].nilai = 88.5;',
        },
        {
          signature: 'ptrMhs->nilai (Operator Panah ->)',
          purpose:
            'Mengakses field dari sebuah pointer yang menunjuk ke struct (struct Mahasiswa *ptrMhs = &mhs[0];).',
          parameters: 'Pointer struct di kiri, nama field di kanan tanda panah ->.',
          returnValue: 'Merujuk ke field objek struct yang ditunjuk pointer.',
          example: 'printf("%s - %.1f\\n", ptrMhs->nama, ptrMhs->nilai);',
        },
      ],
      commonMistakes: [
        {
          title: '1. Lupa Titik Koma (;) Setelah } Struct',
          wrongCode: 'struct Mahasiswa {\n  char nama[50];\n} // ERROR saat compile! Kurang ;',
          rightCode: 'struct Mahasiswa {\n  char nama[50];\n}; // BENAR!',
          explanation:
            'Berbeda dengan fungsi atau loop, blok definisi struct di Bahasa C wajib ditutup dengan titik koma (;).',
        },
        {
          title: '2. Salah Operator Akses (. vs ->)',
          wrongCode: 'struct Mahasiswa *ptrMhs = &mhs[0];\nptrMhs.nilai = 90; // SALAH! ptrMhs adalah pointer',
          rightCode: 'struct Mahasiswa *ptrMhs = &mhs[0];\nptrMhs->nilai = 90; // BENAR! Pointer pakai ->',
          explanation:
            'Pakai titik (.) untuk variabel struct biasa (mhs[0].nilai), dan pakai panah (->) untuk pointer ke struct (ptrMhs->nilai).',
        },
        {
          title: '3. Mengisi Field String di Struct Pakai =',
          wrongCode: 'mhs[0].nama = "Raka"; // SALAH! Array char tidak bisa pakai =',
          rightCode: 'strcpy(mhs[0].nama, "Raka"); // BENAR! Pakai strcpy',
          explanation:
            'Mengisi string ke field struct wajib memakai fungsi strcpy() dari <string.h>.',
        },
      ],
    },
    tracingCases: [
      {
        id: 'trace-struct-1',
        title: 'Array of Struct & Akses Pointer (->)',
        description:
          'Ikuti contoh resmi di materi: mengisi mhs[0] dengan strcpy dan titik (.), lalu membaca dan mengubahnya lewat ptrMhs->.',
        language: 'c',
        question: 'Tebak output akhir yang dicetak untuk nama dan nilai mhs[0]!',
        expectedOutput: 'Raka - 92.5',
        logicSummary:
          'mhs[0].nilai awalnya 88.5. Karena ptrMhs = &mhs[0], perintah ptrMhs->nilai = 92.5 langsung memperbarui nilai di mhs[0].',
        lines: [
          'struct Mahasiswa { char nim[15]; char nama[50]; float nilai; };',
          'struct Mahasiswa mhs[2];',
          'strcpy(mhs[0].nim, "2406123456");',
          'strcpy(mhs[0].nama, "Raka");',
          'mhs[0].nilai = 88.5;',
          'struct Mahasiswa *ptrMhs = &mhs[0];',
          'ptrMhs->nilai = 92.5;',
          'printf("%s - %.1f", mhs[0].nama, mhs[0].nilai);',
        ],
        steps: [
          {
            line: 1,
            variables: [{ name: 'struct Mahasiswa', value: '(blueprint)', type: 'definisi', changed: true }],
            output: [],
            note: 'Cetakan struct Mahasiswa dibuat dan ditutup titik koma (;).',
          },
          {
            line: 2,
            variables: [{ name: 'mhs[0..1]', value: 'Array 2 record', type: 'struct[2]', changed: true }],
            output: [],
            note: 'Array of struct mhs[2] disiapkan di memori (mhs[0] di 0x200).',
          },
          {
            line: 3,
            variables: [{ name: 'mhs[0].nim', value: '"2406123456"', type: 'char[15]', changed: true }],
            output: [],
            note: 'strcpy mengisi field nim pada mhs[0].',
          },
          {
            line: 4,
            variables: [{ name: 'mhs[0].nama', value: '"Raka"', type: 'char[50]', changed: true }],
            output: [],
            note: 'strcpy mengisi field nama pada mhs[0].',
          },
          {
            line: 5,
            variables: [{ name: 'mhs[0].nilai', value: '88.5', type: 'float', changed: true }],
            output: [],
            note: 'mhs[0].nilai diisi 88.5 memakai operator titik (.).',
          },
          {
            line: 6,
            variables: [
              { name: 'mhs[0].nilai', value: '88.5', type: 'float' },
              { name: 'ptrMhs', value: '0x200 (→ mhs[0])', type: 'struct Mahasiswa*', changed: true },
            ],
            output: [],
            note: 'Pointer ptrMhs menunjuk ke alamat mhs[0].',
          },
          {
            line: 7,
            variables: [
              { name: 'mhs[0].nilai', value: '92.5', type: 'float', changed: true },
              { name: 'ptrMhs', value: '0x200 (→ mhs[0])', type: 'struct Mahasiswa*' },
            ],
            output: [],
            note: 'ptrMhs->nilai = 92.5 mengubah field nilai milik mhs[0] menjadi 92.5!',
          },
          {
            line: 8,
            variables: [
              { name: 'mhs[0].nama', value: '"Raka"', type: 'char[50]' },
              { name: 'mhs[0].nilai', value: '92.5', type: 'float' },
            ],
            output: ['Raka - 92.5'],
            note: 'Mencetak Raka - 92.5.',
          },
        ],
      },
      {
        id: 'trace-struct-2',
        title: 'Pass by Value vs Pass by Reference pada Struct',
        description:
          'Bandingkan fungsi yang menerima struct biasa (salinan) vs pointer struct (*p).',
        language: 'c',
        question: 'Tebak nilai akhir m1.nilai yang dicetak!',
        expectedOutput: 'Nilai akhir: 95.0',
        logicSummary:
          'ubahBiasa(m1) hanya mengubah salinan (nilai tetap 70.0). Baru setelah ubahRef(&m1) dipanggil memakai pointer p->nilai, m1.nilai berubah menjadi 95.0.',
        lines: [
          'struct Mahasiswa { char nama[50]; float nilai; };',
          'void ubahBiasa(struct Mahasiswa m) { m.nilai = 100.0; }',
          'void ubahRef(struct Mahasiswa *p) { p->nilai = 95.0; }',
          'int main() {',
          '  struct Mahasiswa m1 = {"Budi", 70.0};',
          '  ubahBiasa(m1);',
          '  ubahRef(&m1);',
          '  printf("Nilai akhir: %.1f", m1.nilai);',
          '}',
        ],
        steps: [
          {
            line: 5,
            variables: [{ name: 'm1', value: '{"Budi", 70.0}', type: 'struct Mahasiswa', changed: true }],
            output: [],
            note: 'm1 dibuat dengan nama "Budi" dan nilai 70.0.',
          },
          {
            line: 6,
            variables: [{ name: 'm1', value: '{"Budi", 70.0}', type: 'struct Mahasiswa' }],
            output: [],
            note: 'ubahBiasa(m1) menyalin struct ke m; m.nilai = 100.0 tidak mengubah m1 di main().',
          },
          {
            line: 7,
            variables: [{ name: 'm1', value: '{"Budi", 95.0}', type: 'struct Mahasiswa', changed: true }],
            output: [],
            note: 'ubahRef(&m1) mengirim alamat m1, sehingga p->nilai = 95.0 mengubah m1.nilai asli!',
          },
          {
            line: 8,
            variables: [{ name: 'm1', value: '{"Budi", 95.0}', type: 'struct Mahasiswa' }],
            output: ['Nilai akhir: 95.0'],
            note: 'Mencetak Nilai akhir: 95.0.',
          },
        ],
      },
      {
        id: 'trace-struct-realworld',
        isRealWorld: true,
        title: 'Use Case Nyata: Struk Belanja Kasir (Array of Struct)',
        description:
          'Program kasir menyimpan daftar barang di Array of Struct keranjang[2], lalu memakai pointer struct *p untuk menghitung total bayar struk.',
        language: 'c',
        question: 'Tebak total tagihan struk belanja yang dicetak di akhir program!',
        expectedOutput: 'Total Struk: Rp 35000',
        logicSummary:
          'keranjang[0] ("Buku", qty=2, harga=10000) -> 20000. keranjang[1] ("Pulpen", qty=3, harga=5000) -> 15000. Total = 20000 + 15000 = 35000.',
        lines: [
          '#include <stdio.h>',
          '#include <string.h>',
          'struct Barang { char nama[30]; int qty; int harga; };',
          'int main() {',
          '  struct Barang keranjang[2];',
          '  strcpy(keranjang[0].nama, "Buku"); keranjang[0].qty = 2; keranjang[0].harga = 10000;',
          '  strcpy(keranjang[1].nama, "Pulpen"); keranjang[1].qty = 3; keranjang[1].harga = 5000;',
          '  int total = 0;',
          '  for (int i = 0; i < 2; i++) {',
          '    struct Barang *p = &keranjang[i];',
          '    total += p->qty * p->harga;',
          '  }',
          '  printf("Total Struk: Rp %d", total);',
          '  return 0;',
          '}',
        ],
        steps: [
          {
            line: 6,
            variables: [{ name: 'keranjang[0]', value: '{"Buku", qty:2, 10000}', type: 'struct Barang', changed: true }],
            output: [],
            note: 'Item pertama diisi memakai strcpy() dan operator titik (.).',
          },
          {
            line: 7,
            variables: [
              { name: 'keranjang[0]', value: '{"Buku", 2, 10000}', type: 'struct Barang' },
              { name: 'keranjang[1]', value: '{"Pulpen", qty:3, 5000}', type: 'struct Barang', changed: true },
            ],
            output: [],
            note: 'Item kedua diisi di keranjang[1].',
          },
          {
            line: 8,
            variables: [{ name: 'total', value: '0', type: 'int', changed: true }],
            output: [],
            note: 'total belanja diinisialisasi ke 0.',
          },
          {
            line: 10,
            variables: [
              { name: 'i', value: '0', type: 'int', changed: true },
              { name: 'p', value: '→ keranjang[0]', type: 'struct Barang*', changed: true },
              { name: 'total', value: '0', type: 'int' },
            ],
            output: [],
            note: 'Iterasi i = 0: pointer p menunjuk &keranjang[0].',
          },
          {
            line: 11,
            variables: [
              { name: 'i', value: '0', type: 'int' },
              { name: 'total', value: '20000', type: 'int', changed: true },
            ],
            output: [],
            note: 'p->qty * p->harga = 2 * 10000 = 20000 ditambahkan ke total.',
          },
          {
            line: 10,
            variables: [
              { name: 'i', value: '1', type: 'int', changed: true },
              { name: 'p', value: '→ keranjang[1]', type: 'struct Barang*', changed: true },
              { name: 'total', value: '20000', type: 'int' },
            ],
            output: [],
            note: 'Iterasi i = 1: pointer p menunjuk &keranjang[1].',
          },
          {
            line: 11,
            variables: [
              { name: 'i', value: '1', type: 'int' },
              { name: 'total', value: '35000', type: 'int', changed: true },
            ],
            output: [],
            note: 'p->qty * p->harga = 3 * 5000 = 15000. total menjadi 35000.',
          },
          {
            line: 13,
            variables: [{ name: 'total', value: '35000', type: 'int' }],
            output: ['Total Struk: Rp 35000'],
            note: 'Mencetak total pembayaran struk kasir.',
          },
        ],
      },
    ],
    drills: [
      {
        id: 'drill-struct-1',
        type: 'fill',
        levelLabel: 'Dasar',
        title: 'Mengisi Array of Struct & Akses Pointer',
        instruction:
          'Lengkapi strcpy untuk nama mahasiswa, dan operator panah (->) untuk pointer struct.',
        segments: [
          { type: 'code', text: 'struct Mahasiswa mhs[2];\n' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['strcpy(mhs[0].nama, "Raka")', 'strcpy(mhs[0].nama,"Raka")'],
            placeholder: 'isi nama mhs[0]',
            widthCh: 27,
            hint: 'Gunakan strcpy pada mhs[0].nama.',
            explanation: 'String di dalam struct wajib diisi memakai strcpy(mhs[0].nama, "Raka").',
          },
          { type: 'code', text: ';\nmhs[0].nilai = 88.5;\nstruct Mahasiswa *ptrMhs = &mhs[0];\nprintf("%s - %.1f", ' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['ptrMhs->nama'],
            placeholder: 'nama via pointer',
            widthCh: 14,
            hint: 'Akses nama melalui pointer ptrMhs memakai ->.',
            explanation: 'Karena ptrMhs adalah pointer, gunakan ptrMhs->nama.',
          },
          { type: 'code', text: ', ptrMhs->nilai);' },
        ],
      },
      {
        id: 'drill-struct-2',
        type: 'fill',
        levelLabel: 'Menengah',
        title: 'Definisi Struct & Penutup Titik Koma',
        instruction: 'Lengkapi definisi struct Mahasiswa beserta penutup sintaks yang wajib ada.',
        segments: [
          { type: 'code', text: '' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['struct'],
            placeholder: 'kata kunci',
            widthCh: 8,
            hint: 'Kata kunci C untuk tipe data bentukan.',
            explanation: 'struct dipakai untuk mengelompokkan beberapa tipe data.',
          },
          { type: 'code', text: ' Mahasiswa {\n  char nim[15];\n  char nama[50];\n  float nilai;\n' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['};'],
            placeholder: 'tutup struct',
            widthCh: 5,
            hint: 'Jangan lupa tanda titik koma setelah kurung kurawal tutup.',
            explanation: 'Definisi struct wajib diakhiri dengan };.',
          },
        ],
      },
      {
        id: 'drill-struct-3',
        type: 'mcq',
        levelLabel: 'Jebakan Umum',
        title: 'Salah Operator Akses pada Pointer Struct',
        instruction: 'Mengapa baris terakhir pada potongan kode berikut menghasilkan compile error?',
        code: 'struct Mahasiswa *ptrMhs = &mhs[0];\nptrMhs.nilai = 90.0;',
        options: [
          { text: 'ptrMhs adalah pointer ke struct sehingga wajib memakai panah (ptrMhs->nilai), bukan titik', isCorrect: true },
          { text: 'Field nilai bertipe float tidak boleh diisi 90.0', isCorrect: false },
          { text: 'mhs[0] tidak boleh diambil alamatnya memakai &', isCorrect: false },
          { text: 'Harus memakai strcpy untuk mengisi float', isCorrect: false },
        ],
        explanation: 'Pointer ke struct wajib menggunakan operator -> (panah), bukan . (titik).',
      },
      {
        id: 'drill-struct-4',
        type: 'mcq',
        levelLabel: 'Jebakan Umum',
        title: 'Mengisi Field Nama di Struct dengan =',
        instruction: 'Manakah cara yang BENAR untuk mengisi nama "Raka" ke dalam struct Mahasiswa mhs[0]?',
        code: 'struct Mahasiswa mhs[2];',
        options: [
          { text: 'strcpy(mhs[0].nama, "Raka");', isCorrect: true },
          { text: 'mhs[0].nama = "Raka";', isCorrect: false },
          { text: 'mhs[0]->nama = "Raka";', isCorrect: false },
          { text: 'strcmp(mhs[0].nama, "Raka");', isCorrect: false },
        ],
        explanation:
          'mhs[0] adalah struct biasa (pakai titik .) dan nama adalah array char (wajib strcpy, bukan =).',
      },
      {
        id: 'drill-struct-5',
        type: 'mcq',
        levelLabel: 'Tebak Output',
        title: 'Pass by Value pada Struct',
        instruction: 'Berapa nilai yang dicetak oleh printf di main()?',
        code: 'struct Mhs { int skor; };\nvoid reset(struct Mhs x) { x.skor = 0; }\nint main() {\n  struct Mhs a = {85};\n  reset(a);\n  printf("%d", a.skor);\n}',
        options: [
          { text: '85', isCorrect: true },
          { text: '0', isCorrect: false },
          { text: 'Error compile', isCorrect: false },
          { text: 'Nilai sampah', isCorrect: false },
        ],
        explanation:
          'Fungsi reset(struct Mhs x) menerima salinan struct (pass-by-value), sehingga a.skor di main() tetap 85.',
      },
      {
        id: 'drill-struct-6',
        type: 'fill',
        levelLabel: 'Menengah',
        title: 'Fungsi Menerima Pointer Struct',
        instruction: 'Lengkapi fungsi cetakMhs yang menerima pointer struct Mahasiswa *p.',
        segments: [
          { type: 'code', text: 'void cetakMhs(struct Mahasiswa *p) {\n  printf("%s: %.1f\\n", ' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['p->nama, p->nilai', 'p->nama,p->nilai'],
            placeholder: 'akses nama dan nilai',
            widthCh: 20,
            hint: 'Gunakan p->nama dan p->nilai.',
            explanation: 'Karena p bertipe struct Mahasiswa*, kedua field diakses memakai ->.',
          },
          { type: 'code', text: ');\n}' },
        ],
      },
    ],
    challenge: {
      title: 'Proyek Mini Tahap 5: Array of Struct Mahasiswa',
      scenario:
        'Gabungkan struct Mahasiswa (nim, nama, array nilai 3 matkul, rata-rata) dan Array of Struct untuk menampung daftar mahasiswa pada "Sistem Rekap Nilai Mahasiswa".',
      checklist: [
        'Buat struct Mahasiswa { char nim[15]; char nama[50]; int nilai[3]; float rata; }; (jangan lupa ;).',
        'Buat array struct Mahasiswa daftar[3]; dan isi data memakai strcpy() untuk nim dan nama.',
        'Buat fungsi void tampil(struct Mahasiswa *p) menggunakan operator panah (->) untuk mencetak data mahasiswa.',
      ],
      solutionCode: `#include <stdio.h>
#include <string.h>

struct Mahasiswa {
    char nim[15];
    char nama[50];
    int nilai[3];
    float rata;
};

void tampil(struct Mahasiswa *p) {
    printf("%s | %-12s | Rata: %.2f\\n", p->nim, p->nama, p->rata);
}

int main() {
    struct Mahasiswa daftar[2];
    strcpy(daftar[0].nim, "2406123456");
    strcpy(daftar[0].nama, "Raka");
    daftar[0].nilai[0] = 85; daftar[0].nilai[1] = 90; daftar[0].nilai[2] = 90;
    daftar[0].rata = (85 + 90 + 90) / 3.0f;

    strcpy(daftar[1].nim, "2406123457");
    strcpy(daftar[1].nama, "Budi");
    daftar[1].nilai[0] = 75; daftar[1].nilai[1] = 80; daftar[1].nilai[2] = 85;
    daftar[1].rata = (75 + 80 + 85) / 3.0f;

    for (int i = 0; i < 2; i++) {
        tampil(&daftar[i]);
    }
    return 0;
}`,
      solutionNotes:
        'Ingat tiga hal: tutup struct dengan };, isi string dengan strcpy(), dan pakai -> saat mengakses lewat pointer.',
    },
  },
  {
    id: 'file-handling',
    number: 6,
    title: 'File Handling (I/O File Eksternal)',
    shortTitle: 'File Handling',
    subtitle:
      'Menyimpan & membaca data permanen dengan siklus fopen -> fprintf/fscanf/fgets -> fclose.',
    iconName: 'FileText',
    estimatedTime: '15 menit',
    conceptSummary: {
      overview:
        'File Handling menyimpan data secara permanen ke file eksternal (.txt) agar tidak hilang saat program ditutup. Siklus wajibnya adalah 3 langkah: Buka file (fopen) -> Baca/Tulis (fscanf/fgets/fprintf) -> Tutup file (fclose).',
      pythonNote:
        'Catatan Python: Menggunakan with open("rekap_nilai.txt", "r") as f: yang otomatis menutup file.',
      keyPoints: [
        {
          title: 'Menulis ke File ("w" atau "a")',
          code: 'FILE *fp;\nfp = fopen("rekap_nilai.txt", "w");\nif (fp != NULL) {\n    fprintf(fp, "Raka 88.5\\n");\n    fclose(fp);\n}',
          explanation:
            'Mode "w" membuat file baru atau menimpa isi lama. Mode "a" menambah di baris akhir tanpa menghapus isi lama.',
        },
        {
          title: 'Membaca dari File ("r") dengan Cek NULL',
          code: 'char nama[50]; float nilai;\nfp = fopen("rekap_nilai.txt", "r");\nif (fp != NULL) {\n    while (fscanf(fp, "%s %f", nama, &nilai) != EOF) {\n        printf("Nama: %s | Nilai: %.1f\\n", nama, nilai);\n    }\n    fclose(fp);\n}',
          explanation:
            'Mode "r" mengembalikan NULL jika file belum ada, sehingga wajib dicek if (fp != NULL) sebelum membaca dengan fscanf() sampai EOF.',
        },
      ],
      functionBreakdown: [
        {
          signature: 'fopen("rekap_nilai.txt", mode)',
          purpose:
            'Membuka file eksternal sesuai mode: "r" (Read), "w" (Write/timpa), atau "a" (Append/tambah di akhir).',
          parameters: 'Argumen 1: nama file. Argumen 2: mode akses ("r", "w", atau "a").',
          returnValue: 'Pointer FILE* jika sukses, atau NULL jika gagal (misal file belum ada pada mode "r").',
          example: 'FILE *fp = fopen("rekap_uas.txt", "w");',
        },
        {
          signature: 'fprintf(fp, "Raka 88.5\\n")',
          purpose:
            'Menulis data terformat ke dalam file yang sedang dibuka pada mode "w" atau "a".',
          parameters: 'fp (FILE*), string format, dan nilai/variabel yang ditulis.',
          returnValue: 'Jumlah karakter yang ditulis ke stream buffer.',
          example: 'fprintf(fp, "%s %.1f\\n", nama, nilai);',
        },
        {
          signature: 'fscanf(fp, "%s %f", nama, &nilai) / fgets()',
          purpose:
            'fscanf membaca data terformat kata-per-kata dari file hingga EOF; fgets membaca satu baris utuh termasuk spasi.',
          parameters: 'fp (FILE* mode "r"), format, dan alamat variabel tujuan (&nilai untuk angka).',
          returnValue: 'Jumlah item terbaca, atau EOF saat mencapai akhir file.',
          example: 'while (fscanf(fp, "%s %f", nama, &nilai) != EOF) { ... }',
        },
        {
          signature: 'fclose(fp)',
          purpose:
            'Mendorong sisa data di buffer memori agar tersimpan sempurna ke file di disk lalu menutup stream file.',
          parameters: 'fp: pointer FILE* yang terbuka.',
          returnValue: '0 jika file berhasil ditutup dengan aman.',
          example: 'fclose(fp);',
        },
      ],
      commonMistakes: [
        {
          title: '1. Tidak Mengecek fp == NULL Saat Mode "r"',
          wrongCode: 'fp = fopen("tidak_ada.txt", "r");\nfscanf(fp, "%s", nama); // CRASH jika file belum ada!',
          rightCode: 'fp = fopen("rekap_uas.txt", "r");\nif (fp == NULL) { printf("File tidak ada!"); return 1; }',
          explanation:
            'Jika file belum ada, fopen(..., "r") mengembalikan NULL. Selalu cek fp != NULL sebelum membaca.',
        },
        {
          title: '2. Salah Pilih Mode "w" vs "a"',
          wrongCode: 'for (int i = 0; i < 3; i++) {\n  fp = fopen("rekap_uas.txt", "w"); // Data i sebelumnya terhapus terus!\n}',
          rightCode: 'fp = fopen("rekap_uas.txt", "a"); // Mode "a" menambah tanpa menghapus isi lama',
          explanation:
            'Mode "w" selalu mengosongkan isi file lama setiap kali dibuka. Pakai "a" jika ingin menambah data baru.',
        },
        {
          title: '3. Lupa fclose(fp)',
          wrongCode: 'fp = fopen("rekap_uas.txt", "w");\nfprintf(fp, "Raka 88.5\\n");\n// Tidak ada fclose(fp)!',
          rightCode: 'fp = fopen("rekap_uas.txt", "w");\nfprintf(fp, "Raka 88.5\\n");\nfclose(fp); // Data tersimpan sempurna',
          explanation:
            'Tanpa fclose(fp), data di buffer berisiko tidak tertulis sempurna ke dalam file.',
        },
      ],
    },
    tracingCases: [
      {
        id: 'trace-file-1',
        title: 'Menulis ("w") dan Menambah ("a") ke rekap_uas.txt',
        description:
          'Ikuti perubahan isi buffer memori dan isi file rekap_uas.txt saat mode "w" lalu "a" dijalankan.',
        language: 'c',
        question: 'Tebak isi akhir file rekap_uas.txt dan output di konsol!',
        expectedOutput: 'Tersimpan!',
        logicSummary:
          'Mode "w" menulis "Raka 88.5\\n" lalu ditutup fclose(fp). Mode "a" menambahkan "Budi 80.0\\n" di baris kedua tanpa menghapus Raka.',
        lines: [
          'FILE *fp = fopen("rekap_uas.txt", "w");',
          'fprintf(fp, "Raka 88.5\\n");',
          'fclose(fp);',
          'fp = fopen("rekap_uas.txt", "a");',
          'fprintf(fp, "Budi 80.0\\n");',
          'fclose(fp);',
          'printf("Tersimpan!");',
        ],
        steps: [
          {
            line: 1,
            variables: [
              { name: 'fp', value: '0xF01 (mode: w)', type: 'FILE*', changed: true },
              { name: 'rekap_uas.txt', value: '"" (kosong)', type: 'File Disk', changed: true },
            ],
            output: [],
            note: 'Membuka rekap_uas.txt mode "w" (isi lama dihapus/file baru dibuat).',
          },
          {
            line: 2,
            variables: [
              { name: 'fp', value: '0xF01 (mode: w)', type: 'FILE*' },
              { name: 'rekap_uas.txt', value: '"Raka 88.5\\n"', type: 'File Disk', changed: true },
            ],
            output: [],
            note: 'fprintf menulis "Raka 88.5" ke buffer file.',
          },
          {
            line: 3,
            variables: [
              { name: 'fp', value: '(ditutup)', type: 'FILE*', changed: true },
              { name: 'rekap_uas.txt', value: '"Raka 88.5\\n"', type: 'File Disk' },
            ],
            output: [],
            note: 'fclose(fp) menyimpan data secara permanen ke disk.',
          },
          {
            line: 4,
            variables: [
              { name: 'fp', value: '0xF02 (mode: a)', type: 'FILE*', changed: true },
              { name: 'rekap_uas.txt', value: '"Raka 88.5\\n"', type: 'File Disk' },
            ],
            output: [],
            note: 'Membuka lagi dengan mode "a" (Append); data Raka tetap aman.',
          },
          {
            line: 5,
            variables: [
              { name: 'fp', value: '0xF02 (mode: a)', type: 'FILE*' },
              { name: 'rekap_uas.txt', value: '"Raka 88.5\\nBudi 80.0\\n"', type: 'File Disk', changed: true },
            ],
            output: [],
            note: 'fprintf menambahkan "Budi 80.0" di baris berikutnya.',
          },
          {
            line: 6,
            variables: [
              { name: 'fp', value: '(ditutup)', type: 'FILE*', changed: true },
              { name: 'rekap_uas.txt', value: '"Raka 88.5\\nBudi 80.0\\n"', type: 'File Disk' },
            ],
            output: [],
            note: 'fclose(fp) menutup stream dengan aman.',
          },
          {
            line: 7,
            variables: [{ name: 'rekap_uas.txt', value: '"Raka 88.5\\nBudi 80.0\\n"', type: 'File Disk' }],
            output: ['Tersimpan!'],
            note: 'Program selesai.',
          },
        ],
      },
      {
        id: 'trace-file-2',
        title: 'Membaca rekap_nilai.txt dengan Cek fp != NULL & EOF',
        description:
          'Ikuti loop while(fscanf(...) != EOF) membaca isi file baris demi baris.',
        language: 'c',
        question: 'Tebak output yang dicetak jika file berisi "Raka 88.5"!',
        expectedOutput: 'Nama: Raka | Nilai: 88.5',
        logicSummary:
          'fopen("r") berhasil sehingga fp != NULL. fscanf membaca "Raka" ke nama dan 88.5 ke nilai, mencetaknya, lalu putaran berikutnya mencapai EOF dan menutup file.',
        lines: [
          'char nama[50]; float nilai;',
          'FILE *fp = fopen("rekap_nilai.txt", "r");',
          'if (fp != NULL) {',
          '  while (fscanf(fp, "%s %f", nama, &nilai) != EOF) {',
          '    printf("Nama: %s | Nilai: %.1f", nama, nilai);',
          '  }',
          '  fclose(fp);',
          '}',
        ],
        steps: [
          {
            line: 2,
            variables: [{ name: 'fp', value: '0xF03 (mode: r)', type: 'FILE*', changed: true }],
            output: [],
            note: 'File rekap_nilai.txt ada di disk, sehingga fopen mengembalikan pointer valid.',
          },
          {
            line: 3,
            variables: [{ name: 'fp != NULL', value: 'BENAR', type: 'kondisi', changed: true }],
            output: [],
            note: 'Pengecekan NULL mencegah program crash.',
          },
          {
            line: 4,
            variables: [
              { name: 'nama', value: '"Raka"', type: 'char[50]', changed: true },
              { name: 'nilai', value: '88.5', type: 'float', changed: true },
            ],
            output: [],
            note: 'fscanf membaca 1 pasang nama & nilai (tidak sama dengan EOF).',
          },
          {
            line: 5,
            variables: [
              { name: 'nama', value: '"Raka"', type: 'char[50]' },
              { name: 'nilai', value: '88.5', type: 'float' },
            ],
            output: ['Nama: Raka | Nilai: 88.5'],
            note: 'Mencetak data mahasiswa yang berhasil dibaca.',
          },
          {
            line: 7,
            variables: [{ name: 'fp', value: '(ditutup)', type: 'FILE*', changed: true }],
            output: ['Nama: Raka | Nilai: 88.5'],
            note: 'Iterasi berikutnya bertemu EOF, loop selesai, lalu fclose(fp) dipanggil.',
          },
        ],
      },
      {
        id: 'trace-file-realworld',
        isRealWorld: true,
        title: 'Use Case Nyata: Simpan & Hitung Rata-Rata Kelas dari rekap_uas.txt',
        description:
          'Program lengkap menulis 2 data mahasiswa ke rekap_uas.txt, membukanya kembali dengan mode "r" (cek NULL), lalu menghitung rata-rata seluruh kelas.',
        language: 'c',
        question: 'Tebak rata-rata kelas yang dicetak setelah seluruh baris rekap_uas.txt dibaca!',
        expectedOutput: 'Rata Kelas (2 mhs): 85.0',
        logicSummary:
          'Program menulis "Raka 90.0" dan "Budi 80.0" ke rekap_uas.txt. Saat dibaca ulang memakai fscanf != EOF, sum = 170.0 dan count = 2, sehingga rata = 85.0.',
        lines: [
          '#include <stdio.h>',
          'int main() {',
          '  FILE *fp = fopen("rekap_uas.txt", "w");',
          '  if (fp != NULL) { fprintf(fp, "Raka 90.0\\nBudi 80.0\\n"); fclose(fp); }',
          '  fp = fopen("rekap_uas.txt", "r");',
          '  if (fp == NULL) return 1;',
          '  char nama[50]; float nilai, sum = 0; int count = 0;',
          '  while (fscanf(fp, "%s %f", nama, &nilai) != EOF) {',
          '    sum += nilai; count++;',
          '  }',
          '  fclose(fp);',
          '  printf("Rata Kelas (%d mhs): %.1f", count, sum / count);',
          '  return 0;',
          '}',
        ],
        steps: [
          {
            line: 3,
            variables: [{ name: 'fp', value: '0xF01 (mode: w)', type: 'FILE*', changed: true }],
            output: [],
            note: 'Membuka rekap_uas.txt mode "w" untuk membuat laporan baru.',
          },
          {
            line: 4,
            variables: [
              { name: 'rekap_uas.txt', value: '"Raka 90.0\\nBudi 80.0\\n"', type: 'File Disk', changed: true },
              { name: 'fp', value: '(ditutup)', type: 'FILE*' },
            ],
            output: [],
            note: 'Menulis 2 baris data lalu menutup file dengan fclose(fp).',
          },
          {
            line: 5,
            variables: [{ name: 'fp', value: '0xF02 (mode: r)', type: 'FILE*', changed: true }],
            output: [],
            note: 'Membuka ulang rekap_uas.txt dengan mode "r" untuk dibaca.',
          },
          {
            line: 6,
            variables: [{ name: 'fp == NULL', value: 'SALAH (file ada)', type: 'kondisi' }],
            output: [],
            note: 'Pengecekan keamanan lulus; file aman dibaca.',
          },
          {
            line: 8,
            variables: [
              { name: 'nama', value: '"Raka"', type: 'char[50]', changed: true },
              { name: 'nilai', value: '90.0', type: 'float', changed: true },
            ],
            output: [],
            note: 'Pembacaan pertama fscanf membaca "Raka" dan 90.0.',
          },
          {
            line: 9,
            variables: [
              { name: 'sum', value: '90.0', type: 'float', changed: true },
              { name: 'count', value: '1', type: 'int', changed: true },
            ],
            output: [],
            note: 'sum bertambah menjadi 90.0 dan count menjadi 1.',
          },
          {
            line: 8,
            variables: [
              { name: 'nama', value: '"Budi"', type: 'char[50]', changed: true },
              { name: 'nilai', value: '80.0', type: 'float', changed: true },
            ],
            output: [],
            note: 'Pembacaan kedua fscanf membaca "Budi" dan 80.0.',
          },
          {
            line: 9,
            variables: [
              { name: 'sum', value: '170.0', type: 'float', changed: true },
              { name: 'count', value: '2', type: 'int', changed: true },
            ],
            output: [],
            note: 'sum menjadi 170.0 dan count menjadi 2. Putaran berikutnya bertemu EOF.',
          },
          {
            line: 11,
            variables: [{ name: 'fp', value: '(ditutup)', type: 'FILE*', changed: true }],
            output: [],
            note: 'Menutup file dengan fclose(fp).',
          },
          {
            line: 12,
            variables: [
              { name: 'sum', value: '170.0', type: 'float' },
              { name: 'count', value: '2', type: 'int' },
            ],
            output: ['Rata Kelas (2 mhs): 85.0'],
            note: 'Mencetak hasil akhir rata-rata kelas dari data file disk.',
          },
        ],
      },
    ],
    drills: [
      {
        id: 'drill-file-1',
        type: 'fill',
        levelLabel: 'Dasar',
        title: 'Menambah Data Tanpa Menghapus Isi Lama',
        instruction: 'Lengkapi mode append, fungsi tulis file, dan penutup stream file.',
        segments: [
          { type: 'code', text: 'FILE *fp = fopen("rekap_uas.txt", "' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['a'],
            placeholder: 'mode',
            widthCh: 4,
            hint: 'Mode Append agar data lama tidak terhapus.',
            explanation: 'Mode "a" menambahkan data baru di baris paling akhir file.',
          },
          { type: 'code', text: '");\nif (fp != NULL) {\n  ' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['fprintf'],
            placeholder: 'fungsi tulis',
            widthCh: 9,
            hint: 'Fungsi cetak terformat ke file.',
            explanation: 'fprintf(fp, ...) menulis data ke file.',
          },
          { type: 'code', text: '(fp, "Raka 88.5\\n");\n  ' },
          {
            type: 'blank',
            id: 'b3',
            answers: ['fclose(fp)'],
            placeholder: 'tutup file',
            widthCh: 12,
            hint: 'Wajib tutup file agar tersimpan di disk.',
            explanation: 'fclose(fp) menyinkronkan buffer dan menutup file.',
          },
          { type: 'code', text: ';\n}' },
        ],
      },
      {
        id: 'drill-file-2',
        type: 'fill',
        levelLabel: 'Menengah',
        title: 'Membaca Data dengan Cek NULL & EOF',
        instruction: 'Lengkapi pengecekan NULL dan loop fscanf sampai EOF.',
        segments: [
          { type: 'code', text: 'char nama[50]; float nilai;\nFILE *fp = fopen("rekap_nilai.txt", "r");\nif (' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['fp != NULL', 'fp!=NULL'],
            placeholder: 'cek file ada',
            widthCh: 12,
            hint: 'Pastikan fp tidak sama dengan NULL.',
            explanation: 'Mengecek fp != NULL mencegah crash jika file belum ada.',
          },
          { type: 'code', text: ') {\n  while (' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['fscanf(fp, "%s %f", nama, &nilai)', 'fscanf(fp,"%s %f",nama,&nilai)'],
            placeholder: 'baca nama & nilai',
            widthCh: 33,
            hint: 'Gunakan fscanf(fp, "%s %f", nama, &nilai).',
            explanation: 'fscanf membaca string nama (tanpa &) dan float nilai (dengan &).',
          },
          { type: 'code', text: ' != EOF) {\n    printf("%s %.1f\\n", nama, nilai);\n  }\n  fclose(fp);\n}' },
        ],
      },
      {
        id: 'drill-file-3',
        type: 'mcq',
        levelLabel: 'Jebakan Umum',
        title: 'Salah Pakai Mode "w" di Dalam Loop',
        instruction: 'Jika loop berjalan 3 kali dan selalu memanggil fopen("rekap_uas.txt", "w"), apa isi akhir file tersebut?',
        code: 'for (int i = 1; i <= 3; i++) {\n  FILE *fp = fopen("rekap_uas.txt", "w");\n  fprintf(fp, "Data %d\\n", i);\n  fclose(fp);\n}',
        options: [
          { text: 'Hanya berisi "Data 3" karena mode "w" menimpa isi sebelumnya tiap kali dibuka', isCorrect: true },
          { text: 'Berisi Data 1, Data 2, dan Data 3', isCorrect: false },
          { text: 'File kosong karena dibuka 3 kali', isCorrect: false },
          { text: 'Terjadi compile error', isCorrect: false },
        ],
        explanation:
          'Mode "w" menghapus isi lama setiap kali fopen dipanggil. Untuk menambah di dalam loop, gunakan mode "a" atau buka "w" sekali di luar loop.',
      },
      {
        id: 'drill-file-4',
        type: 'mcq',
        levelLabel: 'Jebakan Umum',
        title: 'Membuka File yang Belum Ada dengan Mode "r"',
        instruction: 'Apa yang terjadi jika memanggil fopen("kosong.txt", "r") saat file belum ada, lalu langsung memanggil fscanf tanpa cek NULL?',
        code: 'FILE *fp = fopen("kosong.txt", "r");\nfscanf(fp, "%s", nama);',
        options: [
          { text: 'fopen mengembalikan NULL sehingga fscanf() akan crash', isCorrect: true },
          { text: 'C otomatis membuatkan file kosong.txt yang baru', isCorrect: false },
          { text: 'nama otomatis diisi kata "kosong"', isCorrect: false },
          { text: 'fscanf() mengembalikan 0 tanpa error', isCorrect: false },
        ],
        explanation: 'Mode "r" hanya membaca file yang sudah ada; jika tidak ada, fopen mengembalikan NULL.',
      },
      {
        id: 'drill-file-5',
        type: 'fill',
        levelLabel: 'Menengah',
        title: 'Membaca Satu Baris Kalimat dengan fgets()',
        instruction: 'Lengkapi pemanggilan fgets untuk membaca maksimal 99 karakter per baris dari fp.',
        segments: [
          { type: 'code', text: 'char baris[100];\nwhile (' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['fgets(baris, 100, fp)', 'fgets(baris, sizeof(baris), fp)'],
            placeholder: 'baca baris',
            widthCh: 23,
            hint: 'Format: fgets(buffer, ukuran, fp).',
            explanation: 'fgets membaca satu baris teks utuh termasuk spasi hingga \\n atau EOF.',
          },
          { type: 'code', text: ' != NULL) {\n  printf("%s", baris);\n}' },
        ],
      },
      {
        id: 'drill-file-6',
        type: 'mcq',
        levelLabel: 'Jebakan Umum',
        title: 'Dampak Lupa Memanggil fclose(fp)',
        instruction: 'Mengapa menutup file dengan fclose(fp) diwajibkan setelah selesai menulis?',
        code: 'FILE *fp = fopen("rekap_uas.txt", "w");\nfprintf(fp, "Raka 88.5\\n");\n// Lupa fclose(fp);',
        options: [
          { text: 'Agar data yang masih tertahan di buffer memori tersimpan sempurna ke file di disk', isCorrect: true },
          { text: 'Agar tipe variabel FILE* berubah menjadi integer', isCorrect: false },
          { text: 'Agar compiler menghapus file .txt setelah selesai', isCorrect: false },
          { text: 'Karena printf tidak bisa jalan sebelum fclose', isCorrect: false },
        ],
        explanation: 'fclose(fp) memastikan seluruh buffer ditulis ke disk secara utuh dan membebaskan file.',
      },
    ],
    challenge: {
      title: 'Proyek Mini Tahap 6: Simpan & Baca rekap_uas.txt',
      scenario:
        'Sesuai Studi Kasus Terpadu di silabus, simpan hasil rekap array of struct Mahasiswa ke file "rekap_uas.txt" lalu baca kembali isinya dari disk.',
      checklist: [
        'Buka "rekap_uas.txt" dengan mode "w" (atau "a"), cek fp != NULL, tulis seluruh mahasiswa via fprintf(), dan tutup dengan fclose(fp).',
        'Buka kembali "rekap_uas.txt" dengan mode "r", cek fp != NULL, lalu baca memakai while (fscanf(...) != EOF).',
        'Tutup file dengan fclose(fp) setelah selesai membaca.',
      ],
      solutionCode: `#include <stdio.h>
#include <string.h>

struct Mahasiswa {
    char nim[15];
    char nama[50];
    float rata;
};

int main() {
    struct Mahasiswa mhs[2] = {
        {"2406123456", "Raka", 88.5f},
        {"2406123457", "Budi", 79.0f}
    };

    // 1. Simpan ke rekap_uas.txt
    FILE *fp = fopen("rekap_uas.txt", "w");
    if (fp != NULL) {
        for (int i = 0; i < 2; i++) {
            fprintf(fp, "%s %s %.1f\\n", mhs[i].nim, mhs[i].nama, mhs[i].rata);
        }
        fclose(fp);
    }

    // 2. Baca kembali dari rekap_uas.txt
    char nim[15], nama[50];
    float rata;
    fp = fopen("rekap_uas.txt", "r");
    if (fp == NULL) {
        printf("File tidak ditemukan!\\n");
        return 1;
    }
    while (fscanf(fp, "%s %s %f", nim, nama, &rata) != EOF) {
        printf("NIM: %s | Nama: %s | Rata: %.1f\\n", nim, nama, rata);
    }
    fclose(fp);
    return 0;
}`,
      solutionNotes:
        'Selalu pastikan format fscanf() saat membaca persis sama dengan format fprintf() saat menulis.',
    },
  },
  {
    id: 'git',
    number: 7,
    title: 'Git & GitHub Dasar',
    shortTitle: 'Git & GitHub',
    subtitle:
      'Mengelola riwayat versi kode di Working Directory, Staging Area, Local Repo, dan GitHub Remote.',
    iconName: 'GitBranch',
    estimatedTime: '15 menit',
    conceptSummary: {
      overview:
        'Git adalah Version Control System (VCS) untuk mencatat riwayat perubahan kode dan kolaborasi. Perubahan bergerak melalui 3 area kerja lokal (Working Directory -> Staging Area -> Local Repository) hingga ke Remote Repository (GitHub).',
      keyPoints: [
        {
          title: 'Alur Simpan Kode ke GitHub',
          code: 'git init\ngit status\ngit add .\ngit commit -m "Pesan commit"\ngit push origin main',
          explanation:
            'git add memindahkan perubahan dari Working Directory ke Staging Area; git commit merekamnya di Local Repo; git push mengunggahnya ke GitHub.',
        },
        {
          title: 'Branching & Sinkronisasi Tim',
          code: 'git clone <url-repo>\ngit branch fitur-rekap\ngit checkout -b fitur-rekap\ngit pull origin main',
          explanation:
            'Gunakan branch baru (checkout -b) untuk fitur eksperimen agar branch main tetap stabil, dan git pull untuk mengambil update terbaru dari GitHub.',
        },
      ],
      functionBreakdown: [
        {
          signature: 'git init & git clone <url-repo>',
          purpose:
            'git init menginisialisasi folder proyek lokal baru menjadi repo Git; git clone menyalin repositori yang sudah ada di GitHub ke lokal.',
          parameters: 'git init tanpa argumen; git clone diikuti URL repositori GitHub.',
          returnValue: 'Folder proyek memiliki pelacakan riwayat Git (.git).',
          example: 'git init',
        },
        {
          signature: 'git status & git add <file | .>',
          purpose:
            'git status mengecek file untracked/modified/staged; git add memindahkan perubahan ke Staging Area sebelum di-commit.',
          parameters: 'Nama file spesifik atau titik (.) untuk semua perubahan.',
          returnValue: 'File siap dicatat dalam snapshot commit.',
          example: 'git add .',
        },
        {
          signature: 'git commit -m "Pesan commit"',
          purpose:
            'Menyimpan snapshot permanen dari Staging Area ke Local Repository dengan catatan deskriptif.',
          parameters: '-m diikuti pesan singkat dalam tanda kutip.',
          returnValue: 'Terbentuk commit ID baru di riwayat Local Repo.',
          example: 'git commit -m "Tambah fungsi hitungRata"',
        },
        {
          signature: 'git branch <nama> & git checkout -b <nama>',
          purpose:
            'git branch membuat cabang baru; git checkout -b membuat sekaligus langsung berpindah ke cabang tersebut.',
          parameters: 'Nama branch (misal fitur-ekspor).',
          returnValue: 'Pengembangan terisolasi tanpa menimpa kode stabil di main.',
          example: 'git checkout -b fitur-file',
        },
        {
          signature: 'git push origin <branch> vs git pull origin <branch>',
          purpose:
            'git push mengunggah commit lokal ke GitHub; git pull mengambil dan menggabungkan update terbaru dari GitHub ke lokal.',
          parameters: 'Remote origin dan nama branch tujuan/sumber.',
          returnValue: 'Sinkronisasi antara Local Repo dan GitHub Remote.',
          example: 'git push origin main',
        },
      ],
      commonMistakes: [
        {
          title: '1. Langsung git commit Tanpa git add',
          wrongCode: 'git commit -m "update" // Perubahan tidak tercatat karena belum di-stage!',
          rightCode: 'git add .\ngit commit -m "update"',
          explanation:
            'Perubahan baru/modifikasi di Working Directory harus masuk ke Staging Area (git add) sebelum di-commit.',
        },
        {
          title: '2. Tertukar Fungsi git push vs git pull',
          wrongCode: 'git push origin main // Salah jika niatnya mau MENGAMBIL update teman dari GitHub!',
          rightCode: 'git pull origin main // BENAR untuk mengambil & menggabungkan update dari GitHub',
          explanation:
            'push = kirim lokal ke GitHub; pull = tarik GitHub ke lokal.',
        },
        {
          title: '3. Bekerja Langsung di main Tanpa Branch',
          wrongCode: '# Mengedit fitur eksperimen langsung di branch main yang stabil',
          rightCode: 'git checkout -b fitur-pencarian // Aman di branch terpisah!',
          explanation:
            'Membuat branch terpisah melindungi kode stabil di main saat mencoba fitur baru.',
        },
      ],
    },
    tracingCases: [
      {
        id: 'trace-git-1',
        title: 'Alur Simpan Kode: Working Dir -> Staging -> Local Repo -> GitHub',
        description:
          'Ikuti perpindahan file rekap_uas.c melewati 4 area kerja Git.',
        language: 'bash',
        question: 'Tebak status akhir proyek setelah git push origin main dijalankan!',
        expectedOutput: 'Branch main | Remote synced',
        logicSummary:
          'git init memulai repo, git add memindah ke Staging Area, git commit menyimpan snapshot di Local Repo, dan git push mengunggah ke GitHub.',
        lines: [
          'git init',
          'git add rekap_uas.c',
          'git commit -m "Sistem rekap nilai"',
          'git push origin main',
        ],
        steps: [
          {
            line: 1,
            variables: [
              { name: 'Working Dir', value: 'rekap_uas.c (Untracked)', type: 'Area', changed: true },
              { name: 'Staging Area', value: '(kosong)', type: 'Area' },
              { name: 'Local Repo', value: '(kosong)', type: 'Area' },
              { name: 'GitHub Remote', value: '(kosong)', type: 'Remote' },
            ],
            output: ['Initialized empty Git repository'],
            note: 'git init mengaktifkan pelacakan Git di folder proyek.',
          },
          {
            line: 2,
            variables: [
              { name: 'Working Dir', value: 'clean', type: 'Area', changed: true },
              { name: 'Staging Area', value: 'rekap_uas.c (Staged)', type: 'Area', changed: true },
              { name: 'Local Repo', value: '(kosong)', type: 'Area' },
              { name: 'GitHub Remote', value: '(kosong)', type: 'Remote' },
            ],
            output: ['(rekap_uas.c masuk Staging Area)'],
            note: 'git add rekap_uas.c menandai file siap di-commit.',
          },
          {
            line: 3,
            variables: [
              { name: 'Staging Area', value: '(kosong)', type: 'Area', changed: true },
              { name: 'Local Repo', value: 'Commit #a1b2c3 ("Sistem rekap nilai")', type: 'Area', changed: true },
              { name: 'GitHub Remote', value: '(belum sinkron)', type: 'Remote' },
            ],
            output: ['[main a1b2c3] Sistem rekap nilai'],
            note: 'Snapshot tersimpan permanen di Local Repo.',
          },
          {
            line: 4,
            variables: [
              { name: 'Local Repo', value: 'Commit #a1b2c3 di main', type: 'Area' },
              { name: 'GitHub Remote', value: 'origin/main synced (#a1b2c3)', type: 'Remote', changed: true },
            ],
            output: ['Branch main | Remote synced'],
            note: 'git push origin main mengunggah commit lokal ke GitHub.',
          },
        ],
      },
      {
        id: 'trace-git-2',
        title: 'Pengembangan Fitur Aman Menggunakan Branch Baru',
        description:
          'Ikuti pembuatan branch fitur-file dengan git checkout -b agar branch main tidak terganggu.',
        language: 'bash',
        question: 'Tebak ke branch mana di GitHub commit baru ini dikirim!',
        expectedOutput: 'origin/fitur-file synced',
        logicSummary:
          'git checkout -b fitur-file membuat dan memindahkan posisi aktif ke fitur-file. Commit dan push berikutnya masuk ke origin/fitur-file, sedangkan main tetap aman.',
        lines: [
          'git checkout -b fitur-file',
          'git add .',
          'git commit -m "Tambah fitur ekspor txt"',
          'git push origin fitur-file',
        ],
        steps: [
          {
            line: 1,
            variables: [{ name: 'Active Branch', value: 'fitur-file', type: 'Branch', changed: true }],
            output: ["Switched to a new branch 'fitur-file'"],
            note: 'Membuat sekaligus pindah ke branch baru fitur-file.',
          },
          {
            line: 2,
            variables: [
              { name: 'Active Branch', value: 'fitur-file', type: 'Branch' },
              { name: 'Staging Area', value: 'Semua file terubah', type: 'Area', changed: true },
            ],
            output: ['(perubahan masuk Staging Area)'],
            note: 'git add . memasukkan semua perubahan ke Staging Area.',
          },
          {
            line: 3,
            variables: [
              { name: 'Active Branch', value: 'fitur-file', type: 'Branch' },
              { name: 'Local Repo', value: 'Commit di fitur-file', type: 'Area', changed: true },
            ],
            output: ['[fitur-file d4e5f6] Tambah fitur ekspor txt'],
            note: 'Commit tercatat khusus di branch fitur-file; branch main tetap bersih.',
          },
          {
            line: 4,
            variables: [
              { name: 'GitHub Remote', value: 'origin/fitur-file synced', type: 'Remote', changed: true },
            ],
            output: ['origin/fitur-file synced'],
            note: 'Commit dikirim ke branch fitur-file di GitHub.',
          },
        ],
      },
      {
        id: 'trace-git-realworld',
        isRealWorld: true,
        title: 'Use Case Nyata: Kolaborasi Tim Proyek UAS (Clone → Pull → Branch → Push)',
        description:
          'Alur kerja nyata mahasiswa saat bergabung ke repo tim di GitHub, mengambil kode terbaru rekan, lalu mengerjakan fitur baru di branch terpisah.',
        language: 'bash',
        question: 'Tebak di mana perubahan fitur baru tersimpan di akhir rangkaian perintah ini!',
        expectedOutput: 'origin/fitur-cari synced | main tetap bersih',
        logicSummary:
          'git clone mengunduh repo, git pull memastikan main lokal sinkron dengan tim, git checkout -b fitur-cari memisahkan pekerjaan baru, lalu git add, commit, dan push mengirimkannya ke origin/fitur-cari.',
        lines: [
          'git clone https://github.com/tim/rekap-uas.git',
          'git pull origin main',
          'git checkout -b fitur-cari',
          'git status',
          'git add main.c',
          'git commit -m "Tambah fitur cari mahasiswa"',
          'git push origin fitur-cari',
        ],
        steps: [
          {
            line: 1,
            variables: [
              { name: 'Active Branch', value: 'main', type: 'Branch', changed: true },
              { name: 'Local Repo', value: 'Disalin dari GitHub', type: 'Area', changed: true },
            ],
            output: ["Cloning into 'rekap-uas'..."],
            note: 'git clone mengunduh seluruh proyek tim beserta riwayat Git-nya.',
          },
          {
            line: 2,
            variables: [
              { name: 'Active Branch', value: 'main', type: 'Branch' },
              { name: 'Local Repo', value: 'Sinkron dengan origin/main', type: 'Area', changed: true },
            ],
            output: ['Already up to date.'],
            note: 'git pull origin main memastikan branch main lokal punya commit terbaru teman.',
          },
          {
            line: 3,
            variables: [{ name: 'Active Branch', value: 'fitur-cari', type: 'Branch', changed: true }],
            output: ["Switched to a new branch 'fitur-cari'"],
            note: 'Membuat & pindah ke branch baru agar branch main tetap stabil.',
          },
          {
            line: 4,
            variables: [{ name: 'Working Dir', value: 'modified: main.c', type: 'Area', changed: true }],
            output: ['Changes not staged for commit: modified: main.c'],
            note: 'Setelah mengedit main.c, git status menunjukkan file belum masuk Staging Area.',
          },
          {
            line: 5,
            variables: [
              { name: 'Working Dir', value: 'clean', type: 'Area', changed: true },
              { name: 'Staging Area', value: 'main.c (Staged)', type: 'Area', changed: true },
            ],
            output: ['(main.c masuk Staging Area)'],
            note: 'git add main.c memindahkan perubahan ke Staging Area.',
          },
          {
            line: 6,
            variables: [
              { name: 'Staging Area', value: '(kosong)', type: 'Area', changed: true },
              { name: 'Local Repo', value: 'Commit fitur-cari #e7f8a9', type: 'Area', changed: true },
            ],
            output: ['[fitur-cari e7f8a9] Tambah fitur cari mahasiswa'],
            note: 'Snapshot permanen tercipta di Local Repo pada branch fitur-cari.',
          },
          {
            line: 7,
            variables: [{ name: 'GitHub Remote', value: 'origin/fitur-cari synced', type: 'Remote', changed: true }],
            output: ['origin/fitur-cari synced | main tetap bersih'],
            note: 'Commit fitur baru aman terunggah ke GitHub di branch fitur-cari siap direview tim!',
          },
        ],
      },
    ],
    drills: [
      {
        id: 'drill-git-1',
        type: 'fill',
        levelLabel: 'Dasar',
        title: 'Alur Add, Commit, dan Push ke GitHub',
        instruction:
          'Lengkapi perintah untuk memasukkan semua perubahan ke Staging, commit dengan pesan "Selesai", dan push ke branch main.',
        segments: [
          { type: 'code', text: '# 1. Masukkan semua perubahan ke Staging Area\n' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['git add .'],
            placeholder: 'stage semua file',
            widthCh: 11,
            hint: 'Gunakan git add .',
            explanation: 'git add . memasukkan semua file baru/berubah ke Staging Area.',
          },
          { type: 'code', text: '\n# 2. Simpan ke Local Repository\n' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['git commit -m "Selesai"', "git commit -m 'Selesai'"],
            placeholder: 'commit dengan pesan Selesai',
            widthCh: 25,
            hint: 'Format: git commit -m "Pesan"',
            explanation: 'git commit -m "Selesai" menyimpan snapshot ke Local Repo.',
          },
          { type: 'code', text: '\n# 3. Unggah ke GitHub branch main\n' },
          {
            type: 'blank',
            id: 'b3',
            answers: ['git push origin main'],
            placeholder: 'push ke origin main',
            widthCh: 22,
            hint: 'Gunakan git push origin main.',
            explanation: 'git push origin main mengirim commit lokal ke GitHub.',
          },
        ],
      },
      {
        id: 'drill-git-2',
        type: 'fill',
        levelLabel: 'Menengah',
        title: 'Cek Status & Buat Sekaligus Pindah Branch',
        instruction:
          'Lengkapi perintah untuk mengecek status file serta membuat sekaligus pindah ke branch fitur-nilai.',
        segments: [
          { type: 'code', text: '# Cek untracked / modified / staged\n' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['git status'],
            placeholder: 'cek status',
            widthCh: 13,
            hint: 'Perintah untuk mengecek status file.',
            explanation: 'git status menampilkan status Working Directory dan Staging Area.',
          },
          { type: 'code', text: '\n# Buat sekaligus pindah ke branch fitur-nilai\n' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['git checkout -b fitur-nilai'],
            placeholder: 'buat + pindah branch',
            widthCh: 28,
            hint: 'Gunakan git checkout -b <nama-branch>.',
            explanation: 'git checkout -b fitur-nilai membuat branch baru sekaligus langsung berpindah ke dalamnya.',
          },
        ],
      },
      {
        id: 'drill-git-3',
        type: 'mcq',
        levelLabel: 'Jebakan Umum',
        title: 'Langsung git commit Tanpa git add',
        instruction: 'Mengapa setelah mengetik git commit -m "fix", perubahan file C yang baru kamu edit tidak ikut tersimpan?',
        code: '$ git commit -m "fix"\nChanges not staged for commit:\n  modified: main.c',
        options: [
          { text: 'Karena belum menjalankan git add untuk memindahkan perubahan ke Staging Area', isCorrect: true },
          { text: 'Karena belum menjalankan git pull', isCorrect: false },
          { text: 'Karena branch main tidak boleh di-commit', isCorrect: false },
          { text: 'Karena pesan commit harus lebih dari 10 kata', isCorrect: false },
        ],
        explanation:
          'Git hanya merekam file yang sudah dimasukkan ke Staging Area lewat git add.',
      },
      {
        id: 'drill-git-4',
        type: 'mcq',
        levelLabel: 'Jebakan Umum',
        title: 'Membedakan git push vs git pull',
        instruction: 'Rekanmu sudah mengunggah update terbaru ke GitHub branch main. Perintah apa yang kamu jalankan untuk mengambil update tersebut ke komputermu?',
        code: '# Ingin mengambil & menggabungkan update terbaru dari GitHub ke lokal',
        options: [
          { text: 'git pull origin main', isCorrect: true },
          { text: 'git push origin main', isCorrect: false },
          { text: 'git init', isCorrect: false },
          { text: 'git branch main', isCorrect: false },
        ],
        explanation:
          'git pull mengambil dan menggabungkan commit terbaru dari GitHub ke lokal, sedangkan git push mengirim dari lokal ke GitHub.',
      },
      {
        id: 'drill-git-5',
        type: 'fill',
        levelLabel: 'Dasar',
        title: 'Menyalin Repo dari GitHub (Clone)',
        instruction: 'Lengkapi perintah untuk menyalin repositori dari GitHub ke komputer lokal.',
        segments: [
          { type: 'code', text: '' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['git clone'],
            placeholder: 'salin repo',
            widthCh: 11,
            hint: 'Gunakan git clone.',
            explanation: 'git clone <url-repo> menyalin repositori GitHub beserta seluruh riwayat Git-nya.',
          },
          { type: 'code', text: ' https://github.com/user/rekap-uas.git' },
        ],
      },
      {
        id: 'drill-git-6',
        type: 'mcq',
        levelLabel: 'Jebakan Umum',
        title: 'Risiko Bekerja Langsung di Branch main',
        instruction: 'Mengapa mahasiswa disarankan membuat branch baru saat mencoba fitur baru ketimbang langsung mengedit di branch main?',
        code: 'git checkout -b fitur-pencarian',
        options: [
          { text: 'Agar kode stabil di branch main tidak rusak jika terjadi bug saat eksperimen fitur baru', isCorrect: true },
          { text: 'Karena branch main tidak mendukung perintah git add .', isCorrect: false },
          { text: 'Karena GitHub melarang commit di branch main', isCorrect: false },
          { text: 'Agar ukuran file C di disk menjadi lebih kecil', isCorrect: false },
        ],
        explanation:
          'Branch baru mengisolasi pengerjaan fitur baru sehingga branch main selalu aman dan siap dikumpulkan.',
      },
    ],
    challenge: {
      title: 'Proyek Mini Tahap 7 (Final): Commit Bertahap & Push ke GitHub',
      scenario:
        'Sebagai langkah terakhir "Sistem Rekap Nilai Mahasiswa", inisialisasi repositori Git, buat commit bertahap tiap fitur selesai, gunakan branch untuk fitur tambahan, dan push ke GitHub.',
      checklist: [
        'Jalankan git init di folder proyek Sistem Rekap Nilai Mahasiswa.',
        'Lakukan git add . dan git commit -m "..." setiap selesai satu fitur (misal struct, hitung rata-rata, file I/O).',
        'Buat branch fitur baru memakai git checkout -b fitur-ekspor sebelum menambah kode baru, lalu git push origin main / fitur-ekspor ke GitHub.',
      ],
      solutionCode: `# Inisialisasi proyek lokal
git init
git status

# Commit bertahap fitur inti
git add main.c
git commit -m "Tambah struct Mahasiswa dan matriks nilai"

# Buat & pindah branch untuk fitur file handling
git checkout -b fitur-file
git add main.c rekap_uas.txt
git commit -m "Simpan dan baca rekap_uas.txt"

# Unggah ke GitHub
git push origin fitur-file`,
      solutionNotes:
        'Selalu cek git status sebelum git commit untuk memastikan seluruh file yang diubah sudah masuk Staging Area.',
    },
  },
];

// Sistem Mock / Drill Exam Bertingkat: Level 1 hingga Level 10 (Boss UAS)
// 100% mengacu pada cakupan silabus materials.md (tanpa topik di luar silabus).
export const LEVEL_CHALLENGES = [
  {
    level: 1,
    difficulty: 'Pemula',
    topic: 'Array 2D',
    variants: [
      {
        id: 'lvl1-v1',
        type: 'mcq',
        title: 'Level 1: Urutan Indeks Baris & Kolom',
        question:
          'Diberikan int matriks[2][3] = {{10, 20, 30}, {40, 50, 60}}. Manakah cara akses yang BENAR untuk mendapatkan angka 60?',
        code: 'int matriks[2][3] = {\n  {10, 20, 30},\n  {40, 50, 60}\n};',
        options: [
          { text: 'matriks[1][2]', isCorrect: true },
          { text: 'matriks[2][3]', isCorrect: false },
          { text: 'matriks[2][1]', isCorrect: false },
          { text: 'matriks[0][2]', isCorrect: false },
        ],
        explanation:
          'Urutan akses wajib [indeks_baris][indeks_kolom] dimulai dari 0. Baris ke-2 adalah indeks 1, kolom ke-3 adalah indeks 2 -> matriks[1][2] = 60.',
      },
      {
        id: 'lvl1-v2',
        type: 'fill',
        title: 'Level 1: Traversal Matriks 2x3',
        instruction:
          'Lengkapi kondisi loop baris dan akses elemen matriks[2][3] di bawah ini.',
        segments: [
          { type: 'code', text: 'int matriks[2][3] = {{10, 20, 30}, {40, 50, 60}};\nfor (int i = 0; ' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['i < 2', 'i<2'],
            placeholder: 'batas baris',
            widthCh: 8,
            hint: 'Gunakan < 2 (bukan <= 2) agar tidak out-of-bounds.',
            explanation: 'i < 2 menjalankan indeks baris 0 dan 1.',
          },
          { type: 'code', text: '; i++) {\n  for (int j = 0; j < 3; j++) {\n    printf("%d ", ' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['matriks[i][j]'],
            placeholder: 'akses elemen',
            widthCh: 15,
            hint: 'Baris dulu (i), lalu kolom (j).',
            explanation: 'matriks[i][j] mengikuti aturan [baris][kolom].',
          },
          { type: 'code', text: ');\n  }\n  printf("\\n");\n}' },
        ],
      },
      {
        id: 'lvl1-v3',
        type: 'mcq',
        title: 'Level 1: Jebakan Posisi printf("\\n")',
        question: 'Apa akibatnya jika printf("\\n") diletakkan di dalam inner loop saat mencetak matriks[2][3]?',
        code: 'for (int i = 0; i < 2; i++) {\n  for (int j = 0; j < 3; j++) {\n    printf("%d\\n", matriks[i][j]);\n  }\n}',
        options: [
          { text: 'Seluruh 6 angka tercetak memanjang ke bawah, tidak membentuk tabel 2x3', isCorrect: true },
          { text: 'Angka tercetak rapi dalam 2 baris x 3 kolom', isCorrect: false },
          { text: 'Program mengalami error kompilasi', isCorrect: false },
          { text: 'Hanya baris pertama yang tercetak', isCorrect: false },
        ],
        explanation: 'printf("\\n") harus ditaruh tepat di luar inner loop agar pergantian baris hanya terjadi setelah 1 baris selesai dicetak.',
      },
    ],
  },
  {
    level: 2,
    difficulty: 'Pemula',
    topic: 'String C',
    variants: [
      {
        id: 'lvl2-v1',
        type: 'fill',
        title: 'Level 2: Ruang Null Terminator & strlen()',
        instruction:
          'Lengkapi ukuran minimal array untuk kata "Budi" (4 huruf) dan fungsi pengukur panjangnya.',
        segments: [
          { type: 'code', text: '#include <stdio.h>\n#include <string.h>\n\nint main() {\n  char nama[' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['5'],
            placeholder: 'min',
            widthCh: 4,
            hint: '4 huruf + 1 ruang wajib untuk \'\\0\'.',
            explanation: 'Ukuran array char minimal jumlah karakter + 1 = 5.',
          },
          { type: 'code', text: '] = "Budi";\n  int pjg = ' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['strlen(nama)'],
            placeholder: 'panjang string',
            widthCh: 14,
            hint: 'Fungsi <string.h> untuk menghitung panjang teks tanpa \'\\0\'.',
            explanation: 'strlen(nama) mengembalikan 4.',
          },
          { type: 'code', text: ';\n  return 0;\n}' },
        ],
      },
      {
        id: 'lvl2-v2',
        type: 'mcq',
        title: 'Level 2: Jebakan == pada String C',
        question: 'Mengapa if (str1 == str2) di Bahasa C merupakan jebakan yang salah untuk membandingkan isi teks?',
        code: 'char str1[20] = "Budi";\nchar str2[20] = "Budi";\nif (str1 == str2) printf("Sama");',
        options: [
          { text: 'Karena == membandingkan alamat memori kedua array, bukan isi karakternya; wajib pakai strcmp(str1, str2) == 0', isCorrect: true },
          { text: 'Karena str1 dan str2 harus bertipe int agar bisa memakai ==', isCorrect: false },
          { text: 'Karena C tidak mendukung operator == di dalam if', isCorrect: false },
          { text: 'Karena ukuran array terlalu besar (20)', isCorrect: false },
        ],
        explanation: 'Di C, membandingkan isi dua string wajib memakai strcmp(str1, str2) == 0.',
      },
      {
        id: 'lvl2-v3',
        type: 'fill',
        title: 'Level 2: Menyalin & Menggabung String',
        instruction: 'Lengkapi fungsi dari <string.h> untuk menyalin dan menggabungkan teks.',
        segments: [
          { type: 'code', text: 'char nama[20] = "Budi";\nchar salinan[20];\n' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['strcpy(salinan, nama)', 'strcpy(salinan,nama)'],
            placeholder: 'salin nama ke salinan',
            widthCh: 23,
            hint: 'Pakai strcpy(tujuan, sumber).',
            explanation: 'strcpy menyalin isi nama ke salinan.',
          },
          { type: 'code', text: ';\n' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['strcat(salinan, " Santoso")', 'strcat(salinan," Santoso")'],
            placeholder: 'gabungkan " Santoso"',
            widthCh: 28,
            hint: 'Pakai strcat(salinan, " Santoso").',
            explanation: 'strcat menempelkan " Santoso" ke belakang "Budi".',
          },
          { type: 'code', text: ';' },
        ],
      },
    ],
  },
  {
    level: 3,
    difficulty: 'Mudah',
    topic: 'Function & Scope',
    variants: [
      {
        id: 'lvl3-v1',
        type: 'mcq',
        title: 'Level 3: Jebakan Pass-by-Value & Scope',
        question: 'Telusuri program berikut. Nilai apa yang dicetak oleh printf terakhir?',
        code: 'void naik(int total) {\n  total = total + 30;\n}\nint main() {\n  int total = 240;\n  naik(total);\n  printf("%d", total);\n  return 0;\n}',
        options: [
          { text: '240', isCorrect: true },
          { text: '270', isCorrect: false },
          { text: '30', isCorrect: false },
          { text: 'Error compile karena nama variabel sama', isCorrect: false },
        ],
        explanation:
          'Variabel total di naik() hanya menerima salinan nilai (pass-by-value) dan hidup di local scope fungsi tersebut. Nilai total asli di main() tetap 240.',
      },
      {
        id: 'lvl3-v2',
        type: 'mcq',
        title: 'Level 3: Jebakan Lupa Function Prototype',
        question: 'Apa fungsi dari dua baris di atas main() pada contoh kode berikut?',
        code: 'float hitungRata(int total, int jumlah);\nvoid cetakGaris();\n\nint main() {\n  cetakGaris();\n  float rata = hitungRata(240, 3);\n}',
        options: [
          { text: 'Function prototype agar compiler mengenali fungsi yang definisinya ditulis di bawah main()', isCorrect: true },
          { text: 'Untuk menjalankan kedua fungsi secara otomatis sebelum main()', isCorrect: false },
          { text: 'Untuk mengubah tipe return void menjadi float', isCorrect: false },
          { text: 'Untuk membuat variabel global bernama hitungRata', isCorrect: false },
        ],
        explanation:
          'Jika definisi fungsi diletakkan di bawah main(), function prototype wajib ditulis di atas main().',
      },
      {
        id: 'lvl3-v3',
        type: 'fill',
        title: 'Level 3: Fungsi hitungRata dengan Casting Float',
        instruction: 'Lengkapi function prototype dan return statement agar hitungRata(240, 3) menghasilkan 80.00.',
        segments: [
          { type: 'code', text: '' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['float hitungRata(int total, int jumlah);', 'float hitungRata(int, int);'],
            placeholder: 'prototipe hitungRata',
            widthCh: 38,
            hint: 'Tulis prototipe float hitungRata(int total, int jumlah);.',
            explanation: 'Prototipe mendeklarasikan tanda tangan fungsi di atas main().',
          },
          { type: 'code', text: '\nint main() {\n  printf("%.2f", hitungRata(240, 3));\n  return 0;\n}\nfloat hitungRata(int total, int jumlah) {\n  return ' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['(float)total / jumlah', '(float) total / jumlah', 'total / (float)jumlah'],
            placeholder: 'return float',
            widthCh: 23,
            hint: 'Gunakan (float)total / jumlah.',
            explanation: 'Casting (float) memastikan pembagian menghasilkan pecahan 80.00.',
          },
          { type: 'code', text: ';\n}' },
        ],
      },
    ],
  },
  {
    level: 4,
    difficulty: 'Menengah',
    topic: 'Pointer & Memori',
    variants: [
      {
        id: 'lvl4-v1',
        type: 'fill',
        title: 'Level 4: Pass by Reference pada ubahNilai()',
        instruction:
          'Lengkapi parameter pointer dan pengiriman alamat agar variabel angka di main() berubah dari 20 menjadi 30.',
        segments: [
          { type: 'code', text: 'void ubahNilai(int ' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['*p', '* p'],
            placeholder: 'param pointer',
            widthCh: 5,
            hint: 'Tambahkan * agar p bertipe pointer.',
            explanation: 'int *p menampung alamat memori variabel angka.',
          },
          { type: 'code', text: ') {\n  ' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['*p = *p + 10', '*p += 10'],
            placeholder: 'tambah isi *p sebesar 10',
            widthCh: 15,
            hint: 'Gunakan *p untuk mengubah nilai di alamat tujuan.',
            explanation: '*p = *p + 10; mengubah nilai asli angka menjadi 30.',
          },
          { type: 'code', text: ';\n}\n\nint main() {\n  int angka = 20;\n  ubahNilai(' },
          {
            type: 'blank',
            id: 'b3',
            answers: ['&angka'],
            placeholder: 'kirim alamat',
            widthCh: 9,
            hint: 'Gunakan operator Address-of (&).',
            explanation: 'ubahNilai(&angka) mengirim alamat memori angka.',
          },
          { type: 'code', text: ');\n  printf("%d", angka);\n  return 0;\n}' },
        ],
      },
      {
        id: 'lvl4-v2',
        type: 'mcq',
        title: 'Level 4: Jebakan Makna Simbol * & Wild Pointer',
        question: 'Dari keempat potongan kode di bawah ini, manakah yang AMAN dan BENAR menurut aturan pointer di C?',
        code: '// Pilih implementasi pointer yang tidak crash dan sesuai sintaks',
        options: [
          { text: 'int angka = 20; int *ptr = &angka; *ptr = 50;', isCorrect: true },
          { text: 'int *ptr; *ptr = 50;', isCorrect: false },
          { text: 'int angka = 20; int *ptr; *ptr = &angka;', isCorrect: false },
          { text: 'int angka = 20; int ptr = &angka;', isCorrect: false },
        ],
        explanation:
          'ptr harus diinisialisasi terlebih dahulu dengan alamat variabel valid (&angka) sebelum kita mengubah isinya via *ptr = 50.',
      },
      {
        id: 'lvl4-v3',
        type: 'mcq',
        title: 'Level 4: Trace Alamat & Nilai Pointer',
        question: 'Berapa output yang tercetak oleh printf terakhir?',
        code: 'int x = 15, y = 5;\nint *p = &x;\n*p += y;\np = &y;\n*p = x - 2;\nprintf("%d %d", x, y);',
        options: [
          { text: '20 18', isCorrect: true },
          { text: '15 3', isCorrect: false },
          { text: '20 5', isCorrect: false },
          { text: '18 18', isCorrect: false },
        ],
        explanation:
          'Pertama *p += y mengubah x menjadi 15 + 5 = 20. Lalu p diarahkan ke &y, dan *p = x - 2 mengubah y menjadi 20 - 2 = 18.',
      },
    ],
  },
  {
    level: 5,
    difficulty: 'Menengah',
    topic: 'Struct',
    variants: [
      {
        id: 'lvl5-v1',
        type: 'mcq',
        title: 'Level 5: Jebakan Operator Akses . vs ->',
        question: 'Perhatikan pointer struct ptrMhs. Mengapa baris printf di bawah ini menghasilkan error kompilasi?',
        code: 'struct Mahasiswa { char nama[50]; float nilai; };\nint main() {\n  struct Mahasiswa mhs[2];\n  mhs[0].nilai = 88.5;\n  struct Mahasiswa *ptrMhs = &mhs[0];\n  printf("%.1f", ptrMhs.nilai); // BARIS ERROR\n}',
        options: [
          { text: 'ptrMhs adalah pointer ke struct sehingga wajib diakses memakai panah (ptrMhs->nilai), bukan titik', isCorrect: true },
          { text: 'Array mhs[2] tidak boleh diambil alamatnya memakai &mhs[0]', isCorrect: false },
          { text: 'Definisi struct harus memakai typedef', isCorrect: false },
          { text: 'Format %.1f seharusnya %d', isCorrect: false },
        ],
        explanation:
          'Variabel struct biasa memakai titik (mhs[0].nilai), sedangkan pointer ke struct wajib memakai panah (ptrMhs->nilai).',
      },
      {
        id: 'lvl5-v2',
        type: 'fill',
        title: 'Level 5: Mengisi String & Nilai pada Array of Struct',
        instruction: 'Lengkapi cara mengisi nama "Raka" pada mhs[0] dan mencetaknya via pointer ptrMhs.',
        segments: [
          { type: 'code', text: 'struct Mahasiswa mhs[2];\n' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['strcpy(mhs[0].nama, "Raka")', 'strcpy(mhs[0].nama,"Raka")'],
            placeholder: 'isi nama mhs[0]',
            widthCh: 27,
            hint: 'Jangan pakai =; gunakan strcpy(mhs[0].nama, "Raka").',
            explanation: 'Field string di struct wajib diisi memakai strcpy().',
          },
          { type: 'code', text: ';\nmhs[0].nilai = 88.5;\nstruct Mahasiswa *ptrMhs = &mhs[0];\nprintf("%s - %.1f", ' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['ptrMhs->nama, ptrMhs->nilai', 'ptrMhs->nama,ptrMhs->nilai'],
            placeholder: 'akses via ptrMhs',
            widthCh: 29,
            hint: 'Gunakan operator panah (->) pada ptrMhs.',
            explanation: 'ptrMhs->nama dan ptrMhs->nilai mengakses field objek yang ditunjuk pointer.',
          },
          { type: 'code', text: ');' },
        ],
      },
      {
        id: 'lvl5-v3',
        type: 'mcq',
        title: 'Level 5: Lupa Titik Koma & Operator = pada Struct',
        question: 'Ada berapa kesalahan sintaks C pada potongan kode berikut?',
        code: 'struct Mahasiswa {\n  char nama[50];\n  float nilai;\n}\nint main() {\n  struct Mahasiswa m;\n  m.nama = "Raka";\n  return 0;\n}',
        options: [
          { text: '2 kesalahan: kurang titik koma (;) setelah } struct, dan m.nama = "Raka" harusnya pakai strcpy()', isCorrect: true },
          { text: '1 kesalahan: hanya kurang titik koma (;) setelah } struct', isCorrect: false },
          { text: '1 kesalahan: hanya m.nama = "Raka" yang salah', isCorrect: false },
          { text: '0 kesalahan, kode sudah valid', isCorrect: false },
        ],
        explanation:
          'Definisi struct wajib diakhiri }; dan field string char nama[50] wajib diisi menggunakan strcpy(m.nama, "Raka").',
      },
    ],
  },
  {
    level: 6,
    difficulty: 'Menengah-Sulit',
    topic: 'File Handling',
    variants: [
      {
        id: 'lvl6-v1',
        type: 'mcq',
        title: 'Level 6: Melacak Isi File Setelah Mode "w", "a", "r"',
        question:
          'Awalnya belum ada file rekap_uas.txt. Setelah kode C berikut selesai dijalankan, apa isi persis file rekap_uas.txt?',
        code: 'FILE *fp = fopen("rekap_uas.txt", "w");\nfprintf(fp, "Raka 88.5\\n");\nfclose(fp);\n\nfp = fopen("rekap_uas.txt", "a");\nfprintf(fp, "Budi 80.0\\n");\nfclose(fp);\n\nfp = fopen("rekap_uas.txt", "r");\nfprintf(fp, "Sinta 90.0\\n");\nfclose(fp);',
        options: [
          { text: 'Baris Raka 88.5 dan Budi 80.0 (Sinta gagal ditulis karena mode "r" hanya untuk membaca)', isCorrect: true },
          { text: 'Baris Raka 88.5, Budi 80.0, dan Sinta 90.0', isCorrect: false },
          { text: 'Hanya baris Sinta 90.0 saja', isCorrect: false },
          { text: 'File kosong karena ditutup 3 kali', isCorrect: false },
        ],
        explanation:
          'Mode "w" menulis Raka, mode "a" menambah Budi di baris akhir. Pembukaan ketiga memakai mode "r" (read-only), sehingga fprintf(fp, "Sinta...") gagal menulis.',
      },
      {
        id: 'lvl6-v2',
        type: 'fill',
        title: 'Level 6: Membaca rekap_nilai.txt Sampai EOF',
        instruction: 'Lengkapi pengecekan NULL, pembacaan fscanf, dan fclose.',
        segments: [
          { type: 'code', text: 'char nama[50]; float nilai;\nFILE *fp = fopen("rekap_nilai.txt", "r");\nif (' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['fp != NULL', 'fp!=NULL'],
            placeholder: 'cek tidak NULL',
            widthCh: 12,
            hint: 'Pastikan fp != NULL sebelum membaca.',
            explanation: 'Mengecek fp != NULL mencegah crash bila file belum ada.',
          },
          { type: 'code', text: ') {\n  while (' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['fscanf(fp, "%s %f", nama, &nilai) != EOF', 'fscanf(fp,"%s %f",nama,&nilai)!=EOF'],
            placeholder: 'baca hingga EOF',
            widthCh: 39,
            hint: 'Gunakan fscanf(fp, "%s %f", nama, &nilai) != EOF.',
            explanation: 'Loop berjalan sampai fscanf mencapai akhir file (EOF).',
          },
          { type: 'code', text: ') {\n    printf("%s %.1f\\n", nama, nilai);\n  }\n  ' },
          {
            type: 'blank',
            id: 'b3',
            answers: ['fclose(fp)'],
            placeholder: 'tutup file',
            widthCh: 12,
            hint: 'Tutup stream fp.',
            explanation: 'fclose(fp) wajib dipanggil setelah selesai membaca.',
          },
          { type: 'code', text: ';\n}' },
        ],
      },
      {
        id: 'lvl6-v3',
        type: 'mcq',
        title: 'Level 6: Jebakan Mode "w" vs "a" & Lupa fclose()',
        question: 'Apa akibatnya jika lupa memanggil fclose(fp) setelah menulis dengan fprintf()?',
        code: 'FILE *fp = fopen("rekap_uas.txt", "w");\nfprintf(fp, "Raka 88.5\\n");\n// tidak ada fclose(fp)',
        options: [
          { text: 'Data di buffer memori berisiko tidak tersimpan sempurna ke dalam file di disk', isCorrect: true },
          { text: 'Mode "w" otomatis berubah menjadi mode "r"', isCorrect: false },
          { text: 'Compiler menolak mengkompilasi file C', isCorrect: false },
          { text: 'Isi file langsung terhapus oleh sistem operasi', isCorrect: false },
        ],
        explanation: 'fclose(fp) memaksa seluruh isi buffer memori ditulis ke disk dan menutup stream file dengan aman.',
      },
    ],
  },
  {
    level: 7,
    difficulty: 'Sulit',
    topic: 'Array 2D + Function',
    variants: [
      {
        id: 'lvl7-v1',
        type: 'fill',
        title: 'Level 7: Fungsi Menghitung Rata-Rata Matriks Nilai Mahasiswa',
        instruction:
          'Lengkapi fungsi yang menerima Array 2D int nilai[2][3] untuk mencetak rata-rata setiap mahasiswa.',
        segments: [
          { type: 'code', text: 'void cetakRataMhs(int nilai[2][3]) {\n  for (int i = 0; i < 2; i++) {\n    int total = 0;\n    for (int j = 0; j < 3; j++) {\n      total += ' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['nilai[i][j]'],
            placeholder: 'elemen ke-[i][j]',
            widthCh: 13,
            hint: 'i = baris mahasiswa, j = kolom mata kuliah.',
            explanation: 'nilai[i][j] menjumlahkan 3 mata kuliah milik mahasiswa ke-i.',
          },
          { type: 'code', text: ';\n    }\n    printf("Mhs %d: %.2f\\n", i + 1, ' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['(float)total / 3', '(float) total / 3', 'total / 3.0', 'total / 3.0f'],
            placeholder: 'rata-rata float',
            widthCh: 18,
            hint: 'Gunakan (float)total / 3 agar hasil desimal tidak terpotong.',
            explanation: '(float)total / 3 menghasilkan rata-rata bertipe pecahan.',
          },
          { type: 'code', text: ');\n  }\n}' },
        ],
      },
      {
        id: 'lvl7-v2',
        type: 'mcq',
        title: 'Level 7: Menjumlahkan Elemen Diagonal Utama Matriks 3x3',
        question: 'Berapa nilai akhir variabel diag yang dicetak kode berikut?',
        code: 'int m[3][3] = {\n  {10, 1, 2},\n  {3, 20, 4},\n  {5, 6, 30}\n};\nint diag = 0;\nfor (int i = 0; i < 3; i++) {\n  for (int j = 0; j < 3; j++) {\n    if (i == j) diag += m[i][j];\n  }\n}\nprintf("%d", diag);',
        options: [
          { text: '60 (karena 10 + 20 + 30)', isCorrect: true },
          { text: '27 (karena 2 + 20 + 5)', isCorrect: false },
          { text: '81 (total semua angka)', isCorrect: false },
          { text: '30 (hanya elemen terakhir)', isCorrect: false },
        ],
        explanation: 'Syarat i == j memilih m[0][0]=10, m[1][1]=20, dan m[2][2]=30. Jumlahnya = 60.',
      },
      {
        id: 'lvl7-v3',
        type: 'fill',
        title: 'Level 7: Mencari Nilai Tertinggi di Matriks Nilai 2x3',
        instruction: 'Lengkapi inisialisasi max awal dan pembaruan nilai max pada nested loop.',
        segments: [
          { type: 'code', text: 'int m[2][3] = {{70, 88, 65}, {92, 75, 81}};\nint max = ' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['m[0][0]'],
            placeholder: 'nilai awal max',
            widthCh: 10,
            hint: 'Mulai dengan elemen pertama m[0][0].',
            explanation: 'm[0][0] adalah nilai acuan awal sebelum dibandingkan dengan sel lainnya.',
          },
          { type: 'code', text: ';\nfor (int i = 0; i < 2; i++) {\n  for (int j = 0; j < 3; j++) {\n    if (' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['m[i][j] > max', 'max < m[i][j]'],
            placeholder: 'bandingkan max',
            widthCh: 15,
            hint: 'Cek apakah elemen saat ini lebih besar dari max.',
            explanation: 'Jika m[i][j] > max, perbarui max = m[i][j].',
          },
          { type: 'code', text: ') max = m[i][j];\n  }\n}' },
        ],
      },
    ],
  },
  {
    level: 8,
    difficulty: 'Sulit',
    topic: 'Pointer + Struct + String',
    variants: [
      {
        id: 'lvl8-v1',
        type: 'fill',
        title: 'Level 8: Update Nilai Mahasiswa by Nama via Pointer Struct',
        instruction:
          'Lengkapi pencarian nama memakai strcmp dan pembaruan nilai via pointer struct (->)!',
        segments: [
          { type: 'code', text: 'void updateNilai(struct Mahasiswa mhs[], int n, char cari[], float baru) {\n  for (int i = 0; i < n; i++) {\n    if (' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['strcmp(mhs[i].nama, cari) == 0', 'strcmp(mhs[i].nama,cari)==0'],
            placeholder: 'cocokkan nama dengan strcmp',
            widthCh: 31,
            hint: 'Bandingkan mhs[i].nama dengan cari memakai strcmp() == 0.',
            explanation: 'String di C wajib dibandingkan dengan strcmp(a, b) == 0.',
          },
          { type: 'code', text: ') {\n      struct Mahasiswa *p = &mhs[i];\n      ' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['p->nilai = baru', 'p->nilai=baru'],
            placeholder: 'ubah nilai via pointer',
            widthCh: 17,
            hint: 'Akses field nilai milik pointer p memakai operator panah (->).',
            explanation: 'p->nilai = baru langsung memperbarui nilai mhs[i] di array asli.',
          },
          { type: 'code', text: ';\n    }\n  }\n}' },
        ],
      },
      {
        id: 'lvl8-v2',
        type: 'mcq',
        title: 'Level 8: Trace Pointer ke Elemen Array of Struct',
        question: 'Apa output yang dicetak ke layar oleh kode berikut?',
        code: 'struct Mahasiswa { char nama[50]; float nilai; };\nint main() {\n  struct Mahasiswa mhs[2];\n  strcpy(mhs[0].nama, "Raka"); mhs[0].nilai = 80.0;\n  strcpy(mhs[1].nama, "Budi"); mhs[1].nilai = 75.0;\n  struct Mahasiswa *ptr = &mhs[1];\n  ptr->nilai += 10.0;\n  printf("%s %.1f", mhs[1].nama, mhs[1].nilai);\n}',
        options: [
          { text: 'Budi 85.0', isCorrect: true },
          { text: 'Budi 75.0', isCorrect: false },
          { text: 'Raka 90.0', isCorrect: false },
          { text: 'Raka 80.0', isCorrect: false },
        ],
        explanation:
          'ptr menunjuk &mhs[1] ("Budi", 75.0). Perintah ptr->nilai += 10.0 langsung mengubah mhs[1].nilai menjadi 85.0.',
      },
      {
        id: 'lvl8-v3',
        type: 'fill',
        title: 'Level 8: Menyalin Nama & Menghitung Rata-Rata via Pointer Struct',
        instruction: 'Lengkapi fungsi prosesMhs(struct Mahasiswa *p) untuk mengisi nama dan rata-rata 3 nilai.',
        segments: [
          { type: 'code', text: 'void prosesMhs(struct Mahasiswa *p, char namaBaru[], int n1, int n2, int n3) {\n  ' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['strcpy(p->nama, namaBaru)', 'strcpy(p->nama,namaBaru)'],
            placeholder: 'salin nama ke p->nama',
            widthCh: 26,
            hint: 'Gunakan strcpy(p->nama, namaBaru).',
            explanation: 'p->nama mengakses field array char melalui pointer struct p.',
          },
          { type: 'code', text: ';\n  ' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['p->nilai'],
            placeholder: 'field nilai via ptr',
            widthCh: 11,
            hint: 'Akses field nilai milik p memakai ->.',
            explanation: 'p->nilai menyimpan hasil rata-rata pecahan ke struct yang ditunjuk p.',
          },
          { type: 'code', text: ' = (float)(n1 + n2 + n3) / 3;\n}' },
        ],
      },
    ],
  },
  {
    level: 9,
    difficulty: 'Sangat Sulit',
    topic: 'File Handling + Git Workflow',
    variants: [
      {
        id: 'lvl9-v1',
        type: 'mcq',
        title: 'Level 9: Membaca rekap_uas.txt & Menyimpan Fitur di Branch Aman',
        question:
          'Kamu selesai memperbaiki bug pembacaan file rekap_uas.txt agar mengecek fp != NULL dan menutup dengan fclose(fp) pada branch "fitur-rekap". Urutan perintah Git yang BENAR untuk mencatat lalu mengirimnya ke GitHub adalah...',
        code: '// Setelah file main.c disimpan di branch fitur-rekap\nFILE *fp = fopen("rekap_uas.txt", "r");\nif (fp != NULL) { ... fclose(fp); }',
        options: [
          { text: 'git add . -> git commit -m "fix file handling" -> git push origin fitur-rekap', isCorrect: true },
          { text: 'git commit -m "fix" -> git push origin main', isCorrect: false },
          { text: 'git init -> git pull origin main -> git add .', isCorrect: false },
          { text: 'git push origin fitur-rekap -> git add . -> git commit -m "fix"', isCorrect: false },
        ],
        explanation:
          'Perubahan harus masuk Staging Area (git add .), lalu direkam di Local Repo (git commit -m "..."), baru diunggah ke GitHub branch fitur-rekap (git push origin fitur-rekap).',
      },
      {
        id: 'lvl9-v2',
        type: 'mcq',
        title: 'Level 9: Memahami Alur File "r" vs "w" vs "a" & git pull',
        question:
          'Rekan setimmu mengirim perubahan program Sistem Rekap Nilai ke branch main di GitHub yang kini memakai mode "a" (Append) agar rekap_uas.txt tidak tertimpa. Perintah apa yang kamu jalankan untuk mengambil pembaruan itu ke branch main lokalmu?',
        code: '# Posisi saat ini berada di branch main lokal',
        options: [
          { text: 'git pull origin main', isCorrect: true },
          { text: 'git push origin main', isCorrect: false },
          { text: 'git checkout -b main', isCorrect: false },
          { text: 'git add origin main', isCorrect: false },
        ],
        explanation:
          'git pull origin main mengambil dan menggabungkan commit terbaru dari GitHub ke branch main lokal.',
      },
      {
        id: 'lvl9-v3',
        type: 'fill',
        title: 'Level 9: Membuat Branch Baru, Commit, & Push ke GitHub',
        instruction:
          'Lengkapi 3 perintah Git CLI: buat sekaligus pindah ke branch "fitur-baca", stage semua file, dan push ke branch tersebut.',
        segments: [
          { type: 'code', text: '# 1. Buat sekaligus pindah ke branch fitur-baca\n' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['git checkout -b fitur-baca'],
            placeholder: 'buat & pindah branch',
            widthCh: 27,
            hint: 'Gunakan git checkout -b <nama-branch>.',
            explanation: 'git checkout -b fitur-baca membuat dan langsung berpindah ke branch baru.',
          },
          { type: 'code', text: '\n# 2. Masukkan main.c ke Staging Area\n' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['git add main.c', 'git add .'],
            placeholder: 'stage main.c',
            widthCh: 16,
            hint: 'Gunakan git add main.c atau git add .',
            explanation: 'git add menyiapkan file sebelum git commit.',
          },
          { type: 'code', text: '\ngit commit -m "Tambah baca rekap_uas.txt"\n# 3. Kirim ke GitHub branch fitur-baca\n' },
          {
            type: 'blank',
            id: 'b3',
            answers: ['git push origin fitur-baca'],
            placeholder: 'push ke origin fitur-baca',
            widthCh: 28,
            hint: 'Format: git push origin <nama-branch>.',
            explanation: 'git push origin fitur-baca mengunggah commit ke branch fitur-baca di GitHub.',
          },
        ],
      },
    ],
  },
  {
    level: 10,
    difficulty: 'BOSS UAS (Level 10)',
    topic: 'Studi Kasus Terpadu: Sistem Rekap Nilai Mahasiswa',
    variants: [
      {
        id: 'lvl10-v1',
        type: 'fill',
        title: 'Level 10 (FINAL BOSS): Hitung Nilai, Update Struct via Pointer & Simpan ke rekap_uas.txt',
        instruction:
          'Soal UAS komprehensif! Lengkapi fungsi rekapAkhir() yang menghitung rata-rata 3 matkul dari array nilai[3], memperbarui status "LULUS"/"REMIDI" via pointer struct (->), lalu menyimpannya ke rekap_uas.txt!',
        segments: [
          { type: 'code', text: 'void rekapAkhir(struct Mahasiswa *p) {\n  int total = 0;\n  for (int j = 0; j < 3; j++) total += p->nilai[j];\n  ' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['p->rata'],
            placeholder: 'field rata via ptr',
            widthCh: 9,
            hint: 'Simpan hasil ke field rata milik pointer p memakai ->.',
            explanation: 'p->rata menyimpan rata-rata nilai ke struct Mahasiswa yang ditunjuk p.',
          },
          { type: 'code', text: ' = (float)total / 3;\n  if (p->rata >= 60.0) ' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['strcpy(p->status, "LULUS")', 'strcpy(p->status,"LULUS")'],
            placeholder: 'isi status LULUS',
            widthCh: 26,
            hint: 'Gunakan strcpy(p->status, "LULUS").',
            explanation: 'Field string di struct wajib diisi dengan strcpy().',
          },
          { type: 'code', text: ';\n  else strcpy(p->status, "REMIDI");\n\n  FILE *fp = fopen("rekap_uas.txt", "' },
          {
            type: 'blank',
            id: 'b3',
            answers: ['a'],
            placeholder: 'mode append',
            widthCh: 4,
            hint: 'Gunakan mode "a" agar data mahasiswa sebelumnya di rekap_uas.txt tidak tertimpa.',
            explanation: 'Mode "a" (Append) menambahkan baris baru di akhir file.',
          },
          { type: 'code', text: '");\n  if (' },
          {
            type: 'blank',
            id: 'b4',
            answers: ['fp != NULL', 'fp!=NULL'],
            placeholder: 'cek file valid',
            widthCh: 12,
            hint: 'Pastikan fp != NULL sebelum memanggil fprintf.',
            explanation: 'Pengecekan fp != NULL mencegah crash bila file gagal dibuka.',
          },
          { type: 'code', text: ') {\n    fprintf(fp, "%s %s %.2f %s\\n", p->nim, p->nama, p->rata, p->status);\n    ' },
          {
            type: 'blank',
            id: 'b5',
            answers: ['fclose(fp)'],
            placeholder: 'tutup file',
            widthCh: 12,
            hint: 'Tutup file agar data tersimpan ke disk.',
            explanation: 'fclose(fp) menyinkronkan buffer ke rekap_uas.txt.',
          },
          { type: 'code', text: ';\n  }\n}' },
        ],
      },
      {
        id: 'lvl10-v2',
        type: 'fill',
        title: 'Level 10 (FINAL BOSS): Cari Mahasiswa di Matriks & File rekap_uas.txt',
        instruction:
          'Varian Boss kedua! Lengkapi fungsi yang mencari nama mahasiswa memakai strcmp, mencetak nilainya dari array of struct, serta menulis laporan ringkas memakai fprintf dan fclose!',
        segments: [
          { type: 'code', text: 'void cariDanSimpan(struct Mahasiswa daftar[], int n, char target[]) {\n  FILE *fp = fopen("rekap_uas.txt", "w");\n  if (fp == NULL) return;\n  for (int i = 0; i < n; i++) {\n    if (' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['strcmp(daftar[i].nama, target) == 0', 'strcmp(daftar[i].nama,target)==0'],
            placeholder: 'cocokkan nama',
            widthCh: 33,
            hint: 'Gunakan strcmp(daftar[i].nama, target) == 0.',
            explanation: 'strcmp() == 0 membandingkan isi nama mahasiswa ke-i dengan target.',
          },
          { type: 'code', text: ') {\n      ' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['fprintf'],
            placeholder: 'tulis file',
            widthCh: 9,
            hint: 'Fungsi untuk menulis string terformat ke FILE *fp.',
            explanation: 'fprintf(fp, ...) menulis data mahasiswa yang ditemukan ke rekap_uas.txt.',
          },
          { type: 'code', text: '(fp, "Ditemukan: %s (%.1f)\\n", daftar[i].nama, daftar[i].rata);\n    }\n  }\n  ' },
          {
            type: 'blank',
            id: 'b3',
            answers: ['fclose(fp)'],
            placeholder: 'tutup file',
            widthCh: 12,
            hint: 'Wajib tutup fp.',
            explanation: 'fclose(fp) memastikan hasil tulisan tersimpan permanen di rekap_uas.txt.',
          },
          { type: 'code', text: ';\n}' },
        ],
      },
      {
        id: 'lvl10-v3',
        type: 'mcq',
        title: 'Level 10 (FINAL BOSS): Audit Bug Sistem Rekap Nilai UAS',
        question:
          'Kode di bawah ini mengandung kombinasi jebakan dari materi Modul 3–6. Analisis manakah yang PALING TEPAT menjelaskan mengapa program gagal bekerja sesuai harapan?',
        code: 'struct Mahasiswa { char nama[50]; float rata; }\nvoid bonus(struct Mahasiswa m) { m.rata += 5.0; }\nint main() {\n  struct Mahasiswa mhs[1];\n  strcpy(mhs[0].nama, "Raka");\n  mhs[0].rata = 80.0;\n  bonus(mhs[0]);\n  FILE *fp = fopen("rekap_uas.txt", "w");\n  fprintf(fp, "%s %.1f", mhs[0].nama, mhs[0].rata);\n  fclose(fp);\n}',
        options: [
          { text: 'Kurang titik koma (;) setelah definisi struct, dan bonus(struct Mahasiswa m) memakai pass-by-value sehingga mhs[0].rata tetap 80.0 (harusnya pakai pointer struct Mahasiswa *p)', isCorrect: true },
          { text: 'strcpy(mhs[0].nama, "Raka") salah karena harus memakai tanda ==', isCorrect: false },
          { text: 'fopen("rekap_uas.txt", "w") tidak boleh dipakai jika file belum ada di folder', isCorrect: false },
          { text: 'Array of struct tidak bisa berukuran [1] di bahasa C', isCorrect: false },
        ],
        explanation:
          'Ada dua jebakan klasik UAS: definisi struct lupa ditutup dengan ; dan fungsi bonus menerima struct non-pointer (pass-by-value) sehingga perubahan m.rata tidak berdampak ke mhs[0] di main().',
      },
    ],
  },
];
