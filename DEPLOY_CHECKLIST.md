# ✅ CHECKLIST DEPLOY KE GITHUB PAGES

## TAHAP 1: PERSIAPAN (DONE ONCE)

- [ ] **Install Git**
  - [ ] Download dari: https://git-scm.com/download/win
  - [ ] Install dengan default settings
  - [ ] **RESTART KOMPUTER**
  - [ ] Verify: Buka PowerShell, ketik `git --version` → muncul versi = ✅

- [ ] **Setup Git Config**
  ```powershell
  git config --global user.name "Nama Anda"
  git config --global user.email "email@gmail.com"
  ```

## TAHAP 2: SETUP LOCAL REPOSITORY

- [ ] **Di PowerShell (folder project)**
  ```powershell
  cd "C:\Users\halvis\Documents\CUY UNIVERSITY\New folder (2)"
  git init
  git add .
  git commit -m "Initial commit - Dojo Pondsel website"
  ```

## TAHAP 3: SETUP GITHUB

- [ ] **Buat GitHub Repository**
  - [ ] Login ke: https://github.com
  - [ ] Klik "+" → "New repository"
  - [ ] Nama: `dojo-pondsel`
  - [ ] Pilih: PUBLIC
  - [ ] Jangan initialize with README
  - [ ] Copy URL repository (contoh: https://github.com/halvis/dojo-pondsel.git)

- [ ] **Connect Local Repo ke GitHub**
  ```powershell
  git remote add origin https://github.com/USERNAME/dojo-pondsel.git
  git branch -M main
  ```

## TAHAP 4: PUSH KE GITHUB

- [ ] **Push Code (jalankan di PowerShell)**
  ```powershell
  git push -u origin main
  ```
  - [ ] Akan diminta login → ikuti instruksi pop-up
  - [ ] Tunggu sampai 100% selesai

## TAHAP 5: AKTIFKAN GITHUB PAGES

- [ ] **Settings Repository**
  - [ ] Buka: https://github.com/USERNAME/dojo-pondsel
  - [ ] Klik tab **"Settings"**
  - [ ] Menu kiri, klik **"Pages"**
  - [ ] Source: Pilih "Deploy from a branch"
  - [ ] Branch: "main" + folder "/ (root)"
  - [ ] Klik **"Save"**

## TAHAP 6: CEK WEBSITE LIVE

- [ ] **Tunggu 1-3 menit**
- [ ] **Buka browser ke**: `https://USERNAME.github.io/dojo-pondsel`
- [ ] **Website sudah ONLINE!** 🎉

---

## UPDATE WEBSITE DI KEMUDIAN HARI

Setiap ada perubahan, jalankan (di PowerShell):
```powershell
git add .
git commit -m "Update: deskripsi apa yang diubah"
git push
```

Tunggu 1-3 menit, website auto-update! ✅

---

## BANTUAN CEPAT

📖 File lengkap: Baca **QUICK_START_GITHUB.md** di folder project

❓ Git error? Cek bagian TROUBLESHOOTING di **QUICK_START_GITHUB.md**

🆘 Masih bingung? Hubungi support GitHub atau tanya di Stack Overflow

---

**Status Deploy Anda: ⏳ Menunggu Anda menjalankan langkah di atas!**
