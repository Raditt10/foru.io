# Berkontribusi ke foru.io

Terima kasih sudah mau membantu. Laporan bug, ide, dan perbaikan teks sama bergunanya dengan kode.

## Melapor bug atau mengusulkan ide

Buat lewat [halaman Issues](https://github.com/Raditt10/foru.io/issues/new/choose). Jangan menempelkan token bot atau URL webhook, karena issue bisa dibaca siapa pun.

## Mengubah kode

1. Fork repo ini, lalu buat branch dari `main`, misalnya `feat/nama-fitur` atau `fix/nama-bug`.
2. Jalankan proyeknya dengan mengikuti [README](./README.md#tanpa-docker).
3. Buat perubahannya. Satu pull request untuk satu topik.
4. Pastikan kedua perintah ini lolos di folder `frontend`:

   ```bash
   npm run lint
   npm run build
   ```

5. Kirim pull request ke `main`. Kalau tampilan berubah, sertakan tangkapan layar di desktop dan HP.

CI menjalankan perintah yang sama, lalu mencoba menyalakan aplikasinya dengan Docker.

## Aturan singkat

- **Teks** ada di `frontend/src/components/*.text.ts`. Isi versi Indonesia dan Inggris sekaligus, karena build gagal kalau salah satunya kurang.
- **Commit** ditulis dalam bahasa Inggris dengan format [Conventional Commits](https://www.conventionalcommits.org/), misalnya `fix(frontend): show all phone mockups in full on mobile`.
- **Rahasia** seperti isi `backend/.env` tidak boleh ikut di-commit.
