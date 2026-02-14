# Dokumentasi Website Dojo Pondsel

## Daftar Isi
1. [Tentang Website](#tentang)
2. [Struktur Folder](#struktur)
3. [Fitur Utama](#fitur)
4. [Struktur Organisasi](#organisasi)
5. [Instruksi Penggunaan](#instruksi)
6. [Kontak](#kontak)

---

## Tentang Website {#tentang}

Website **Dojo Pondsel** adalah platform untuk memperkenalkan produk dan layanan latihan karate kepada masyarakat luas. Website ini dirancang dengan antarmuka yang user-friendly dan struktur yang jelas untuk memudahkan pengunjung memahami program yang ditawarkan.

### Tujuan Website:
- Memperkenalkan paket latihan karate
- Menampilkan struktur organisasi yang jelas
- Memudahkan calon peserta untuk mendaftar
- Memberikan informasi lengkap tentang tim profesional

---

## Struktur Folder {#struktur}

```
project/
├── public/
│   └── index.html          # Halaman utama website
├── src/
│   ├── components/         # Komponen reusable
│   ├── pages/             # Halaman tambahan
│   ├── styles/
│   │   └── style.css      # Stylesheet utama
│   ├── js/
│   │   └── script.js      # JavaScript interaktif
│   ├── assets/
│   │   ├── images/        # Gambar
│   │   ├── fonts/         # Font files
│   │   └── icons/         # Icon files
│   └── utils/             # Utility functions
├── config/                # File konfigurasi
└── docs/                  # Dokumentasi
```

---

## Fitur Utama {#fitur}

### 1. **Navigation Bar**
- Menu responsif untuk navigasi ke berbagai section
- Sticky navigation untuk kemudahan akses

### 2. **Hero Section**
- Banner menarik dengan call-to-action
- Mengundang pengunjung untuk memulai latihan

### 3. **Paket Program**
Website menampilkan 4 paket latihan:

| Program | Usia | Frekuensi | Harga |
|---------|------|-----------|-------|
| Anak-anak | 5-10 | 2x/minggu | Rp 250.000 |
| Remaja | 11-17 | 3x/minggu | Rp 350.000 |
| Dewasa | 18+ | 3x/minggu | Rp 400.000 |
| Atlet | Kompetitor | 5x/minggu | Rp 750.000 |

### 4. **Struktur Organisasi Visual**
Diagram hierarki organisasi dari:
- Kepala Sekolah (Sutrisno - 5 Dan)
- Koordinator Program (Budi Santoso - 3 Dan)
- Instruktur Senior & Junior
- Peserta Latihan

### 5. **Tim Profesional**
Menampilkan profil tim dengan:
- Nama dan sabuk karate
- Pengalaman bertahun-tahun
- Keahlian spesifik

### 6. **Form Registrasi**
Form lengkap untuk pendaftaran dengan validasi:
- Nama Lengkap
- Usia
- Pilihan Program
- Nomor Telepon

### 7. **Section Keuntungan**
Menampilkan 4 keuntungan utama memilih Karate Pro

---

## Struktur Organisasi {#organisasi}

### Level 1: Kepala Sekolah
- **Sutrisno Sensei (5 Dan)**
  - Pengalaman: 25 tahun
  - Tanggung jawab: Kurikulum dan Strategi Bisnis

### Level 2: Koordinator & Admin
- **Budi Santoso (3 Dan)** - Koordinator Program
  - Pengalaman: 18 tahun
  - Tanggung jawab: Program Latihan
  
- **Siti Nurjanah** - Admin & Keuangan
  - Tanggung jawab: Administrasi dan Keuangan

### Level 3: Instruktur
- **Ahmad Ridho (2 Dan)** - Instruktur Senior
- **Rina Putri (2 Dan)** - Instruktur Senior
- **Dani Kusuma (1 Dan)** - Instruktur Junior
- **Lisa Merdeka (1 Dan)** - Instruktur Junior

### Level 4: Peserta
- Anak-anak
- Remaja
- Dewasa
- Atlet

---

## Instruksi Penggunaan {#instruksi}

### Cara Membuka Website:
1. Buka file `public/index.html` di browser
2. Website akan menampilkan semua informasi karate

### Navigasi:
- Klik menu di atas untuk berpindah ke section yang diinginkan
- Klik tombol "Mulai Latihan" untuk skrol ke form registrasi

### Form Registrasi:
1. Isi semua data yang diperlukan
2. Pilih program yang sesuai dengan usia
3. Klik "Daftar Sekarang"
4. Akan menerima konfirmasi pendaftaran

### Kustomisasi:
- Edit file `index.html` untuk mengubah konten
- Edit file `style.css` untuk mengubah desain
- Edit file `script.js` untuk menambah fungsionalitas

---

## Kontak {#kontak}

**Dojo Pondsel**
- 📍 Alamat: Jl. Merdeka No. 123, Kota Bandung
- 📞 Telepon: (022) 1234-5678
- 📧 Email: info@dojojondsel.com
- 🌐 Website: www.dojojondsel.com

---

## Catatan Teknis

### Browser Kompatibilitas:
- Chrome (Recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

### Responsive Design:
Website dirancang responsif untuk:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (480px - 767px)
- Small Mobile (<480px)

### Fitur JavaScript:
- Form validation
- Smooth scrolling
- Intersection Observer untuk animasi
- Mobile menu toggle
- Dark mode support

---

**Terakhir diperbarui:** 14 Februari 2026
