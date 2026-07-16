# 🚀 Panduan Cepat - Export Diagram PlantUML ke PNG

## Langkah Mudah untuk Extract Gambar Diagram

### Opsi 1: Menggunakan VS Code (Recommended ✅)

1. **Buka file**: Double-click `toko_penjualan_erd.puml` di folder
   
2. **Preview Diagram**:
   - Tekan `Alt + D` 
   - Atau klik kanan file → "PlantUML: Preview"
   - Diagram akan muncul di panel kanan

3. **Export ke PNG**:
   - Tekan `Alt + Shift + E` 
   - Atau klik kanan file → "PlantUML: Export Current Diagram"
   - Pilih folder tempat simpan (default: folder yang sama)
   - Tunggu beberapa detik
   - File `toko_penjualan_erd.png` akan otomatis tersimpan! ✅

### Opsi 2: Online Method

Jika tidak bisa export dari VS Code:

1. Buka website: https://www.plantuml.com/plantuml/uml/
2. Copy seluruh isi file `toko_penjualan_erd.puml`
3. Paste ke text area
4. Diagram muncul otomatis
5. Klik "PNG" atau "Download as PNG"
6. File PNG downloaded

### Opsi 3: Command Line (Advanced)

Jika sudah install PlantUML di system:
```bash
cd "d:\toko penjualan"
plantuml toko_penjualan_erd.puml -o . -tpng
```

---

## Hasil Akhir yang Didapat:

✅ **toko_penjualan.sql** - Database ready to import  
✅ **DOKUMENTASI.md** - Deskripsi lengkap semua tabel  
✅ **toko_penjualan_erd.png** - Diagram visual (setelah export)  
✅ **README.md** - Panduan setup & penggunaan  
✅ **Folder lengkap siap untuk presentasi ke dosen** 🎓

---

## Tips untuk Dosen:

Ketika presentasi, jelaskan:
1. Database schema berdasarkan Northwind
2. Dimodifikasi dengan nama Indonesia: `toko_penjualan`
3. Terdiri dari 19 tabel dengan relasi lengkap
4. Mendukung proses bisnis: penjualan, pembelian, inventori, invoice

---

**Selesai! Siap submit ke dosen!** ✅
