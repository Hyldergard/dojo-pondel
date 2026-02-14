# Setup Dojo Pondsel Website

## Panduan Instalasi & Penggunaan

Selamat datang di website **Dojo Pondsel**! Panduan ini akan membantu Anda setup dan menggunakan website.

---

## 📋 Daftar Isi
1. [Persyaratan Sistem](#persyaratan)
2. [Struktur File](#struktur)
3. [Cara Menjalankan](#cara-menjalankan)
4. [Fitur Utama](#fitur)
5. [Tips Kustomisasi](#tips)
6. [Troubleshooting](#troubleshooting)

---

## 🔧 Persyaratan Sistem {#persyaratan}

Untuk menjalankan website ini, Anda hanya memerlukan:

✅ **Browser Modern**
- Google Chrome (recommended)
- Mozilla Firefox
- Microsoft Edge
- Safari
- Opera

✅ **Text Editor** (untuk mengedit file)
- VS Code
- Sublime Text
- Notepad++
- Atom

✅ **Internet Connection** (opsional - website bisa berjalan offline)

---

## 📁 Struktur File {#struktur}

```
Karate Pro Website/
│
├── public/
│   ├── index.html              ← HALAMAN UTAMA
│   └── organisasi.html         ← HALAMAN ORGANISASI DETAIL
│
├── src/
│   ├── styles/
│   │   └── style.css           ← STYLESHEET UTAMA
│   ├── js/
│   │   └── script.js           ← JAVASCRIPT INTERAKTIF
│   ├── assets/
│   │   ├── images/
│   │   ├── fonts/
│   │   └── icons/
│   └── components/
│
├── config/
│   └── config.json             ← KONFIGURASI ORGANISASI
│
└── docs/
    └── README.md               ← DOKUMENTASI
```

---

## 🚀 Cara Menjalankan {#cara-menjalankan}

### **Metode 1: Double-Click File HTML (Paling Mudah)**
1. Buka folder `public`
2. Double-click `index.html`
3. Website akan terbuka di browser default Anda

### **Metode 2: Drag & Drop ke Browser**
1. Buka browser favorit Anda
2. Drag file `public/index.html` ke browser
3. Website akan menampilkan halaman utama

### **Metode 3: Klik Kanan > Open With**
1. Klik kanan pada `public/index.html`
2. Pilih "Open with" → pilih browser
3. Website akan terbuka

### **Metode 4: Copy-Paste URL (Windows)**
1. Buka file explorer `public` folder
2. Lihat address bar, copy path ke `index.html`
3. Buka browser, paste ke address bar dengan prefix `file:///`
   
   Contoh: `file:///C:/Users/halvis/Documents/CUY%20UNIVERSITY/New%20folder%20(2)/public/index.html`

---

## ✨ Fitur Utama {#fitur}

### 1. **Navigation Bar Sticky**
- Menu tetap berada di atas saat scroll
- Link navigation ke setiap section
- Responsive design untuk mobile

### 2. **Hero Section**
- Banner besar dan menarik
- Call-to-action button
- Desain gradient modern

### 3. **Paket Program**
Menampilkan 4 paket latihan dengan detail:
- Karate Anak-anak (Rp 250.000/bulan)
- Karate Remaja (Rp 350.000/bulan)
- Karate Dewasa (Rp 400.000/bulan)
- Program Atlet (Rp 750.000/bulan)

### 4. **Struktur Organisasi Visual**
- Diagram hierarki yang jelas
- 4 level organisasi
- Informasi tim profesional

### 5. **Form Registrasi**
- Validasi form otomatis
- Feedback instant
- Responsif di semua device

### 6. **Page Organisasi Detail**
- Klik link "Organisasi" untuk halaman detail
- Informasi lengkap setiap anggota tim
- Tabel sistem sabuk karate

---

## 💡 Tips Kustomisasi {#tips}

### Mengubah Data Organisasi

**Edit file:** `public/index.html`

Cari section dengan nama yang ingin diubah, misalnya:

```html
<!-- Cari -->
<h4>Ahmad Ridho (Instruktur Senior)</h4>
<p><strong>Pengalaman:</strong> 12 tahun</p>

<!-- Ubah menjadi -->
<h4>Nama Baru (Posisi Baru)</h4>
<p><strong>Pengalaman:</strong> XX tahun</p>
```

### Mengubah Warna Website

**Edit file:** `src/styles/style.css`

Cari warna yang ingin diubah. Website menggunakan kode warna:
- Merah: `#e74c3c`
- Biru Gelap: `#1a1a2e`
- Hijau: `#27ae60`

Ganti dengan warna pilihan Anda. Contoh:
```css
/* Cari */
background: linear-gradient(135deg, #e74c3c 0%, #c0392b 100%);

/* Ubah menjadi */
background: linear-gradient(135deg, #3498db 0%, #2980b9 100%);
```

### Menambah Program Baru

1. Cari section `.products-grid`
2. Copy satu `.product-card`
3. Paste dan ubah konten sesuai kebutuhan

Contoh:
```html
<div class="product-card">
    <div class="product-icon">🏅</div>
    <h3>Program Baru</h3>
    <p><strong>Deskripsi</strong></p>
    <ul>
        <li>Fitur 1</li>
        <li>Fitur 2</li>
    </ul>
    <p class="price">Rp XXX.000/bulan</p>
</div>
```

### Mengubah Kontak

**Edit file:** `public/index.html`

Cari footer dan ubah:
```html
<p>📍 Alamat: Jl. Merdeka No. 123, Kota Bandung | 📞 (022) 1234-5678 | 📧 info@karatepro.com</p>
```

---

## 🐛 Troubleshooting {#troubleshooting}

### ❌ "404 Not Found" Error

**Penyebab:** Path file CSS/JS tidak benar

**Solusi:**
1. Pastikan struktur folder sesuai dengan dokumentasi
2. Filename harus tepat (case-sensitive di beberapa sistem)
3. Gunakan path relatif: `../src/styles/style.css`

### ❌ Styling Tidak Muncul

**Penyebab:** Browser cache

**Solusi:**
1. Tekan `Ctrl + F5` (Windows) atau `Cmd + Shift + R` (Mac)
2. Hard refresh untuk clear cache

### ❌ Form Tidak Berfungsi

**Penyebab:** JavaScript diblokir

**Solusi:**
1. Pastikan JS tidak diblokir di browser settings
2. Buka browser console (F12) untuk melihat error
3. Check browser compatibility

### ❌ Tampilan Berantakan di Mobile

**Penyebab:** CSS responsive tidak load

**Solusi:**
1. Refresh halaman (Ctrl + F5)
2. Cek apakah viewport meta tag ada di `<head>`
3. Test di browser emulator (DevTools)

### ❌ Link Tidak Berfungsi

**Solusi:**
1. Pastikan file target ada di folder `public/`
2. Cek spelling nama file
3. Gunakan path relatif yang benar

---

## 📞 Informasi Kontak

Jika ada pertanyaan atau butuh bantuan:

**Dojo Pondsel Training Center**
- 📍 Jl. Merdeka No. 123, Bandung
- 📞 (022) 1234-5678
- 📧 info@dojojondsel.com
- 🌐 www.dojojondsel.com

---

## 🎯 Tips Tambahan

✅ **Backup Data Berkala**
- Backup file penting secara berkala
- Simpan di cloud storage

✅ **Update Browser**
- Selalu gunakan browser versi terbaru
- Untuk kompatibilitas maksimal

✅ **Testing di Device Berbeda**
- Test di desktop, tablet, dan mobile
- Pastikan semuanya responsive

✅ **Performance Optimization**
- Compress gambar sebelum upload
- Minimize CSS/JS jika perlu

✅ **SEO Optimization** (Opsional)
- Tambahkan meta description
- Optimasi keyword di heading

---

## 📝 Changelog

**v1.0.0** - 14 Februari 2026
- Release awal website
- Fitur dasar: informasi program, struktur organisasi, form registrasi
- Support responsive design
- Dark mode support (siap untuk dikustomisasi)

---

## 📄 Lisensi

Website ini dibuat untuk keperluan bisnis Dojo Pondsel. 
Semua konten dilindungi oleh hak cipta © 2026.

---

**Terima kasih telah menggunakan website Dojo Pondsel!** 🥋

Untuk update atau customization lebih lanjut, silakan hubungi team development Dojo Pondsel kami.
