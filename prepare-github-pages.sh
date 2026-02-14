#!/bin/bash
# Script untuk menyiapkan files untuk GitHub Pages
# Jalankan: bash prepare-github-pages.sh

echo "🔧 Menyiapkan files untuk GitHub Pages..."

# Buat folder deploy
mkdir -p github-pages
cd github-pages

# Copy semua files dari public
cp -r ../public/* .

# Update path di HTML files
echo "📝 Mengupdate path di HTML files..."

# Ganti ../src/ menjadi src/
sed -i 's|../src/|src/|g' *.html

# Copy folder src, config, docs
cp -r ../src .
cp -r ../config .
cp -r ../docs .

echo "✅ Siap untuk di-push ke GitHub!"
echo ""
echo "Langkah selanjutnya:"
echo "1. cd github-pages"
echo "2. git init"
echo "3. git add ."
echo "4. git commit -m 'Initial commit'"
echo "5. git branch -M main"
echo "6. git remote add origin https://github.com/USERNAME/REPO.git"
echo "7. git push -u origin main"
