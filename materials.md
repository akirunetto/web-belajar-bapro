# Syllabus & Material Reference: Basic Programming (Array Part 2 – Git)

Dokumen ini adalah acuan utama materi, sintaks, dan batasan soal untuk aplikasi **CodePrep UAS**. Seluruh penjelasan, visualisasi, soal *code tracing*, dan latihan *fill-in-the-blank* mengacu pada materi di bawah ini (fokus utama pada Bahasa C standar / DevC++, dengan catatan padanan Python bila relevan, serta Git CLI).

---

## Modul 1: Array Part 2 (Array 2D / Multidimensi)
### Konsep Inti
- Array 2D adalah array di dalam array yang direpresentasikan seperti tabel (matriks) dengan **baris (row)** dan **kolom (column)**.
- Indeks dimulai dari `0`. Urutan akses wajib `nama_array[indeks_baris][indeks_kolom]`.
- Membutuhkan **nested loop** (perulangan bersarang) untuk mengisi, membaca, atau memproses seluruh elemen: *outer loop* untuk baris (`i`), *inner loop* untuk kolom (`j`).

### Sintaks & Contoh Kode (C)
```c
// Deklarasi & Inisialisasi 2 baris, 3 kolom
int matriks[2][3] = {
    {10, 20, 30},
    {40, 50, 60}
};

// Traversal menggunakan nested loop
for (int i = 0; i < 2; i++) {       // Loop baris
    for (int j = 0; j < 3; j++) {   // Loop kolom
        printf("%d ", matriks[i][j]);
    }
    printf("\n");
}
```
*(Catatan Python: Menggunakan list bersarang `matriks = [[10, 20, 30], [40, 50, 60]]` dan diakses via `matriks[i][j]`.)*

### Jebakan Umum (Fokus Tracing & UAS)
1. **Tertukar urutan indeks:** Menulis `arr[kolom][baris]` alih-alih `arr[baris][kolom]`.
2. **Out-of-bounds loop:** Menulis kondisi `i <= baris` atau `j <= kolom` (seharusnya `<`).
3. **Salah meletakkan `printf("\n")`:** Ditaruh di dalam *inner loop* sehingga output tercetak ke bawah semua, bukan membentuk grid tabel.

---

## Modul 2: String & Manipulasi Teks
### Konsep Inti
- Di Bahasa C, tidak ada tipe data `string` primitif; string adalah **array of `char`** yang diakhiri karakter *null terminator* (`'\0'`).
- Ukuran array `char` harus minimal **jumlah karakter + 1** untuk menampung `'\0'`.
- Operasi string di C menggunakan library `#include <string.h>`.

### Sintaks & Fungsi Wajib (C `<string.h>`)
```c
#include <stdio.h>
#include <string.h>

char nama[20] = "Budi";
char salinan[20];

int panjang = strlen(nama);          // Menghitung panjang karakter (tanpa '\0') -> 4
strcpy(salinan, nama);               // Menyalin string 'nama' ke 'salinan'
strcat(salinan, " Santoso");         // Menggabungkan string -> "Budi Santoso"
int hasil = strcmp("apel", "jeruk"); // Membandingkan string: 0 jika sama persis
```
*(Catatan Python: String bersifat immutable, mendukung slicing `s[0:4]`, `len(s)`, `.lower()`, `.upper()`, dan perbandingan langsung pakai `==`.)*

### Jebakan Umum (Fokus Tracing & UAS)
1. **Membandingkan string di C dengan `==`:** `if (str1 == str2)` membandingkan alamat memori, bukan isi teks. Wajib pakai `strcmp(str1, str2) == 0`.
2. **Assign ulang string dengan `=`:** Menulis `salinan = "Andi";` setelah deklarasi akan error di C; wajib pakai `strcpy(salinan, "Andi")`.
3. **Buffer overflow / lupa ruang `\0`:** Menyimpan kata 5 huruf ke `char kata[5]` (seharusnya minimal `char kata[6]`).

---

## Modul 3: Function (Modularitas & Scope)
### Konsep Inti
- Memecah program besar menjadi blok fungsi kecil yang dapat digunakan ulang (*reusable*).
- **`void` function:** Menjalankan perintah tanpa mengembalikan nilai (biasanya langsung mencetak output).
- **Return-value function:** Mengolah data dan mengembalikan hasil ke pemanggil menggunakan kata kunci `return`.
- **Parameter vs Argumen:** Parameter adalah variabel di definisi fungsi; argumen adalah nilai nyata yang dikirim saat fungsi dipanggil.
- **Variable Scope:** Variabel lokal (di dalam fungsi/blok `{}`) hanya hidup di dalam fungsi tersebut; variabel global hidup di seluruh file.

### Sintaks & Contoh Kode (C)
```c
// Function prototype
float hitungRata(int total, int jumlah);
void cetakGaris();

int main() {
    cetakGaris();
    float rata = hitungRata(240, 3); // 240 dan 3 adalah argumen
    printf("Rata-rata: %.2f\n", rata);
    return 0;
}

void cetakGaris() {
    printf("====================\n");
}

float hitungRata(int total, int jumlah) { // total & jumlah adalah parameter
    return (float)total / jumlah;
}
```

### Jebakan Umum (Fokus Tracing & UAS)
1. **Lupa Function Prototype:** Mendefinisikan fungsi di bawah `main()` tanpa mendeklarasikan prototipenya di atas `main()`.
2. **Bingung `return` vs `printf`:** Mencoba menyimpan hasil fungsi `void` ke dalam variabel (`int x = fungsiVoid();`).
3. **Efek Pass-by-Value:** Mengubah nilai parameter biasa di dalam fungsi tidak mengubah variabel asli di `main()`.

---

## Modul 4: Pointer & Memori
### Konsep Inti
- **Pointer** adalah variabel khusus yang menyimpan **alamat memori** dari variabel lain, bukan nilai langsung.
- **Operator Address-of (`&`):** Mengambil alamat memori suatu variabel (misal: `&x`).
- **Operator Dereference (`*`):** Mengakses atau mengubah nilai yang tersimpan di alamat memori yang ditunjuk pointer (misal: `*ptr = 50`).
- **Pass by Reference:** Mengirim alamat variabel (`&x`) ke parameter pointer fungsi (`int *p`) agar fungsi bisa mengubah nilai variabel asli di `main()`.

### Sintaks & Contoh Kode (C)
```c
void ubahNilai(int *p) {
    *p = *p + 10; // Mengubah nilai asli melalui alamat memori
}

int main() {
    int angka = 20;
    int *ptr = &angka; // ptr menyimpan alamat memori 'angka'

    printf("Nilai angka: %d\n", angka);    // 20
    printf("Via pointer: %d\n", *ptr);     // 20

    ubahNilai(&angka);
    printf("Setelah fungsi: %d\n", angka); // 30
    return 0;
}
```

### Jebakan Umum (Fokus Tracing & UAS)
1. **Tertukar makna `*`:** Tanda `*` saat deklarasi (`int *ptr`) menandakan tipe pointer, sedangkan `*ptr` di baris ekspresi artinya mengambil/mengubah isi nilai di alamat tujuan.
2. **Wild / Uninitialized Pointer:** Langsung melakukan `*ptr = 10` sebelum `ptr` diarahkan ke alamat variabel yang valid (`ptr = &angka`).
3. **Salah kirim argumen ke fungsi pointer:** Memanggil `ubahNilai(angka)` alih-alih `ubahNilai(&angka)`.

---

## Modul 5: Struct (Tipe Data Bentukan)
### Konsep Inti
- `struct` mengelompokkan beberapa variabel dengan tipe data yang berbeda ke dalam satu wadah logis.
- Bisa dikombinasikan dengan array (**Array of Struct**) untuk menyimpan banyak record data (misal: daftar 50 mahasiswa).
- Akses anggota struct biasa menggunakan operator **titik (`.`)**, sedangkan akses melalui pointer ke struct menggunakan operator **panah (`->`)**.

### Sintaks & Contoh Kode (C)
```c
struct Mahasiswa {
    char nim[15];
    char nama[50];
    float nilai;
};

int main() {
    struct Mahasiswa mhs[2]; // Array of struct

    strcpy(mhs[0].nim, "2406123456");
    strcpy(mhs[0].nama, "Raka");
    mhs[0].nilai = 88.5;

    // Akses via pointer struct
    struct Mahasiswa *ptrMhs = &mhs[0];
    printf("%s - %.1f\n", ptrMhs->nama, ptrMhs->nilai);
    return 0;
}
```

### Jebakan Umum (Fokus Tracing & UAS)
1. **Lupa titik koma (`;`)** setelah kurung kurawal tutup `}` pada definisi `struct`.
2. **Salah operator akses:** Menggunakan titik (`.`) pada pointer struct atau panah (`->`) pada variabel struct non-pointer.
3. **Mengisi field string di struct pakai `=`:** Menulis `mhs[0].nama = "Raka";` (seharusnya `strcpy`).

---

## Modul 6: File Handling (I/O File Eksternal)
### Konsep Inti
- Menyimpan dan membaca data secara permanen ke file eksternal (misal `.txt`) agar data tidak hilang saat program ditutup.
- Siklus wajib 3 langkah: **Buka file (`fopen`) -> Baca/Tulis (`fscanf`/`fgets`/`fprintf`) -> Tutup file (`fclose`)**.
- **Mode Akses Utama:**
  - `"r"` (*Read*): Membaca file yang sudah ada (mengembalikan `NULL` jika file tidak ditemukan).
  - `"w"` (*Write*): Membuat file baru atau **menimpa/menghapus seluruh isi lama** jika file sudah ada.
  - `"a"` (*Append*): Menambahkan data baru di baris paling akhir tanpa menghapus isi lama.

### Sintaks & Contoh Kode (C)
```c
FILE *fp;

// 1. Menulis ke file
fp = fopen("rekap_nilai.txt", "w");
if (fp != NULL) {
    fprintf(fp, "Raka 88.5\n");
    fclose(fp);
}

// 2. Membaca dari file
char nama[50];
float nilai;
fp = fopen("rekap_nilai.txt", "r");
if (fp != NULL) {
    while (fscanf(fp, "%s %f", nama, &nilai) != EOF) {
        printf("Nama: %s | Nilai: %.1f\n", nama, nilai);
    }
    fclose(fp);
}
```
*(Catatan Python: Menggunakan `with open("rekap_nilai.txt", "r") as f:` yang otomatis menutup file.)*

### Jebakan Umum (Fokus Tracing & UAS)
1. **Tidak mengecek `fp == NULL`:** Program *crash* saat mencoba membaca file yang belum ada.
2. **Salah pilih mode `"w"` vs `"a"`:** Pakai `"w"` di dalam loop atau saat ingin menambah data sehingga data sebelumnya terhapus semua.
3. **Lupa `fclose(fp)`:** Data di buffer tidak tersimpan sempurna ke dalam file.

---

## Modul 7: Git & GitHub Dasar
### Konsep Inti
- **Version Control System (VCS):** Mencatat riwayat perubahan kode dan mempermudah kolaborasi.
- **3 Area Kerja Lokal + 1 Remote:**
  1. **Working Directory:** Folder proyek tempat file diedit.
  2. **Staging Area (Index):** Daftar perubahan yang siap dicatat (`git add`).
  3. **Local Repository:** Riwayat versi yang tersimpan permanen di komputer lokal (`git commit`).
  4. **Remote Repository (GitHub):** Repositori online untuk backup dan kolaborasi (`git push` / `git pull`).

### Perintah Dasar Wajib
```bash
git init                          # Inisialisasi repo lokal baru
git clone <url-repo>              # Menyalin repo dari GitHub ke lokal
git status                        # Mengecek status file (untracked, modified, staged)
git add <nama-file>               # Memasukkan file spesifik ke Staging Area
git add .                         # Memasukkan semua perubahan ke Staging Area
git commit -m "Pesan commit"      # Menyimpan snapshot dari Staging ke Local Repo
git branch <nama-branch>          # Membuat cabang pengembangan baru
git checkout -b <nama-branch>     # Membuat sekaligus pindah ke branch baru
git push origin <nama-branch>     # Mengunggah commit lokal ke GitHub
git pull origin <nama-branch>     # Mengambil dan menggabungkan update terbaru dari GitHub
```

### Jebakan Umum (Fokus Pemahaman & UAS)
1. **Langsung `git commit` tanpa `git add`:** Perubahan file baru/modifikasi tidak ikut tercatat karena belum masuk *Staging Area*.
2. **Bingung fungsi `git push` vs `git pull`:** Tertukar arah pengiriman data antara lokal dan GitHub.
3. **Bekerja langsung di `main` tanpa `branch`:** Risiko menimpa kode stabil saat mencoba fitur baru.

---

## Studi Kasus Terpadu (Proyek Mini Akhir)
Seluruh modul di atas dihubungkan dalam satu kasus utuh: **"Sistem Rekap Nilai Mahasiswa"**:
1. **Struct (`struct Mahasiswa`)** menyimpan `nim`, `nama`, dan array nilai 3 mata kuliah.
2. **Array of Struct & Array 2D** menyimpan daftar mahasiswa beserta matriks nilainya.
3. **String (`<string.h>`)** digunakan untuk mencari nama mahasiswa (`strcmp`) dan menyalin nama (`strcpy`).
4. **Function & Pointer** menghitung rata-rata nilai dan memperbarui status kelulusan mahasiswa secara *pass by reference*.
5. **File Handling** menyimpan hasil rekap ke `rekap_uas.txt` (`"w"` / `"a"`) dan membacanya kembali (`"r"`).
6. **Git** digunakan untuk menginisialisasi proyek, melakukan *commit* bertahap tiap fitur selesai, dan melakukan *push* ke GitHub.