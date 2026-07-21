# Alur Kerja Sistem (System Flow) Perpustakaan Digital

Sistem perpustakaan digital ini dirancang dengan alur kerja yang memisahkan antara **Pemesanan (Booking)** oleh pengguna dan **Peminjaman Resmi (Loan)** yang disetujui oleh admin. Berikut adalah alur lengkap dari awal hingga akhir.

---

## 1. Registrasi & Autentikasi Pengguna
* **Pengunjung Baru:** Mendaftar (*Register*) dengan mengisi nama, email, dan password. Sistem akan menyimpan password dalam bentuk terenkripsi (*hashed*) di MongoDB dan memberikan peran secara *default* sebagai `"user"`.
* **Login:** Pengguna atau Admin masuk (*Login*) menggunakan email dan password. Sistem akan mengecek kecocokan data. Jika rolenya `"admin"`, ia akan memiliki akses penuh ke Dashboard Admin.

## 2. Pencarian & Eksplorasi Buku
* **Pencarian Cepat:** Pengguna mengetik judul, penulis, atau deskripsi buku.
* **Proses Backend:** API secara cerdas meneruskan pencarian ke **Elasticsearch**. Hasil pencarian akan menoleransi *typo* (salah ketik) dan mengembalikan daftar buku yang paling relevan.
* **Pengecekan Stok:** Pengguna dapat melihat detail buku. Jika stok (`stok > 0`), tombol pesan/booking akan aktif.

## 3. Pemesanan Buku (Booking) oleh Pengguna
* **Pengajuan Booking:** Pengguna memilih buku, menentukan tanggal pinjam, tanggal kembali (maksimal 1 bulan), dan memberikan catatan opsional.
* **Validasi:** Sistem mengecek:
  * Apakah ID buku valid?
  * Apakah stok masih ada?
  * Apakah pengguna sudah punya pesanan *pending* untuk buku yang sama? (Dilarang dobel pesan).
* **Status "Pending":** Data masuk ke *collection* `bookings` di MongoDB dengan status awal **"pending"**. Pada tahap ini, **stok buku belum dikurangi**.

## 4. Persetujuan Admin (Booking Approval)
Admin membuka halaman Dashboard dan melihat daftar Booking yang masuk (status *pending*). Admin memiliki dua opsi:

**Opsi A: Ditolak (Rejected)**
* Admin menolak pesanan dan (opsional) memberikan pesan penolakan.
* Status booking berubah menjadi **"rejected"**.
* Alur selesai untuk pesanan ini.

**Opsi B: Disetujui (Confirmed)**
* Admin menyetujui pesanan. Status booking diubah menjadi **"confirmed"**.
* **Otomatisasi Sistem:** Ketika status disetujui, backend akan secara **otomatis** memanggil modul Peminjaman (`loan_service.py`) untuk:
  1. Membuat data **Loan** resmi dengan status **"dipinjam"**.
  2. **Mengurangi stok buku** sebanyak 1 di *collection* `books`. (Baru di tahap ini stok berkurang).

## 5. Pengembalian Buku (Return Book)
* **Proses Kembalikan:** Saat pengguna mengembalikan buku secara fisik, Admin akan menekan tombol "Kembalikan Buku" pada data Peminjaman (*Loans*) di Dashboard.
* **Perubahan Status:** Sistem mengubah status *Loan* dari `"dipinjam"` menjadi **"dikembalikan"**.
* **Restorasi Stok:** Sistem secara otomatis **menambahkan kembali (+1) stok buku** tersebut di *collection* `books`.
* **Validasi Keamanan:** Sistem memiliki pengecekan ganda agar buku yang sudah dikembalikan tidak bisa ditekan tombol "Kembalikan" lagi (mencegah manipulasi stok).

---

## Ringkasan Alur Visual (Life-Cycle Buku)

```mermaid
stateDiagram-v2
    [*] --> CariBuku: Pengguna Mencari Buku (Elasticsearch)
    CariBuku --> RequestBooking: Stok Ada
    
    state RequestBooking {
        direction LR
        Booking_Pending: Status "Pending"
        Note right of Booking_Pending: Stok belum dipotong
    }

    RequestBooking --> Rejected: Admin Menolak
    Rejected --> [*]

    RequestBooking --> Confirmed: Admin Menyetujui
    
    state Confirmed {
        direction LR
        Loan_Created: Data Loan "Dipinjam"
        Note right of Loan_Created: Stok Buku - 1
    }

    Confirmed --> Dikembalikan: Pengguna Mengembalikan
    
    state Dikembalikan {
        direction LR
        Loan_Returned: Data Loan "Dikembalikan"
        Note right of Loan_Returned: Stok Buku + 1
    }
    
    Dikembalikan --> [*]
```
