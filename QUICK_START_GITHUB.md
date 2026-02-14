# 🚀 DEPLOY WEBSITE DOJO PONDSEL KE GITHUB PAGES - PANDUAN CEPAT

## ⚠️ LANGKAH 1: INSTALL GIT (WAJIB DULUAN!)

### 1.1 Download Git
1. Buka: https://git-scm.com/download/win
2. Pilih **64-bit** (atau 32-bit sesuai Windows Anda)
3. Klik untuk download installer

### 1.2 Install Git
1. **Double-click installer** yang sudah didownload
2. **Next, Next, Next...** dengan default settings
3. Di bagian "Configuring the line ending conversions", pilih **"Checkout as-is, commit as-is"**
4. Klik **Install** dan tunggu sampai selesai
5. **RESTART KOMPUTER** (PENTING!)

### 1.3 Verifikasi Git Sudah Terinstall
1. Buka **Command Prompt** atau **PowerShell**
2. Ketik: `git --version`
3. Kalau muncul versi (contoh: "git version 2.43.0"), berarti berhasil! ✅

---

## 📝 LANGKAH 2: SETUP GIT DI PROJECT FOLDER

Setelah Git terinstall dan restart komputer, ikuti ini:

### 2.1 Buka PowerShell di Folder Project
1. Buka Windows Explorer
2. Navigate ke: `C:\Users\halvis\Documents\CUY UNIVERSITY\New folder (2)`
3. **Klik kanan di folder kosong** → Pilih **"Open PowerShell window here"**
   - Atau: **Shift + Right-click** → **"Open PowerShell window here"**

### 2.2 Setup Git Config (Jalankan 1x saja)
Ketik kedua command ini:

```powershell
git config --global user.name "Halvis"
git config --global user.email "halvis@gmail.com"
```

Ganti nama dan email sesuai data Anda!

### 2.3 Initialize Git Repository
```powershell
git init
```

Output yang diharapkan:
```
Initialized empty Git repository in C:\Users\halvis\Documents\CUY UNIVERSITY\New folder (2)\.git/
```

### 2.4 Tambah Semua Files
```powershell
git add .
```

### 2.5 Commit Pertama
```powershell
git commit -m "Initial commit - Dojo Pondsel website"
```

Output akan menunjukkan files yang ditambahkan ✅

---

## 🌐 LANGKAH 3: BUAT REPOSITORY DI GITHUB

### 3.1 Daftar/Login GitHub
1. Buka: https://github.com
2. Klik **Sign up** (atau Login kalau sudah punya akun)
3. Isi username, email, password
4. Verify email Anda

### 3.2 Buat Repository Baru
1. Setelah login, klik tombol **"+"** di kanan atas
2. Pilih **"New repository"**
3. Isi form:
   ```
   Repository name: dojo-pondsel
   Description: Website Dojo Pondsel - Pusat Latihan Karate
   Visibility: PUBLIC (penting!)
   ```
4. ⚠️ **JANGAN** check "Initialize this repository with:"
5. Klik **"Create repository"**

### 3.3 Copy URL Repository
Setelah create, Anda akan melihat halaman dengan informasi. Copy URL yang berbentuk:
```
https://github.com/USERNAME/dojo-pondsel.git
```

Contoh:
```
https://github.com/halvis/dojo-pondsel.git
```

Simpan URL ini!

---

## 🔗 LANGKAH 4: CONNECT LOCAL REPO KE GITHUB

Kembali ke PowerShell, jalankan command ini (ganti URL):

```powershell
git remote add origin https://github.com/YOURUSER/dojo-pondsel.git
```

Contoh kalau username Anda "halvis":
```powershell
git remote add origin https://github.com/halvis/dojo-pondsel.git
```

Verify berhasil dengan:
```powershell
git remote -v
```

---

## 📤 LANGKAH 5: PUSH KE GITHUB

### 5.1 Rename Branch ke "main" (jika perlu)
```powershell
git branch -M main
```

### 5.2 Push ke GitHub
```powershell
git push -u origin main
```

### 5.3 Login GitHub
Akan muncul pop-up atau prompt untuk login. Pilih salah satu cara:

#### Option A: Sign in dengan Browser (Recommended)
- Pop-up akan muncul
- Klik tombol untuk authorize
- Auto-login!

#### Option B: Manual dengan Personal Access Token
1. Buka: https://github.com/settings/tokens
2. Klik **"Generate new token (classic)"**
3. Kasih nama: `github-pages-deploy`
4. Check: `repo` dan `workflow`
5. Klik **"Generate token"**
6. **COPY token** (hanya muncul 1x!)
7. Di PowerShell, paste sebagai password

---

## ⚙️ LANGKAH 6: AKTIFKAN GITHUB PAGES

### 6.1 Buka Settings Repository
1. Buka repository di GitHub: https://github.com/YOURUSER/dojo-pondsel
2. Klik tab **"Settings"**

### 6.2 Setup Pages
1. Menu kiri, klik **"Pages"**
2. Di bagian **Source**:
   - Pilih **"Deploy from a branch"**
3. Di bagian **Branch**:
   - Pilih **"main"**
   - Pilih folder **"/ (root)"**
4. Klik **"Save"**

### 6.3 Tunggu Deploy
- Tunggu 1-3 menit
- Halaman akan menunjukkan URL live Anda:
  ```
  Your site is live at https://YOURUSER.github.io/dojo-pondsel
  ```

---

## ✅ SELESAI! WEBSITE SUDAH ONLINE! 🎉

Website Anda sekarang accessible di:
```
https://USERNAME.github.io/dojo-pondsel
```

Contoh:
```
https://halvis.github.io/dojo-pondsel
```

---

## 🔄 UPDATE WEBSITE DI KEMUDIAN HARI

Setiap kali ada perubahan, jalankan:

```powershell
git add .
git commit -m "Update: deskripsi perubahan"
git push
```

Website akan auto-update dalam 1-3 menit!

---

## ❓ TROUBLESHOOTING

### Problem: "fatal: not a git repository"
**Solusi**: Pastikan Anda di folder yang benar:
```powershell
cd "C:\Users\halvis\Documents\CUY UNIVERSITY\New folder (2)"
```

### Problem: "could not read Username"
**Solusi**: Gunakan Personal Access Token (bukan password biasa)

### Problem: "fatal: A branch named 'main' already exists"
**Solusi**: Ganti command jadi:
```powershell
git branch -M main
```

### Problem: Website menampilkan 404
**Solusi**:
1. Tunggu 5 menit untuk propagasi DNS
2. Check Settings → Pages apakah sudah "live"
3. Buka browser baru dan clear cache (Ctrl+Shift+Delete)

### Problem: CSS/JS tidak muncul
**Solusi**: Path file mungkin salah. Pastikan di HTML:
- Gunakan: `src/styles/style.css` (bukan `../src/...`)
- Atau: `/src/styles/style.css`

---

## 📚 PERINTAH GIT PENTING

```powershell
git status          # Lihat status files
git log             # Lihat history commits  
git add .           # Tambah semua files
git commit -m "msg" # Commit dengan pesan
git push            # Push ke GitHub
git pull            # Download latest
git clone URL       # Clone dari GitHub
```

---

## 🎯 RANGKUMAN QUICK START

```powershell
# 1. Masuk folder
cd "C:\Users\halvis\Documents\CUY UNIVERSITY\New folder (2)"

# 2. Setup Git (jalankan 1x saja)
git config --global user.name "Nama Anda"
git config --global user.email "email@gmail.com"

# 3. Initialize & commit
git init
git add .
git commit -m "Initial commit - Dojo Pondsel"

# 4. Connect ke GitHub (ganti URL)
git remote add origin https://github.com/USERNAME/dojo-pondsel.git
git branch -M main

# 5. Push!
git push -u origin main

# 6. Buka Settings → Pages → Deploy from main branch
```

---

**Butuh bantuan? Coba troubleshooting di atas atau hubungi GitHub support!** 

Good luck! 🚀
