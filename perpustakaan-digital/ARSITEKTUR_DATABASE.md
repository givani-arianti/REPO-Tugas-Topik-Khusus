# Arsitektur Database & Pencarian: Perpustakaan Digital

Dokumen ini menjelaskan alur kerja dan integrasi antara **MongoDB** (sebagai database utama) dan **Elasticsearch** (sebagai mesin pencari cerdas) di dalam sistem Perpustakaan Digital.

## 1. Peran Masing-Masing Teknologi

### MongoDB (Primary Database)
* **Fungsi:** Bertindak sebagai sumber kebenaran utama (*Source of Truth*) untuk seluruh entitas sistem (User, Buku, Peminjaman, dll).
* **Karakteristik:** Menggunakan driver `motor` (asynchronous) sehingga proses I/O tidak memblokir aplikasi (performa tinggi).
* **Siklus Data:** Semua operasi penambahan, perubahan, atau penghapusan data selalu dieksekusi pertama kali di MongoDB.

### Elasticsearch (Search Engine)
* **Fungsi:** Digunakan secara khusus dan eksklusif untuk fitur **Pencarian Buku**.
* **Karakteristik:** Sangat cepat dalam pencarian teks panjang (*full-text search*).
* **Fitur Pintar:** Menggunakan `multi_match` dan `fuzziness: AUTO`, yang memungkinkan sistem menemukan buku yang relevan meskipun pengguna melakukan salah ketik (*typo*). Bobot pencarian juga diatur (*boosting*) sehingga pencarian pada field Judul dan Penulis lebih diutamakan daripada Deskripsi.

---

## 2. Alur Menambahkan / Mengubah Buku (Write Flow)

Saat Admin menginput atau mengubah buku baru di Dashboard:

```mermaid
sequenceDiagram
    participant Admin as Admin (Frontend)
    participant API as FastAPI Backend
    participant Mongo as MongoDB (Database)
    participant Elastic as Elasticsearch (Search)

    Admin->>API: 1. Submit Data Buku Baru
    API->>Mongo: 2. Simpan Data Asli (insert_one)
    Mongo-->>API: 3. Kembalikan ID Unik (ObjectId)
    Note over API, Elastic: Sistem memformat data (hapus _id) agar cocok
    API->>Elastic: 4. Buat Index / Duplikat Data Buku (index_book)
    Elastic-->>API: 5. Konfirmasi Tersimpan
    API-->>Admin: 6. Response Sukses "Buku Berhasil Ditambahkan"
```

**Penjelasan detail:**
1. Data buku baru disubmit ke backend FastAPI.
2. Fungsi `create_book` atau `update_book` akan menyimpan data tersebut secara permanen ke MongoDB.
3. Setelah MongoDB merespon sukses, backend menyalin data tersebut (tanpa `_id` spesifik Mongo).
4. Salinan data dikirim ke Elasticsearch untuk di-index (didaftarkan ke dalam sistem pencarian cepat).
5. Setelah kedua sistem tersinkronisasi, barulah response sukses dikembalikan ke pengguna.

---

## 3. Alur Pencarian Buku (Read/Search Flow)

Saat Pengunjung atau Admin mencari buku (misalnya salah ketik "Laskar Plangi"):

```mermaid
sequenceDiagram
    participant User as Pengunjung (Frontend)
    participant API as FastAPI Backend
    participant Elastic as Elasticsearch (Search)
    participant Mongo as MongoDB (Database)

    User->>API: 1. Ketik kata kunci pencarian
    API->>Elastic: 2. Query Pencarian (Multi-match, Fuzziness: AUTO)
    Note over Elastic: Mencari kecocokan di judul, penulis, deskripsi. Toleransi typo aktif.
    Elastic-->>API: 3. Kembalikan Hasil Paling Relevan (Ranking)
    API-->>User: 4. Tampilkan Daftar Buku di Layar
    Note over API, Mongo: MongoDB TIDAK DIGUNAKAN saat pencarian teks!
```

**Penjelasan detail:**
1. Pengunjung mengetik kata kunci.
2. API merutekan permintaan pencarian ini **hanya** ke Elasticsearch (melewati MongoDB sepenuhnya).
3. Elasticsearch mencari kecocokan pada atribut `judul` (x3 prioritas), `penulis` (x2 prioritas), dan `deskripsi`, sembari memaklumi salah ejaan (*fuzziness*).
4. Hasil yang terurut dari skor relevansi tertinggi dikembalikan langsung ke antarmuka pengunjung dalam waktu sepersekian milidetik.

## Kesimpulan

Arsitektur CQRS (*Command Query Responsibility Segregation*) sederhana ini memastikan:
- **Integritas Data:** Terjaga utuh di MongoDB.
- **Performa & UX:** Sangat responsif berkat kecepatan Elasticsearch di sisi baca/pencarian, membuat sistem tidak mudah kelebihan beban ketika ukuran database membesar.
