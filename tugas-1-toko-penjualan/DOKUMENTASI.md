# Dokumentasi Sistem Toko Penjualan

## 📋 Daftar Isi
1. [Gambaran Umum](#gambaran-umum)
2. [Struktur Database](#struktur-database)
3. [Tabel-Tabel](#tabel-tabel)
4. [Relasi Antar Tabel](#relasi-antar-tabel)
5. [Panduan Penggunaan](#panduan-penggunaan)

---

## Gambaran Umum

**Sistem Toko Penjualan** adalah sebuah sistem manajemen terintegrasi yang dirancang untuk mengelola operasional toko penjualan. Sistem ini mencakup manajemen pelanggan, karyawan, produk, pesanan, pembelian, dan inventori.

### Fitur Utama:
- ✅ Manajemen Pelanggan
- ✅ Manajemen Karyawan & Hak Akses
- ✅ Manajemen Produk & Inventori
- ✅ Manajemen Pesanan Penjualan
- ✅ Manajemen Pembelian
- ✅ Manajemen Invoice & Pembayaran
- ✅ Laporan Penjualan

---

## Struktur Database

**Nama Database:** `toko_penjualan`  
**Charset:** utf8mb4  
**Engine:** InnoDB

---

## Tabel-Tabel

### 1. **pelanggan** (Customers)
Menyimpan data pelanggan toko penjualan.

| Kolom | Tipe | Deskripsi |
|-------|------|-----------|
| id | INT | ID unik pelanggan (Primary Key) |
| nama_perusahaan | VARCHAR(50) | Nama perusahaan pelanggan |
| nama_depan | VARCHAR(50) | Nama depan pelanggan |
| nama_belakang | VARCHAR(50) | Nama belakang pelanggan |
| email | VARCHAR(50) | Email pelanggan |
| jabatan | VARCHAR(50) | Jabatan pelanggan |
| telepon_bisnis | VARCHAR(25) | Nomor telepon bisnis |
| telepon_rumah | VARCHAR(25) | Nomor telepon rumah |
| telepon_mobile | VARCHAR(25) | Nomor telepon mobile |
| no_fax | VARCHAR(25) | Nomor fax |
| alamat | LONGTEXT | Alamat lengkap |
| kota | VARCHAR(50) | Kota |
| provinsi | VARCHAR(50) | Provinsi |
| kode_pos | VARCHAR(15) | Kode pos |
| negara | VARCHAR(50) | Negara |
| situs_web | LONGTEXT | Situs web |
| catatan | LONGTEXT | Catatan tambahan |
| lampiran | LONGBLOB | File lampiran |

**Indeks:** kota, nama_perusahaan, nama_depan, nama_belakang, kode_pos, provinsi

---

### 2. **karyawan** (Employees)
Menyimpan data karyawan toko penjualan.

| Kolom | Tipe | Deskripsi |
|-------|------|-----------|
| id | INT | ID unik karyawan (Primary Key) |
| nama_perusahaan | VARCHAR(50) | Nama perusahaan |
| nama_depan | VARCHAR(50) | Nama depan |
| nama_belakang | VARCHAR(50) | Nama belakang |
| email | VARCHAR(50) | Email karyawan |
| jabatan | VARCHAR(50) | Jabatan karyawan |
| telepon_bisnis | VARCHAR(25) | Nomor telepon bisnis |
| telepon_rumah | VARCHAR(25) | Nomor telepon rumah |
| telepon_mobile | VARCHAR(25) | Nomor telepon mobile |
| no_fax | VARCHAR(25) | Nomor fax |
| alamat | LONGTEXT | Alamat lengkap |
| kota | VARCHAR(50) | Kota |
| provinsi | VARCHAR(50) | Provinsi |
| kode_pos | VARCHAR(15) | Kode pos |
| negara | VARCHAR(50) | Negara |
| situs_web | LONGTEXT | Situs web|
| catatan | LONGTEXT | Catatan |
| lampiran | LONGBLOB | File lampiran |

**Indeks:** kota, nama_perusahaan, nama_depan, nama_belakang, kode_pos, provinsi

---

### 3. **hak_akses** (Privileges)
Mendefinisikan hak akses yang dapat diberikan kepada karyawan.

| Kolom | Tipe | Deskripsi |
|-------|------|-----------|
| id | INT | ID unik hak akses (Primary Key) |
| nama_hak_akses | VARCHAR(50) | Nama hak akses |

**Contoh:** admin, user, quality_check, manager

---

### 4. **karyawan_hak_akses** (Employee Privileges)
Relasi many-to-many antara karyawan dan hak akses.

| Kolom | Tipe | Deskripsi |
|-------|------|-----------|
| karyawan_id | INT | ID karyawan (FK) |
| hak_akses_id | INT | ID hak akses (FK) |

**Primary Key:** karyawan_id + hak_akses_id

---

### 5. **jenis_transaksi_inventori** (Inventory Transaction Types)
Mendefinisikan jenis-jenis transaksi inventori.

| Kolom | Tipe | Deskripsi |
|-------|------|-----------|
| id | TINYINT | ID jenis transaksi (Primary Key) |
| nama_jenis | VARCHAR(50) | Nama jenis transaksi |

**Contoh:** 1=Penerimaan, 2=Penjualan, 3=Penyesuaian, 4=Return

---

### 6. **perusahaan_pengiriman** (Shippers)
Menyimpan data perusahaan pengiriman.

| Kolom | Tipe | Deskripsi |
|-------|------|-----------|
| id | INT | ID unik (Primary Key) |
| nama_perusahaan | VARCHAR(50) | Nama perusahaan |
| nama_depan | VARCHAR(50) | Nama depan |
| nama_belakang | VARCHAR(50) | Nama belakang |
| email | VARCHAR(50) | Email |
| jabatan | VARCHAR(50) | Jabatan |
| telepon_bisnis | VARCHAR(25) | Telepon bisnis |
| telepon_rumah | VARCHAR(25) | Telepon rumah |
| telepon_mobile | VARCHAR(25) | Telepon mobile |
| no_fax | VARCHAR(25) | Nomor fax |
| alamat | LONGTEXT | Alamat lengkap |
| kota | VARCHAR(50) | Kota |
| provinsi | VARCHAR(50) | Provinsi |
| kode_pos | VARCHAR(15) | Kode pos |
| negara | VARCHAR(50) | Negara |
| situs_web | LONGTEXT | Situs web |
| catatan | LONGTEXT | Catatan |
| lampiran | LONGBLOB | File lampiran |

---

### 7. **produk** (Products)
Menyimpan data produk yang dijual.

| Kolom | Tipe | Deskripsi |
|-------|------|-----------|
| id | INT | ID unik produk (Primary Key) |
| kode_produk | VARCHAR(25) | Kode produk unik |
| nama_produk | VARCHAR(50) | Nama produk |
| deskripsi | LONGTEXT | Deskripsi detail produk |
| harga_standar | DECIMAL(19,4) | Harga standar/cost |
| harga_jual | DECIMAL(19,4) | Harga jual produk |
| level_pemesanan_ulang | INT | Tingkat stok minimal |
| level_target | INT | Tingkat stok target |
| jumlah_per_unit | VARCHAR(50) | Satuan penjualan |
| dihentikan | TINYINT | 0=Aktif, 1=Dihentikan |
| jumlah_pemesanan_minimum | INT | Minimum order quantity |
| kategori | VARCHAR(50) | Kategori produk |
| ids_supplier | LONGTEXT | ID-ID supplier |
| lampiran | LONGBLOB | File lampiran |

**Indeks:** kode_produk

---

### 8. **pemasok** (Suppliers)
Menyimpan data pemasok/supplier produk.

| Kolom | Tipe | Deskripsi |
|-------|------|-----------|
| id | INT | ID unik (Primary Key) |
| nama_perusahaan | VARCHAR(50) | Nama perusahaan supplier |
| nama_depan | VARCHAR(50) | Nama depan |
| nama_belakang | VARCHAR(50) | Nama belakang |
| email | VARCHAR(50) | Email |
| jabatan | VARCHAR(50) | Jabatan |
| telepon_bisnis | VARCHAR(25) | Telepon bisnis |
| telepon_rumah | VARCHAR(25) | Telepon rumah |
| telepon_mobile | VARCHAR(25) | Telepon mobile |
| no_fax | VARCHAR(25) | Nomor fax |
| alamat | LONGTEXT | Alamat lengkap |
| kota | VARCHAR(50) | Kota |
| provinsi | VARCHAR(50) | Provinsi |
| kode_pos | VARCHAR(15) | Kode pos |
| negara | VARCHAR(50) | Negara |
| situs_web | LONGTEXT | Situs web |
| catatan | LONGTEXT | Catatan |
| lampiran | LONGBLOB | File lampiran |

---

### 9. **status_pajak_pesanan** (Orders Tax Status)
Status pajak untuk pesanan penjualan.

| Kolom | Tipe | Deskripsi |
|-------|------|-----------|
| id | TINYINT | ID status (Primary Key) |
| nama_status_pajak | VARCHAR(50) | Nama status pajak |

**Contoh:** 0=Tidak Dipungut, 1=Dipungut, 2=Exempt

---

### 10. **status_pesanan** (Orders Status)
Status pesanan penjualan.

| Kolom | Tipe | Deskripsi |
|-------|------|-----------|
| id | TINYINT | ID status (Primary Key) |
| nama_status | VARCHAR(50) | Nama status |

**Contoh:** 0=Pending, 1=Process, 2=Shipped, 3=Delivered, 4=Cancelled

---

### 11. **pesanan** (Orders)
Menyimpan data pesanan penjualan dari pelanggan.

| Kolom | Tipe | Deskripsi |
|-------|------|-----------|
| id | INT | ID pesanan (Primary Key) |
| karyawan_id | INT | ID karyawan (FK) |
| pelanggan_id | INT | ID pelanggan (FK) |
| tanggal_pesanan | DATETIME | Tanggal pesanan dibuat |
| tanggal_pengiriman | DATETIME | Tanggal pengiriman |
| perusahaan_pengiriman_id | INT | ID perusahaan pengiriman (FK) |
| nama_pengiriman | VARCHAR(50) | Nama pengguna pengiriman |
| alamat_pengiriman | LONGTEXT | Alamat pengiriman |
| kota_pengiriman | VARCHAR(50) | Kota pengiriman |
| provinsi_pengiriman | VARCHAR(50) | Provinsi pengiriman |
| kode_pos_pengiriman | VARCHAR(50) | Kode pos pengiriman |
| negara_pengiriman | VARCHAR(50) | Negara pengiriman |
| biaya_pengiriman | DECIMAL(19,4) | Biaya pengiriman |
| pajak | DECIMAL(19,4) | Jumlah pajak |
| jenis_pembayaran | VARCHAR(50) | Jenis pembayaran |
| tanggal_pembayaran | DATETIME | Tanggal pembayaran |
| catatan | LONGTEXT | Catatan pesanan |
| tarif_pajak | DOUBLE | Tarif pajak (%) |
| status_pajak_id | TINYINT | ID status pajak (FK) |
| status_id | TINYINT | ID status pesanan (FK) |

---

### 12. **status_pesanan_pembelian** (Purchase Order Status)
Status pesanan pembelian dari supplier.

| Kolom | Tipe | Deskripsi |
|-------|------|-----------|
| id | INT | ID status (Primary Key) |
| status | VARCHAR(50) | Nama status |

---

### 13. **pesanan_pembelian** (Purchase Orders)
Pesanan pembelian ke supplier.

| Kolom | Tipe | Deskripsi |
|-------|------|-----------|
| id | INT | ID pesanan pembelian (Primary Key) |
| pemasok_id | INT | ID pemasok (FK) |
| dibuat_oleh | INT | ID karyawan pembuat (FK) |
| tanggal_pembuatan | DATETIME | Tanggal pembuatan |
| tanggal_pengajuan | DATETIME | Tanggal pengajuan |
| status_id | INT | ID status (FK) |
| tanggal_diharapkan | DATETIME | Tanggal kedatangan diharapkan |
| biaya_pengiriman | DECIMAL(19,4) | Biaya pengiriman |
| pajak | DECIMAL(19,4) | Pajak |
| tanggal_pembayaran | DATETIME | Tanggal pembayaran |
| jumlah_pembayaran | DECIMAL(19,4) | Jumlah pembayaran |
| metode_pembayaran | VARCHAR(50) | Metode pembayaran |
| catatan | LONGTEXT | Catatan |
| disetujui_oleh | INT | ID karyawan penyetuju |
| tanggal_persetujuan | DATETIME | Tanggal persetujuan |
| diajukan_oleh | INT | ID karyawan pengaju |

---

### 14. **transaksi_inventori** (Inventory Transactions)
Mencatat setiap transaksi perubahan inventori.

| Kolom | Tipe | Deskripsi |
|-------|------|-----------|
| id | INT | ID transaksi (Primary Key) |
| jenis_transaksi | TINYINT | ID jenis transaksi (FK) |
| tanggal_transaksi_dibuat | DATETIME | Tanggal transaksi dibuat |
| tanggal_transaksi_diubah | DATETIME | Tanggal transaksi diubah |
| produk_id | INT | ID produk (FK) |
| jumlah | INT | Jumlah item |
| pesanan_pembelian_id | INT | ID pesanan pembelian (FK) |
| pesanan_pelanggan_id | INT | ID pesanan pelanggan (FK) |
| komentar | VARCHAR(255) | Komentar transaksi |

---

### 15. **invoice** (Invoices)
Invoice untuk pesanan penjualan.

| Kolom | Tipe | Deskripsi |
|-------|------|-----------|
| id | INT | ID invoice (Primary Key) |
| pesanan_id | INT | ID pesanan (FK) |
| tanggal_invoice | DATETIME | Tanggal invoice |
| tanggal_jatuh_tempo | DATETIME | Tanggal jatuh tempo pembayaran |
| pajak | DECIMAL(19,4) | Pajak |
| pengiriman | DECIMAL(19,4) | Biaya pengiriman |
| jumlah_terhutang | DECIMAL(19,4) | Jumlah total terhutang |

---

### 16. **detail_pesanan** (Order Details)
Detail item dalam setiap pesanan penjualan.

| Kolom | Tipe | Deskripsi |
|-------|------|-----------|
| id | INT | ID detail (Primary Key) |
| pesanan_id | INT | ID pesanan (FK) |
| produk_id | INT | ID produk (FK) |
| jumlah | DECIMAL(18,4) | Jumlah item |
| harga_unit | DECIMAL(19,4) | Harga unit |
| diskon | DOUBLE | Diskon (%) |
| status_id | INT | ID status (FK) |
| tanggal_dialokasikan | DATETIME | Tanggal dialokasikan |
| pesanan_pembelian_id | INT | ID pesanan pembelian |
| inventori_id | INT | ID transaksi inventori |

---

### 17. **status_detail_pesanan** (Order Details Status)
Status untuk setiap detail pesanan.

| Kolom | Tipe | Deskripsi |
|-------|------|-----------|
| id | INT | ID status (Primary Key) |
| nama_status | VARCHAR(50) | Nama status |

---

### 18. **detail_pesanan_pembelian** (Purchase Order Details)
Detail item dalam pesanan pembelian.

| Kolom | Tipe | Deskripsi |
|-------|------|-----------|
| id | INT | ID detail (Primary Key) |
| pesanan_pembelian_id | INT | ID pesanan pembelian (FK) |
| produk_id | INT | ID produk (FK) |
| jumlah | DECIMAL(18,4) | Jumlah |
| harga_unit_satuan | DECIMAL(19,4) | Harga per unit |
| tanggal_diterima | DATETIME | Tanggal diterima |
| diposting_ke_inventori | TINYINT | Sudah diposting ke inventori? |
| inventori_id | INT | ID transaksi inventori |

---

### 19. **laporan_penjualan** (Sales Reports)
Konfigurasi laporan penjualan.

| Kolom | Tipe | Deskripsi |
|-------|------|-----------|
| grup_berdasarkan | VARCHAR(50) | Kelompok laporan (Primary Key) |
| tampilan | VARCHAR(50) | Tampilan laporan |
| judul | VARCHAR(50) | Judul laporan |
| sumber_filter_baris | LONGTEXT | Filter query |
| default_kolom | TINYINT | Default? |

---

## Relasi Antar Tabel

### Diagram ERD (Entity Relationship Diagram)

```
KARYAWAN (1) ─────────────── (N) PESANAN
    │                          │
    ├─ (N) KARYAWAN_HAK_AKSES  └─ (N) INVOICE
    │        │                      
    │        └─ HAK_AKSES      PELANGGAN (1) ───────── (N) PESANAN
    │                                              
    └─ (N) PESANAN_PEMBELIAN
         │
         └─ PEMASOK (1) ──────────────┐
                                      │
PRODUK ──────────────────────────────┴─ (N) DETAIL_PESANAN_PEMBELIAN
  │                                        │
  ├─ (N) DETAIL_PESANAN ────────────────┘
  │       │
  │       └─ (N) TRANSAKSI_INVENTORI
  │
  └─ (N) TRANSAKSI_INVENTORI

PERUSAHAAN_PENGIRIMAN (1) ───────── (N) PESANAN

JENIS_TRANSAKSI_INVENTORI (1) ───────── (N) TRANSAKSI_INVENTORI

STATUS_PAJAK_PESANAN (1) ───────── (N) PESANAN
STATUS_PESANAN (1) ───────── (N) PESANAN
STATUS_DETAIL_PESANAN (1) ───────── (N) DETAIL_PESANAN
STATUS_PESANAN_PEMBELIAN (1) ───────── (N) PESANAN_PEMBELIAN
```

---

## Panduan Penggunaan

### Alur Proses Penjualan

1. **Pendaftaran Pelanggan**
   - Tambah data pelanggan di tabel `pelanggan`

2. **Pemesanan**
   - Buat pesanan di tabel `pesanan` dengan referensi pelanggan dan karyawan
   - Tambah detail item di tabel `detail_pesanan`

3. **Pengiriman**
   - Update status pengiriman di tabel `pesanan`
   - Catat informasi pengiriman (perusahaan, alamat, tanggal)

4. **Invoice & Pembayaran**
   - Generate invoice di tabel `invoice`
   - Catat pembayaran di tabel `pesanan`

5. **Inventori**
   - Setiap transaksi inventory dicatat di `transaksi_inventori`
   - Update stok produk untuk setiap penjualan

### Alur Proses Pembelian

1. **Pengajuan Pesanan Pembelian**
   - Buat pesanan pembelian di tabel `pesanan_pembelian`
   - Tambah detail item di `detail_pesanan_pembelian`

2. **Persetujuan**
   - Update status menjadi "Disetujui" oleh manajer

3. **Penerimaan Barang**
   - Catat tanggal penerimaan di `detail_pesanan_pembelian`
   - Buat transaksi inventori untuk penerimaan

4. **Pembayaran**
   - Update informasi pembayaran di `pesanan_pembelian`

---

## Catatan Penting

- ✅ Semua tabel menggunakan InnoDB untuk mendukung foreign key
- ✅ Charset UTF8MB4 untuk support karakter Indonesia & internasional
- ✅ Foreign key constraints enforce referential integrity
- ✅ Indeks dibuat untuk kolom yang sering di-query

---

**Versi:** 1.0  
**Tanggal:** 2026-03-06  
**Deskripsi:** Dokumentasi Sistem Toko Penjualan
