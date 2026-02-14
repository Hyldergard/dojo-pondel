# Panduan Deploy Website ke GitHub Pages

## Langkah 1: Install Git (Jika belum)
Unduh dan install Git dari: https://git-scm.com/download/win
- Pilih installer yang sesuai (32-bit atau 64-bit)
- Jalankan installer dengan default settings
- **Restart komputer setelah install**

---

## Langkah 2: Konfigurasi Git
Buka Command Prompt atau PowerShell, lalu jalankan:

```bash
git config --global user.name "Nama Anda"
git config --global user.email "email@gmail.com"
```

Contoh:
```bash
git config --global user.name "Halvis"
git config --global user.email "halvis@gmail.com"
```

---

## Langkah 3: Buat GitHub Repository

1. **Buka GitHub**: https://github.com
2. **Login** ke akun Anda (atau buat akun baru)
3. **Klik tombol "+"** di kanan atas → **New repository**
4. **Isi form**:
   - Repository name: `dojo-pondsel` (atau nama lain)
   - Description: `Website Dojo Pondsel - Pusat Latihan Karate`
   - Pilih **Public** (agar bisa diakses publik)
   - Jangan pilih "Initialize with README"
5. **Klik "Create repository"**

---

## Langkah 4: Push Code ke GitHub

1. **Buka folder project di Command Prompt/PowerShell**:
   ```bash
   cd "C:\Users\halvis\Documents\CUY UNIVERSITY\New folder (2)"
   ```

2. **Initialize Git Repository**:
   ```bash
   git init
   ```

3. **Add semua files**:
   ```bash
   git add .
   ```

4. **Commit pertama**:
   ```bash
   git commit -m "Initial commit - Dojo Pondsel website"
   ```

5. **Tambahkan remote GitHub** (ganti USERNAME dan REPONAME):
   ```bash
   git branch -M main
   git remote add origin https://github.com/USERNAME/dojo-pondsel.git
   ```
   
   Contoh:
   ```bash
   git remote add origin https://github.com/halvis/dojo-pondsel.git
   ```

6. **Push ke GitHub**:
   ```bash
   git push -u origin main
   ```
   
   Akan diminta login GitHub - gunakan Personal Access Token:
   - Buka: https://github.com/settings/tokens
   - Klik "Generate new token (classic)"
   - Kasih nama: "GitHub Pages Deploy"
   - Check: `repo` dan `workflow`
   - Generate & copy token
   - Paste ke terminal sebagai password

---

## Langkah 5: Aktifkan GitHub Pages

1. **Buka repository** di GitHub: `https://github.com/username/dojo-pondsel`
2. **Settings** (tab di atas)
3. **Pages** (menu kiri)
4. **Source**: Pilih **Deploy from a branch**
5. **Branch**: Pilih **main** dan folder **/ (root)**
6. **Klik Save**

---

## Langkah 6: Tunggu Deploy & Akses Website

- Tunggu 1-3 menit untuk deploy
- Website akan live di: `https://username.github.io/dojo-pondsel`
- Contoh: `https://halvis.github.io/dojo-pondsel`

---

## Penting: Struktur Folder untuk GitHub Pages

Folder `public/` harus berada di root GitHub Pages. Anda bisa:

### Opsi A: Ubah struktur folder (Recommended)
Pindahkan semua file dari `public/` ke root repository:
```
dojo-pondsel/
  ├── index.html
  ├── organisasi.html
  ├── portfolio-yustinus.html
  ├── src/
  │   ├── styles/
  │   ├── js/
  │   └── assets/
  ├── config/
  └── docs/
```

### Opsi B: Gunakan folder `docs/` (Custom)
1. Rename folder `public/` menjadi `docs/`
2. Di Settings → Pages → Source pilih `/docs` folder
3. GitHub Pages akan menggunakan folder `docs/` sebagai root

---

## Troubleshooting

### ❌ "fatal: not a git repository"
- Pastikan sudah jalankan `git init` di folder project

### ❌ "fatal: could not read Username"
- Gunakan Personal Access Token (bukan password) saat push
- Token didapat dari: https://github.com/settings/tokens

### ❌ Website masih "404 Not Found"
- Tunggu 5 menit untuk propagasi
- Pastikan struktur folder sesuai
- Check Settings → Pages untuk melihat status deploy

### ❌ CSS/JS tidak muncul
- Ubah path di HTML dari `../src/...` menjadi `src/...`
- Atau gunakan root path: `/src/...`

---

## Update Website di kemudian hari

Setelah perubahan kode:

```bash
cd "C:\Users\halvis\Documents\CUY UNIVERSITY\New folder (2)"
git add .
git commit -m "Update: deskripsi perubahan"
git push
```

Website akan otomatis update dalam 1-3 menit.

---

## Perintah Git Penting

| Perintah | Fungsi |
|----------|--------|
| `git init` | Initialize repository |
| `git add .` | Tambah semua files |
| `git commit -m "pesan"` | Commit changes |
| `git push` | Push ke GitHub |
| `git pull` | Download latest version |
| `git status` | Lihat status files |
| `git log` | Lihat history commits |

---

## Bantuan Lebih Lanjut

- **GitHub Docs**: https://docs.github.com/en/pages
- **Git Tutorial**: https://git-scm.com/book/en/v2
- **GitHub Issues**: Buka issue di repository untuk bantuan

---

**Selamat! Website Anda akan segera online! 🎉**
