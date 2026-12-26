<div align="center">

<p><img src="./.github/banner.jpg" alt="foru.io: Nembak doi, cukup satu link" width="100%" /></p>

<p>
  <a href="https://github.com/Raditt10/foru.io/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/Raditt10/foru.io/ci.yml?branch=main&style=flat-square&label=CI" alt="Status CI" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-b3124a?style=flat-square" alt="Lisensi MIT" /></a>
  <img src="https://img.shields.io/badge/node-22.12%2B-e11d5f?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node 22.12 atau lebih baru" />
  <img src="https://img.shields.io/badge/docker-ready-e04a82?style=flat-square&logo=docker&logoColor=white" alt="Siap Docker" />
</p>

<p>
  <a href="#cara-pakai">Cara pakai</a> •
  <a href="#memasang-sendiri">Memasang sendiri</a> •
  <a href="#bot-discord">Bot Discord</a> •
  <a href="#kustomisasi">Kustomisasi</a> •
  <a href="#kalau-ada-masalah">Kalau ada masalah</a>
</p>

<p><b><a href="https://foru.rafadityas.web.id">Coba langsung di foru.rafadityas.web.id</a></b></p>

</div>

**foru.io** adalah aplikasi web untuk nembak seseorang lewat satu link. Kamu menulis nama dan suratnya, lalu dia membuka amplop 3D, membaca, dan menjawab sendiri. Gratis, tanpa daftar, dan bisa dipasang di server sendiri.

<img src="./.github/preview.jpg" alt="Halaman utama, panduan bot, amplop, surat, pertanyaan, dan tanggal jadian" width="100%" />

## Fitur

| Fitur | Penjelasan |
| :--- | :--- |
| **Amplop 3D** | Bisa diputar dengan mouse atau jari sebelum dibuka. |
| **Surat buatan sendiri** | Tulis isi surat dan pertanyaannya sendiri, atau pakai teks bawaan. |
| **Tombol "gamau" yang kabur** | Tiga kali nolak masih dilayani. Setelah itu tombolnya lari. |
| **Perayaan** | Bunga bermekaran di sekeliling kartu dan tanggal jadian muncul begitu dijawab "IYA mau!". |
| **Dua bahasa** | Indonesia dan Inggris, dari halaman utama sampai isi surat. |
| **Bot Discord** | Buat link lewat `!tembak <nama>`, dan terima kabar "IYA" di channel. |

## Cara pakai

### Membuat link

1. Buka [foru.rafadityas.web.id](https://foru.rafadityas.web.id), lalu pilih bahasa lewat tombol **ID / EN** di kanan atas. Surat untuk doi memakai bahasa yang sama.
2. Pilih **Teks bawaan**, atau **Tulis sendiri** untuk mengganti isi surat (maksimal 300 karakter) dan pertanyaannya (maksimal 80 karakter). Pertanyaan selalu diawali nama doi, misalnya "Rara, nonton bareng yuk?".
3. Tulis nama doi, lalu klik **Buat link**.
4. Cek hasilnya lewat **Lihat dulu suratnya**, lalu klik **Salin link** dan kirim di chat mana pun.

<img src="./.github/usage.jpg" alt="Kiri: form berisi surat buatan sendiri dan link yang sudah jadi. Kanan: amplop dan surat yang dilihat doi." width="100%" />

Link yang sudah dikirim tidak ikut berubah. Kalau mau mengganti isinya, buat link baru.

### Yang dilihat doi

Doi cukup membuka link-nya di browser HP atau laptop.

1. **Amplop.** Digeser untuk memutar, diklik untuk membuka.
2. **Surat.** Tulisanmu muncul bersama tombol "Baca yuk!".
3. **Pertanyaan.** Ada tombol "IYA mau!" dan "gamau". Setiap kali "gamau" diklik, tombol "IYA" membesar. Setelah tiga kali, tombol "gamau" kabur saat didekati.
4. **Perayaan.** Begitu "IYA" dipilih, bunga bermekaran, kelopaknya berjatuhan, dan tanggal hari itu tampil sebagai tanggal jadian.

Ini buat seru-seruan. Kalau doi memang tidak mau, hargai jawabannya.

### Mengetahui jawabannya

Situs publik tidak mengirim kabar ke kamu, jadi jawabannya kamu dengar langsung dari doi. Kalau mau kabar otomatis saat dia memilih "IYA", [pasang foru.io sendiri](#memasang-sendiri) dan hubungkan [webhook Discord](#bot-discord).

### Menulis link secara manual

Semua isi surat dibawa oleh parameter di link:

| Parameter | Isi |
| :--- | :--- |
| `target` | Nama doi. Wajib. Tanpa ini yang terbuka adalah halaman utama. |
| `msg` | Isi surat, maksimal 300 karakter. |
| `ask` | Pertanyaan setelah nama, maksimal 80 karakter. |
| `lang` | `en` untuk surat berbahasa Inggris. |

Spasi dan tanda baca ditulis dalam bentuk URL, misalnya spasi menjadi `%20`:

```
https://foru.rafadityas.web.id/?target=Rara&ask=nonton%20bareng%20yuk%3F
```

### Privasi

Nama dan isi surat tidak masuk database, tapi menempel di link. Siapa pun yang memegang link-nya bisa membacanya, dan alamat yang dibuka tercatat di log server. Jangan menulis hal yang benar-benar rahasia.

## Memasang sendiri

### Dengan Docker

Butuh [Docker](https://docs.docker.com/get-started/get-docker/) dengan Compose 2.24 atau lebih baru.

```bash
git clone https://github.com/Raditt10/foru.io.git
cd foru.io
docker compose up -d --build
```

Buka `http://localhost:4001`. Perintah lain yang sering dipakai:

| Keperluan | Perintah |
| :--- | :--- |
| Memperbarui ke versi terbaru | `git pull && docker compose up -d --build` |
| Menerapkan perubahan `backend/.env` | `docker compose up -d` |
| Melihat log backend dan bot | `docker compose logs -f backend` |
| Mematikan | `docker compose down` |

### Tanpa Docker

Butuh [Node.js](https://nodejs.org/) 22.12 atau lebih baru. Versi 20 juga bisa, minimal 20.19.

```bash
# Terminal 1: backend di http://localhost:5000
cd backend
npm install
npm start

# Terminal 2: frontend di http://localhost:5173
cd frontend
npm install
npm run dev
```

Buka `http://localhost:5173`. Setelah `npm install` di kedua folder, `npm start` dan `npm run dev` juga bisa dijalankan dari folder utama.

### Di domain sendiri

Arahkan reverse proxy ke `localhost:4001` dan pakai HTTPS, karena browser hanya mengizinkan tombol **Salin link** di HTTPS atau `localhost`. Contoh dengan [Caddy](https://caddyserver.com/), yang mengurus sertifikatnya otomatis:

```
foru.contoh.com {
    reverse_proxy localhost:4001
}
```

## Bot Discord

Bot dan webhook bersifat opsional, dan hanya berlaku di foru.io yang kamu pasang sendiri. Tanpa keduanya, aplikasi tetap berjalan normal.

1. Buat bot di [Discord Developer Portal](https://discord.com/developers/applications), nyalakan **Message Content Intent**, lalu undang ke server kamu.
2. Salin `backend/.env.example` menjadi `backend/.env`, lalu isi token bot dan URL webhook.
3. Jalankan ulang aplikasinya.

Langkah lengkapnya ada di halaman [`/discord`](https://foru.rafadityas.web.id/discord). Buka dari situs yang kamu pasang, misalnya `http://localhost:4001/discord`, supaya contoh konfigurasinya langsung memakai alamatmu.

| Perintah | Hasil |
| :--- | :--- |
| `!tembak Rara` | Bot membalas dengan link surat untuk Rara, memakai teks bawaan. |
| `!gombal Rara` | Sama dengan `!tembak`. |

Saat doi memilih "IYA", webhook mengirim pesan ini ke channel. Pesannya juga terkirim kalau kamu sendiri yang menekan "IYA" saat mencoba.

> **Misi Berhasil!**<br />
> Target **Rara** akhirnya bilang YES setelah **3** kali nolak!

### Konfigurasi

Semua pengaturan ada di `backend/.env`. File ini berisi rahasia dan sudah diabaikan Git, jadi jangan dibagikan.

| Variabel | Default | Kegunaan |
| :--- | :--- | :--- |
| `DISCORD_BOT_TOKEN` | – | Token bot untuk perintah `!tembak` dan `!gombal`. |
| `DISCORD_WEBHOOK_URL` | – | Tujuan kabar saat doi menjawab "IYA". |
| `FRONTEND_URL` | `http://localhost:5173` | Alamat situs di link buatan bot. Dengan Docker, isi `http://localhost:4001` atau domainmu. |
| `PORT` | `5000` | Port backend. Kalau diubah, sesuaikan juga `frontend/vite.config.ts`. Di Docker selalu `5000`. |

## Kustomisasi

| Yang diubah | Lokasi |
| :--- | :--- |
| Semua teks, Indonesia dan Inggris | `frontend/src/components/*.text.ts` |
| Foto dan GIF di halaman pertanyaan | Bagian atas `frontend/src/components/Gombalan.tsx` |
| Berapa kali "gamau" bisa diklik | `RUN_AFTER` di `frontend/src/components/Gombalan.tsx` |
| Warna utama | Variabel di awal `frontend/src/index.css` |
| Balasan bot dan pesan webhook | `backend/utils/discordBot.js` dan `backend/utils/discord.js` |
| Port situs di Docker | Angka `4001` di `docker-compose.yml` |

## Pengembangan

Frontend memakai React 19, TypeScript, Vite, GSAP, dan Lenis. Backend memakai Express 5 dan discord.js. Di Docker, Nginx menyajikan frontend dan meneruskan `/api` ke backend.

```
foru.io/
├── backend/
│   ├── server.js             # API
│   └── utils/                # Bot dan webhook Discord
├── frontend/
│   ├── src/components/
│   │   ├── Landing.tsx       # Halaman utama
│   │   ├── Guide.tsx         # Panduan bot (/discord)
│   │   ├── Letter.tsx        # Amplop dan surat
│   │   ├── Gombalan.tsx      # Pertanyaan dan perayaan
│   │   └── *.text.ts         # Semua teks
│   └── nginx.conf
└── docker-compose.yml
```

| Metode | Alamat | Kegunaan |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Mengecek apakah backend hidup. |
| `POST` | `/api/track` | Dipanggil halaman surat saat doi memilih "IYA", lalu diteruskan ke webhook. Isinya JSON: `targetName`, `noClicks`, dan `success`. |

Kedua endpoint terbuka tanpa login.

## Kalau ada masalah

| Gejala | Solusi |
| :--- | :--- |
| Port `4001` sudah dipakai | Ganti angka `4001` di `docker-compose.yml`, lalu jalankan ulang. |
| Docker Compose menolak bagian `env_file` | Perbarui Compose ke 2.24 atau lebih baru. |
| **Salin link** tidak menyalin | Buka situsnya lewat HTTPS atau `localhost`. Link-nya sudah terpilih, jadi bisa disalin manual. |
| Link dari bot mengarah ke `localhost` | Isi `FRONTEND_URL` dengan alamat situsmu, lalu jalankan ulang. |
| Bot tidak menjawab | Cek log backend, lalu ikuti bagian [Kalau tidak jalan](https://foru.rafadityas.web.id/discord#masalah) di panduan bot. |

Masih buntu? [Buat issue](https://github.com/Raditt10/foru.io/issues/new/choose).

## Kontribusi

Laporan bug, ide, dan pull request diterima dengan senang hati. Baca dulu [CONTRIBUTING.md](./CONTRIBUTING.md).

## Lisensi

[MIT](./LICENSE). Dibuat oleh [Raditt10](https://github.com/Raditt10). Foto dan GIF di halaman pertanyaan dimuat dari Pinterest dan Tenor, dan tidak termasuk dalam lisensi ini.
