<div align="center">

<img src="./.github/banner.jpg" alt="foru.io: Nembak doi, cukup satu link" width="100%" />

<br /><br />

<p>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-b3124a?style=flat-square" alt="License: MIT" /></a>
  <img src="https://img.shields.io/badge/node-%3E%3D20-e11d5f?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node >= 20" />
  <img src="https://img.shields.io/badge/docker-ready-e04a82?style=flat-square&logo=docker&logoColor=white" alt="Docker ready" />
  <img src="https://img.shields.io/github/stars/Raditt10/foru.io?style=flat-square&color=d3a25c" alt="Stars" />
</p>

<p>
  <a href="#fitur">Fitur</a> •
  <a href="#menjalankan">Menjalankan</a> •
  <a href="#bot-discord">Bot Discord</a> •
  <a href="#format-link">Format link</a> •
  <a href="#pengembangan">Pengembangan</a>
</p>

</div>

**foru.io** adalah aplikasi web interaktif untuk "nembak" seseorang secara kreatif. Tulis namanya, kirim link-nya, lalu biarkan dia membuka amplop, membaca suratmu, dan menjawab sendiri.

<img src="./.github/preview.jpg" alt="Halaman utama, panduan bot, amplop, surat, pertanyaan, dan tanggal jadian" width="100%" />

## Fitur

| | |
| :--- | :--- |
| **Amplop 3D** | Bisa diputar dengan mouse atau jari, lengkap dengan sisi alamat dan pin emas. |
| **Surat buatan sendiri** | Pakai teks bawaan, atau tulis isi surat dan pertanyaannya sendiri. |
| **Tombol "gamau" yang kabur** | Tiga kali nolak masih dilayani. Setelah itu tombolnya lari. |
| **Perayaan** | Confetti dan tanggal jadian langsung muncul begitu dijawab "IYA mau!". |
| **Dua bahasa** | Indonesia dan Inggris, dari halaman utama sampai isi surat. |
| **Bot Discord** | Buat link lewat `!tembak <nama>`, dan terima kabar "IYA" lewat webhook. |

## Menjalankan

### Dengan Docker

```bash
git clone https://github.com/Raditt10/foru.io.git
cd foru.io
docker compose up -d --build
```

Buka `http://localhost:4001`. Jalankan ulang perintah terakhir setiap kali kode atau `backend/.env` berubah.

### Tanpa Docker

Butuh [Node.js](https://nodejs.org/) 20 atau lebih baru.

```bash
# Terminal 1: backend di http://localhost:5000
cd backend
npm install
cp .env.example .env
node server.js

# Terminal 2: frontend di http://localhost:5173
cd frontend
npm install
npm run dev
```

## Bot Discord

Bot dan webhook bersifat opsional. Tanpa keduanya, aplikasi tetap berjalan normal.

Panduan lengkap dari membuat bot sampai mengatasi masalah ada di halaman **`/discord`** pada aplikasinya, misalnya `http://localhost:4001/discord`. Pengaturannya disimpan di `backend/.env`:

| Variabel | Default | Kegunaan |
| :--- | :--- | :--- |
| `DISCORD_BOT_TOKEN` | – | Token bot untuk perintah `!tembak` dan `!gombal`. |
| `DISCORD_WEBHOOK_URL` | – | Tujuan kabar saat doi menjawab "IYA". |
| `FRONTEND_URL` | `http://localhost:5173` | Alamat situs di link buatan bot. Dengan Docker, isi `http://localhost:4001` atau domainmu. |
| `PORT` | `5000` | Port backend. Di Docker selalu `5000`. |

## Format link

Link dibuat otomatis di halaman utama. Kalau mau menulisnya sendiri:

| Parameter | Isi |
| :--- | :--- |
| `target` | Nama doi. Wajib. |
| `lang` | `en` untuk surat berbahasa Inggris. |
| `msg` | Isi surat, maksimal 300 karakter. |
| `ask` | Pertanyaan setelah nama, maksimal 80 karakter. |

Contoh: `http://localhost:4001/?target=Rara&ask=nonton%20yuk%3F`

Nama dan isi surat tersimpan di link, jadi siapa pun yang memegang link-nya bisa membacanya.

## Pengembangan

```
foru.io/
├── backend/                  # Express + discord.js
│   ├── server.js             # /api/health dan /api/track
│   └── utils/                # Bot dan webhook Discord
├── frontend/                 # React 19 + Vite + TypeScript, animasi GSAP
│   ├── src/components/
│   │   ├── Landing.tsx       # Halaman utama
│   │   ├── Guide.tsx         # Panduan bot (/discord)
│   │   ├── Letter.tsx        # Amplop dan surat
│   │   ├── Gombalan.tsx      # Pertanyaan dan perayaan
│   │   └── *.text.ts         # Semua teks, Indonesia dan Inggris
│   └── nginx.conf
└── docker-compose.yml
```

Kontribusi terbuka. Buat branch, lalu kirim pull request. Sebelum itu, pastikan `npm run lint` dan `npm run build` di folder `frontend` lolos.

## Lisensi

[MIT](./LICENSE). Dibuat oleh [Raditt10](https://github.com/Raditt10).
