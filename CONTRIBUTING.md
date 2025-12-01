# Standard Operating Procedure (SOP) Development

Dokumen ini berisi panduan alur kerja (workflow) dan aturan kontribusi untuk tim developer dalam project ini. Harap ikuti langkah-langkah di bawah ini untuk menjaga kebersihan dan keteraturan kode.

## 1. Branching Strategy (Struktur Branch)

Kita menggunakan struktur branch berikut:

- **`/master`**: Branch utama yang berisi kode final/gabungan yang sudah stabil (Production Ready). Jangan push langsung ke branch ini.
- **`/dev/[nama-developer]`**: Branch kerja masing-masing developer.
  - Contoh:
    - `/dev/lakha`
    - `/dev/abid`
    - `/dev/refanda`
    - `/dev/seva`

## 2. Format Commit Message

Setiap commit harus memiliki prefix yang jelas agar mudah dibaca di history. Gunakan format berikut:

`type: deskripsi singkat perubahan`

**Tipe Commit:**
- **`new:`** : Digunakan saat **menambah fitur baru** yang belum ada sebelumnya.
- **`feat:`** : Digunakan saat **mengedit** atau mengubah fitur yang sudah ada.
- **`fix:`** : Digunakan saat memperbaiki **error** atau **bug**.
- **`refactor:`** : Digunakan saat merapikan kode (optimize) tanpa mengubah fungsionalitas (misal: merapikan indentasi, rename variabel).

**Contoh:**
> `new: menambahkan fitur login page`
> `fix: memperbaiki error pada validasi email`

## 3. Development Workflow

Ikuti alur kerja berikut sebelum menggabungkan kode ke master:

1.  **Coding & Commit Lokal**
    Lakukan perubahan di branch masing-masing (`/dev/nama`). Simpan perubahan lokal:
    ```bash
    git add .
    git commit -m "tipe: pesan commit anda"
    ```

2.  **Sync dengan Master (Wajib)**
    Sebelum push, pastikan branch lokal kamu sudah update dengan kondisi `master` terbaru untuk menghindari konflik besar di akhir:
    ```bash
    git pull origin master
    ```
    *Jika terjadi conflict (merge conflict), selesaikan (resolve) conflict tersebut di text editor, lalu commit ulang hasil merge-nya.*

3.  **Push ke Repository**
    Setelah aman dan terupdate, push ke branch remote kamu:
    ```bash
    git push origin /dev/[nama-kamu]
    ```

4.  **Pull Request (PR)**
    - Buka GitHub repository.
    - Buat **Pull Request** dari branch `/dev/[nama-kamu]` ke branch `/master`.
    - Berikan judul dan deskripsi PR yang jelas.
    - Tunggu review atau approval (jika ada) sebelum merge.

---
**Ringkasan Alur:**
`Commit` -> `Git Pull Origin Master` -> `Merge/Resolve Conflict` -> `Commit` -> `Push` -> `Pull Request`