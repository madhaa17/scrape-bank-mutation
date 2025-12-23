# Setup GitHub Repository

Repository Git sudah diinisialisasi dan initial commit sudah dibuat. Ikuti langkah berikut untuk push ke GitHub:

## Langkah-langkah:

### 1. Buat Repository di GitHub

1. Buka https://github.com dan login
2. Klik tombol "+" di pojok kanan atas
3. Pilih "New repository"
4. Isi nama repository (contoh: `auto-mutation`)
5. Pilih visibility (Public atau Private)
6. **JANGAN** centang "Initialize this repository with a README" (karena kita sudah punya)
7. Klik "Create repository"

### 2. Push ke GitHub

Setelah repository dibuat, jalankan perintah berikut di terminal:

```bash
cd /home/madha/Documents/experiments/auto-mutation

# Tambahkan remote repository (ganti YOUR_USERNAME dengan username GitHub Anda)
git remote add origin https://github.com/YOUR_USERNAME/auto-mutation.git

# Push ke GitHub
git push -u origin main
```

Atau jika menggunakan SSH:

```bash
git remote add origin git@github.com:YOUR_USERNAME/auto-mutation.git
git push -u origin main
```

### 3. Verifikasi

Buka repository di GitHub dan pastikan semua file sudah ter-upload dengan benar.

## Catatan Penting:

- File `.env` dan `node_modules/` sudah di-exclude oleh `.gitignore`
- Screenshots temporary juga sudah di-exclude
- Pastikan untuk membuat file `.env` di server sebelum menjalankan aplikasi
- Jangan commit file yang mengandung credentials atau informasi sensitif

## Update Repository di Masa Depan:

```bash
# Add perubahan
git add .

# Commit perubahan
git commit -m "Deskripsi perubahan"

# Push ke GitHub
git push
```

