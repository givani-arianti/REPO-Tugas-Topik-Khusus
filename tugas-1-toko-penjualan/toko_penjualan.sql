SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0;
SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0;
SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='TRADITIONAL,ALLOW_INVALID_DATES';

DROP SCHEMA IF EXISTS `toko_penjualan` ;
CREATE SCHEMA IF NOT EXISTS `toko_penjualan` DEFAULT CHARACTER SET utf8mb4 ;
USE `toko_penjualan` ;

-- -----------------------------------------------------
-- Table `toko_penjualan`.`pelanggan` (Customers)
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `toko_penjualan`.`pelanggan` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `nama_perusahaan` VARCHAR(50) NULL DEFAULT NULL,
  `nama_belakang` VARCHAR(50) NULL DEFAULT NULL,
  `nama_depan` VARCHAR(50) NULL DEFAULT NULL,
  `email` VARCHAR(50) NULL DEFAULT NULL,
  `jabatan` VARCHAR(50) NULL DEFAULT NULL,
  `telepon_bisnis` VARCHAR(25) NULL DEFAULT NULL,
  `telepon_rumah` VARCHAR(25) NULL DEFAULT NULL,
  `telepon_mobile` VARCHAR(25) NULL DEFAULT NULL,
  `no_fax` VARCHAR(25) NULL DEFAULT NULL,
  `alamat` LONGTEXT NULL DEFAULT NULL,
  `kota` VARCHAR(50) NULL DEFAULT NULL,
  `provinsi` VARCHAR(50) NULL DEFAULT NULL,
  `kode_pos` VARCHAR(15) NULL DEFAULT NULL,
  `negara` VARCHAR(50) NULL DEFAULT NULL,
  `situs_web` LONGTEXT NULL DEFAULT NULL,
  `catatan` LONGTEXT NULL DEFAULT NULL,
  `lampiran` LONGBLOB NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  INDEX `kota` (`kota` ASC),
  INDEX `nama_perusahaan` (`nama_perusahaan` ASC),
  INDEX `nama_depan` (`nama_depan` ASC),
  INDEX `nama_belakang` (`nama_belakang` ASC),
  INDEX `kode_pos` (`kode_pos` ASC),
  INDEX `provinsi` (`provinsi` ASC))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4;


-- -----------------------------------------------------
-- Table `toko_penjualan`.`karyawan` (Employees)
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `toko_penjualan`.`karyawan` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `nama_perusahaan` VARCHAR(50) NULL DEFAULT NULL,
  `nama_belakang` VARCHAR(50) NULL DEFAULT NULL,
  `nama_depan` VARCHAR(50) NULL DEFAULT NULL,
  `email` VARCHAR(50) NULL DEFAULT NULL,
  `jabatan` VARCHAR(50) NULL DEFAULT NULL,
  `telepon_bisnis` VARCHAR(25) NULL DEFAULT NULL,
  `telepon_rumah` VARCHAR(25) NULL DEFAULT NULL,
  `telepon_mobile` VARCHAR(25) NULL DEFAULT NULL,
  `no_fax` VARCHAR(25) NULL DEFAULT NULL,
  `alamat` LONGTEXT NULL DEFAULT NULL,
  `kota` VARCHAR(50) NULL DEFAULT NULL,
  `provinsi` VARCHAR(50) NULL DEFAULT NULL,
  `kode_pos` VARCHAR(15) NULL DEFAULT NULL,
  `negara` VARCHAR(50) NULL DEFAULT NULL,
  `situs_web` LONGTEXT NULL DEFAULT NULL,
  `catatan` LONGTEXT NULL DEFAULT NULL,
  `lampiran` LONGBLOB NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  INDEX `kota` (`kota` ASC),
  INDEX `nama_perusahaan` (`nama_perusahaan` ASC),
  INDEX `nama_depan` (`nama_depan` ASC),
  INDEX `nama_belakang` (`nama_belakang` ASC),
  INDEX `kode_pos` (`kode_pos` ASC),
  INDEX `provinsi` (`provinsi` ASC))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4;


-- -----------------------------------------------------
-- Table `toko_penjualan`.`hak_akses` (Privileges)
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `toko_penjualan`.`hak_akses` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `nama_hak_akses` VARCHAR(50) NULL DEFAULT NULL,
  PRIMARY KEY (`id`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4;


-- -----------------------------------------------------
-- Table `toko_penjualan`.`karyawan_hak_akses` (Employee Privileges)
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `toko_penjualan`.`karyawan_hak_akses` (
  `karyawan_id` INT(11) NOT NULL,
  `hak_akses_id` INT(11) NOT NULL,
  PRIMARY KEY (`karyawan_id`, `hak_akses_id`),
  INDEX `karyawan_id` (`karyawan_id` ASC),
  INDEX `hak_akses_id` (`hak_akses_id` ASC),
  INDEX `hak_akses_id_2` (`hak_akses_id` ASC),
  CONSTRAINT `fk_karyawan_hak_akses_karyawan1`
    FOREIGN KEY (`karyawan_id`)
    REFERENCES `toko_penjualan`.`karyawan` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_karyawan_hak_akses_hak_akses1`
    FOREIGN KEY (`hak_akses_id`)
    REFERENCES `toko_penjualan`.`hak_akses` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4;


-- -----------------------------------------------------
-- Table `toko_penjualan`.`jenis_transaksi_inventori` (Inventory Transaction Types)
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `toko_penjualan`.`jenis_transaksi_inventori` (
  `id` TINYINT(4) NOT NULL,
  `nama_jenis` VARCHAR(50) NOT NULL,
  PRIMARY KEY (`id`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4;


-- -----------------------------------------------------
-- Table `toko_penjualan`.`perusahaan_pengiriman` (Shippers)
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `toko_penjualan`.`perusahaan_pengiriman` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `nama_perusahaan` VARCHAR(50) NULL DEFAULT NULL,
  `nama_belakang` VARCHAR(50) NULL DEFAULT NULL,
  `nama_depan` VARCHAR(50) NULL DEFAULT NULL,
  `email` VARCHAR(50) NULL DEFAULT NULL,
  `jabatan` VARCHAR(50) NULL DEFAULT NULL,
  `telepon_bisnis` VARCHAR(25) NULL DEFAULT NULL,
  `telepon_rumah` VARCHAR(25) NULL DEFAULT NULL,
  `telepon_mobile` VARCHAR(25) NULL DEFAULT NULL,
  `no_fax` VARCHAR(25) NULL DEFAULT NULL,
  `alamat` LONGTEXT NULL DEFAULT NULL,
  `kota` VARCHAR(50) NULL DEFAULT NULL,
  `provinsi` VARCHAR(50) NULL DEFAULT NULL,
  `kode_pos` VARCHAR(15) NULL DEFAULT NULL,
  `negara` VARCHAR(50) NULL DEFAULT NULL,
  `situs_web` LONGTEXT NULL DEFAULT NULL,
  `catatan` LONGTEXT NULL DEFAULT NULL,
  `lampiran` LONGBLOB NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  INDEX `kota` (`kota` ASC),
  INDEX `nama_perusahaan` (`nama_perusahaan` ASC),
  INDEX `nama_depan` (`nama_depan` ASC),
  INDEX `nama_belakang` (`nama_belakang` ASC),
  INDEX `kode_pos` (`kode_pos` ASC),
  INDEX `provinsi` (`provinsi` ASC))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4;


-- -----------------------------------------------------
-- Table `toko_penjualan`.`status_pajak_pesanan` (Orders Tax Status)
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `toko_penjualan`.`status_pajak_pesanan` (
  `id` TINYINT(4) NOT NULL,
  `nama_status_pajak` VARCHAR(50) NOT NULL,
  PRIMARY KEY (`id`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4;


-- -----------------------------------------------------
-- Table `toko_penjualan`.`status_pesanan` (Orders Status)
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `toko_penjualan`.`status_pesanan` (
  `id` TINYINT(4) NOT NULL,
  `nama_status` VARCHAR(50) NOT NULL,
  PRIMARY KEY (`id`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4;


-- -----------------------------------------------------
-- Table `toko_penjualan`.`pesanan` (Orders)
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `toko_penjualan`.`pesanan` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `karyawan_id` INT(11) NULL DEFAULT NULL,
  `pelanggan_id` INT(11) NULL DEFAULT NULL,
  `tanggal_pesanan` DATETIME NULL DEFAULT NULL,
  `tanggal_pengiriman` DATETIME NULL DEFAULT NULL,
  `perusahaan_pengiriman_id` INT(11) NULL DEFAULT NULL,
  `nama_pengiriman` VARCHAR(50) NULL DEFAULT NULL,
  `alamat_pengiriman` LONGTEXT NULL DEFAULT NULL,
  `kota_pengiriman` VARCHAR(50) NULL DEFAULT NULL,
  `provinsi_pengiriman` VARCHAR(50) NULL DEFAULT NULL,
  `kode_pos_pengiriman` VARCHAR(50) NULL DEFAULT NULL,
  `negara_pengiriman` VARCHAR(50) NULL DEFAULT NULL,
  `biaya_pengiriman` DECIMAL(19,4) NULL DEFAULT '0.0000',
  `pajak` DECIMAL(19,4) NULL DEFAULT '0.0000',
  `jenis_pembayaran` VARCHAR(50) NULL DEFAULT NULL,
  `tanggal_pembayaran` DATETIME NULL DEFAULT NULL,
  `catatan` LONGTEXT NULL DEFAULT NULL,
  `tarif_pajak` DOUBLE NULL DEFAULT '0',
  `status_pajak_id` TINYINT(4) NULL DEFAULT NULL,
  `status_id` TINYINT(4) NULL DEFAULT '0',
  PRIMARY KEY (`id`),
  INDEX `pelanggan_id` (`pelanggan_id` ASC),
  INDEX `karyawan_id` (`karyawan_id` ASC),
  INDEX `id` (`id` ASC),
  INDEX `perusahaan_pengiriman_id` (`perusahaan_pengiriman_id` ASC),
  INDEX `status_pajak` (`status_pajak_id` ASC),
  INDEX `kode_pos_pengiriman` (`kode_pos_pengiriman` ASC),
  CONSTRAINT `fk_pesanan_pelanggan`
    FOREIGN KEY (`pelanggan_id`)
    REFERENCES `toko_penjualan`.`pelanggan` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_pesanan_karyawan`
    FOREIGN KEY (`karyawan_id`)
    REFERENCES `toko_penjualan`.`karyawan` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_pesanan_perusahaan_pengiriman`
    FOREIGN KEY (`perusahaan_pengiriman_id`)
    REFERENCES `toko_penjualan`.`perusahaan_pengiriman` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_pesanan_status_pajak_pesanan`
    FOREIGN KEY (`status_pajak_id`)
    REFERENCES `toko_penjualan`.`status_pajak_pesanan` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_pesanan_status_pesanan`
    FOREIGN KEY (`status_id`)
    REFERENCES `toko_penjualan`.`status_pesanan` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4;


-- -----------------------------------------------------
-- Table `toko_penjualan`.`produk` (Products)
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `toko_penjualan`.`produk` (
  `ids_supplier` LONGTEXT NULL DEFAULT NULL,
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `kode_produk` VARCHAR(25) NULL DEFAULT NULL,
  `nama_produk` VARCHAR(50) NULL DEFAULT NULL,
  `deskripsi` LONGTEXT NULL DEFAULT NULL,
  `harga_standar` DECIMAL(19,4) NULL DEFAULT '0.0000',
  `harga_jual` DECIMAL(19,4) NOT NULL DEFAULT '0.0000',
  `level_pemesanan_ulang` INT(11) NULL DEFAULT NULL,
  `level_target` INT(11) NULL DEFAULT NULL,
  `jumlah_per_unit` VARCHAR(50) NULL DEFAULT NULL,
  `dihentikan` TINYINT(1) NOT NULL DEFAULT '0',
  `jumlah_pemesanan_minimum` INT(11) NULL DEFAULT NULL,
  `kategori` VARCHAR(50) NULL DEFAULT NULL,
  `lampiran` LONGBLOB NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  INDEX `kode_produk` (`kode_produk` ASC))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4;


-- -----------------------------------------------------
-- Table `toko_penjualan`.`status_pesanan_pembelian` (Purchase Order Status)
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `toko_penjualan`.`status_pesanan_pembelian` (
  `id` INT(11) NOT NULL,
  `status` VARCHAR(50) NULL DEFAULT NULL,
  PRIMARY KEY (`id`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4;


-- -----------------------------------------------------
-- Table `toko_penjualan`.`pemasok` (Suppliers)
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `toko_penjualan`.`pemasok` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `nama_perusahaan` VARCHAR(50) NULL DEFAULT NULL,
  `nama_belakang` VARCHAR(50) NULL DEFAULT NULL,
  `nama_depan` VARCHAR(50) NULL DEFAULT NULL,
  `email` VARCHAR(50) NULL DEFAULT NULL,
  `jabatan` VARCHAR(50) NULL DEFAULT NULL,
  `telepon_bisnis` VARCHAR(25) NULL DEFAULT NULL,
  `telepon_rumah` VARCHAR(25) NULL DEFAULT NULL,
  `telepon_mobile` VARCHAR(25) NULL DEFAULT NULL,
  `no_fax` VARCHAR(25) NULL DEFAULT NULL,
  `alamat` LONGTEXT NULL DEFAULT NULL,
  `kota` VARCHAR(50) NULL DEFAULT NULL,
  `provinsi` VARCHAR(50) NULL DEFAULT NULL,
  `kode_pos` VARCHAR(15) NULL DEFAULT NULL,
  `negara` VARCHAR(50) NULL DEFAULT NULL,
  `situs_web` LONGTEXT NULL DEFAULT NULL,
  `catatan` LONGTEXT NULL DEFAULT NULL,
  `lampiran` LONGBLOB NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  INDEX `kota` (`kota` ASC),
  INDEX `nama_perusahaan` (`nama_perusahaan` ASC),
  INDEX `nama_depan` (`nama_depan` ASC),
  INDEX `nama_belakang` (`nama_belakang` ASC),
  INDEX `kode_pos` (`kode_pos` ASC),
  INDEX `provinsi` (`provinsi` ASC))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4;


-- -----------------------------------------------------
-- Table `toko_penjualan`.`pesanan_pembelian` (Purchase Orders)
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `toko_penjualan`.`pesanan_pembelian` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `pemasok_id` INT(11) NULL DEFAULT NULL,
  `dibuat_oleh` INT(11) NULL DEFAULT NULL,
  `tanggal_pengajuan` DATETIME NULL DEFAULT NULL,
  `tanggal_pembuatan` DATETIME NULL DEFAULT NULL,
  `status_id` INT(11) NULL DEFAULT '0',
  `tanggal_diharapkan` DATETIME NULL DEFAULT NULL,
  `biaya_pengiriman` DECIMAL(19,4) NOT NULL DEFAULT '0.0000',
  `pajak` DECIMAL(19,4) NOT NULL DEFAULT '0.0000',
  `tanggal_pembayaran` DATETIME NULL DEFAULT NULL,
  `jumlah_pembayaran` DECIMAL(19,4) NULL DEFAULT '0.0000',
  `metode_pembayaran` VARCHAR(50) NULL DEFAULT NULL,
  `catatan` LONGTEXT NULL DEFAULT NULL,
  `disetujui_oleh` INT(11) NULL DEFAULT NULL,
  `tanggal_persetujuan` DATETIME NULL DEFAULT NULL,
  `diajukan_oleh` INT(11) NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  INDEX `dibuat_oleh` (`dibuat_oleh` ASC),
  INDEX `status_id` (`status_id` ASC),
  INDEX `pemasok_id` (`pemasok_id` ASC),
  CONSTRAINT `fk_pesanan_pembelian_karyawan`
    FOREIGN KEY (`dibuat_oleh`)
    REFERENCES `toko_penjualan`.`karyawan` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_pesanan_pembelian_status_pesanan_pembelian`
    FOREIGN KEY (`status_id`)
    REFERENCES `toko_penjualan`.`status_pesanan_pembelian` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_pesanan_pembelian_pemasok`
    FOREIGN KEY (`pemasok_id`)
    REFERENCES `toko_penjualan`.`pemasok` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4;


-- -----------------------------------------------------
-- Table `toko_penjualan`.`transaksi_inventori` (Inventory Transactions)
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `toko_penjualan`.`transaksi_inventori` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `jenis_transaksi` TINYINT(4) NOT NULL,
  `tanggal_transaksi_dibuat` DATETIME NULL DEFAULT NULL,
  `tanggal_transaksi_diubah` DATETIME NULL DEFAULT NULL,
  `produk_id` INT(11) NOT NULL,
  `jumlah` INT(11) NOT NULL,
  `pesanan_pembelian_id` INT(11) NULL DEFAULT NULL,
  `pesanan_pelanggan_id` INT(11) NULL DEFAULT NULL,
  `komentar` VARCHAR(255) NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  INDEX `pesanan_pelanggan_id` (`pesanan_pelanggan_id` ASC),
  INDEX `produk_id` (`produk_id` ASC),
  INDEX `pesanan_pembelian_id` (`pesanan_pembelian_id` ASC),
  INDEX `jenis_transaksi` (`jenis_transaksi` ASC),
  CONSTRAINT `fk_transaksi_inventori_pesanan`
    FOREIGN KEY (`pesanan_pelanggan_id`)
    REFERENCES `toko_penjualan`.`pesanan` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_transaksi_inventori_produk`
    FOREIGN KEY (`produk_id`)
    REFERENCES `toko_penjualan`.`produk` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_transaksi_inventori_pesanan_pembelian`
    FOREIGN KEY (`pesanan_pembelian_id`)
    REFERENCES `toko_penjualan`.`pesanan_pembelian` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_transaksi_inventori_jenis_transaksi_inventori`
    FOREIGN KEY (`jenis_transaksi`)
    REFERENCES `toko_penjualan`.`jenis_transaksi_inventori` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4;


-- -----------------------------------------------------
-- Table `toko_penjualan`.`invoice` (Invoices)
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `toko_penjualan`.`invoice` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `pesanan_id` INT(11) NULL DEFAULT NULL,
  `tanggal_invoice` DATETIME NULL DEFAULT NULL,
  `tanggal_jatuh_tempo` DATETIME NULL DEFAULT NULL,
  `pajak` DECIMAL(19,4) NULL DEFAULT '0.0000',
  `pengiriman` DECIMAL(19,4) NULL DEFAULT '0.0000',
  `jumlah_terhutang` DECIMAL(19,4) NULL DEFAULT '0.0000',
  PRIMARY KEY (`id`),
  INDEX `id` (`id` ASC),
  INDEX `fk_invoice_pesanan1_idx` (`pesanan_id` ASC),
  CONSTRAINT `fk_invoice_pesanan`
    FOREIGN KEY (`pesanan_id`)
    REFERENCES `toko_penjualan`.`pesanan` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4;


-- -----------------------------------------------------
-- Table `toko_penjualan`.`status_detail_pesanan` (Order Details Status)
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `toko_penjualan`.`status_detail_pesanan` (
  `id` INT(11) NOT NULL,
  `nama_status` VARCHAR(50) NOT NULL,
  PRIMARY KEY (`id`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4;


-- -----------------------------------------------------
-- Table `toko_penjualan`.`detail_pesanan` (Order Details)
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `toko_penjualan`.`detail_pesanan` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `pesanan_id` INT(11) NOT NULL,
  `produk_id` INT(11) NULL DEFAULT NULL,
  `jumlah` DECIMAL(18,4) NOT NULL DEFAULT '0.0000',
  `harga_unit` DECIMAL(19,4) NULL DEFAULT '0.0000',
  `diskon` DOUBLE NOT NULL DEFAULT '0',
  `status_id` INT(11) NULL DEFAULT NULL,
  `tanggal_dialokasikan` DATETIME NULL DEFAULT NULL,
  `pesanan_pembelian_id` INT(11) NULL DEFAULT NULL,
  `inventori_id` INT(11) NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  INDEX `id` (`id` ASC),
  INDEX `inventori_id` (`inventori_id` ASC),
  INDEX `produk_id` (`produk_id` ASC),
  INDEX `pesanan_pembelian_id` (`pesanan_pembelian_id` ASC),
  INDEX `fk_detail_pesanan_pesanan_idx` (`pesanan_id` ASC),
  INDEX `fk_detail_pesanan_status_detail_pesanan_idx` (`status_id` ASC),
  CONSTRAINT `fk_detail_pesanan_pesanan`
    FOREIGN KEY (`pesanan_id`)
    REFERENCES `toko_penjualan`.`pesanan` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_detail_pesanan_produk`
    FOREIGN KEY (`produk_id`)
    REFERENCES `toko_penjualan`.`produk` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_detail_pesanan_status_detail_pesanan`
    FOREIGN KEY (`status_id`)
    REFERENCES `toko_penjualan`.`status_detail_pesanan` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4;


-- -----------------------------------------------------
-- Table `toko_penjualan`.`detail_pesanan_pembelian` (Purchase Order Details)
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `toko_penjualan`.`detail_pesanan_pembelian` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `pesanan_pembelian_id` INT(11) NOT NULL,
  `produk_id` INT(11) NULL DEFAULT NULL,
  `jumlah` DECIMAL(18,4) NOT NULL,
  `harga_unit_satuan` DECIMAL(19,4) NOT NULL,
  `tanggal_diterima` DATETIME NULL DEFAULT NULL,
  `diposting_ke_inventori` TINYINT(1) NOT NULL DEFAULT '0',
  `inventori_id` INT(11) NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  INDEX `id` (`id` ASC),
  INDEX `inventori_id` (`inventori_id` ASC),
  INDEX `pesanan_pembelian_id` (`pesanan_pembelian_id` ASC),
  INDEX `produk_id` (`produk_id` ASC),
  CONSTRAINT `fk_detail_pesanan_pembelian_transaksi_inventori`
    FOREIGN KEY (`inventori_id`)
    REFERENCES `toko_penjualan`.`transaksi_inventori` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_detail_pesanan_pembelian_produk`
    FOREIGN KEY (`produk_id`)
    REFERENCES `toko_penjualan`.`produk` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_detail_pesanan_pembelian_pesanan_pembelian`
    FOREIGN KEY (`pesanan_pembelian_id`)
    REFERENCES `toko_penjualan`.`pesanan_pembelian` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4;


-- -----------------------------------------------------
-- Table `toko_penjualan`.`laporan_penjualan` (Sales Reports)
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `toko_penjualan`.`laporan_penjualan` (
  `grup_berdasarkan` VARCHAR(50) NOT NULL,
  `tampilan` VARCHAR(50) NULL DEFAULT NULL,
  `judul` VARCHAR(50) NULL DEFAULT NULL,
  `sumber_filter_baris` LONGTEXT NULL DEFAULT NULL,
  `default_kolom` TINYINT(1) NOT NULL DEFAULT '0',
  PRIMARY KEY (`grup_berdasarkan`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4;


SET SQL_MODE=@OLD_SQL_MODE;
SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS;
SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS;
