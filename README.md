<div align="center">

<img src="./.github/banner.svg" alt="foru.io banner" width="100%" />

<h3>Web interaktif untuk menyatakan perasaan — dengan cara yang kreatif.</h3>

<p>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-ff5f8f?style=flat-square" alt="License: MIT" /></a>
  <img src="https://img.shields.io/badge/node-%3E%3D20-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node >= 20" />
  <img src="https://img.shields.io/badge/docker-ready-2496ED?style=flat-square&logo=docker&logoColor=white" alt="Docker ready" />
  <img src="https://img.shields.io/github/last-commit/Raditt10/foru.io?style=flat-square&color=7b2ff7" alt="Last commit" />
  <img src="https://img.shields.io/github/stars/Raditt10/foru.io?style=flat-square&color=e0407a" alt="Stars" />
</p>

<p>
  <a href="#fitur">Fitur</a> •
  <a href="#preview">Preview</a> •
  <a href="#tech-stack">Tech Stack</a> •
  <a href="#memulai">Memulai</a> •
  <a href="#konfigurasi">Konfigurasi</a> •
  <a href="#api">API</a> •
  <a href="#lisensi">Lisensi</a>
</p>

</div>

---

## Tentang

**foru.io** adalah aplikasi web interaktif untuk "nembak" seseorang secara kreatif. Buat link personal lewat Discord bot atau langsung, lalu kirim ke doi. Halaman yang terbuka menampilkan animasi amplop, countdown, dan tombol **"gamau"** yang kabur setiap kali didekati.

Saat doi menjawab **"IYA mau!"**, notifikasi real-time langsung terkirim ke server Discord kamu.

## Fitur

| Fitur | Deskripsi |
| :--- | :--- |
| **Animasi Amplop** | Pembuka halaman dengan animasi GSAP yang halus. |
| **Countdown** | Membangun suasana sebelum pertanyaan utama muncul. |
| **Tombol "Gamau" Kabur** | Tombol penolakan yang berpindah posisi saat didekati. |
| **Confetti** | Efek perayaan saat jawaban "IYA mau!" dipilih. |
| **Discord Bot** | Command `!tembak <nama>` / `!gombal <nama>` untuk generate link personal. |
| **Discord Webhook** | Notifikasi real-time ketika target menerima. |
| **Responsif** | Optimal di desktop maupun mobile. |
| **Docker Ready** | Deploy frontend + backend dengan satu perintah. |

## Preview

### Desktop

<p align="center">
  <img src="./screenshot/landscape1.png" width="49%" alt="Desktop - halaman utama" />
  <img src="./screenshot/landscape2.png" width="49%" alt="Desktop - halaman target" />
</p>
<p align="center"><sub>Halaman utama &nbsp;·&nbsp; Halaman target</sub></p>

### Mobile

<p align="center">
  <img src="./screenshot/potrait.png" width="260" alt="Mobile - halaman utama" />
</p>
<p align="center"><sub>Halaman utama</sub></p>

## Tech Stack

| Layer | Teknologi | Kegunaan |
| :--- | :--- | :--- |
| Frontend | <img src="https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React_19" /> | Library UI |
| Frontend | <img src="https://img.shields.io/badge/Vite_7-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite_7" /> | Build tool & dev server |
| Frontend | <img src="https://img.shields.io/badge/TypeScript_5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript_5.9" /> | Type safety |
| Frontend | <img src="https://img.shields.io/badge/GSAP_3.14-88CE02?style=for-the-badge&logo=greensock&logoColor=white" alt="GSAP_3.14" /> | Animasi |
| Backend | <img src="https://img.shields.io/badge/Node.js_20-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js_20" /> | Runtime |
| Backend | <img src="https://img.shields.io/badge/Express_5-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express_5" /> | REST API |
| Backend | <img src="https://img.shields.io/badge/Discord.js_14-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Discord.js_14" /> | Bot & webhook |
| Infrastruktur | <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" /> | Containerisasi |
| Infrastruktur | <img src="https://img.shields.io/badge/Nginx-009639?style=for-the-badge&logo=nginx&logoColor=white" alt="Nginx" /> | Static serving |

## Struktur Project

```
foru.io/
├── backend/               # Express API + Discord bot
│   ├── server.js          # Entry point & routes
│   └── utils/
│       ├── discord.js     # Webhook notifier
│       └── discordBot.js  # Bot command handler
├── frontend/              # React + Vite app
│   ├── src/components/    # Background, Gombalan, HeartEffect
│   └── nginx.conf         # Konfigurasi Nginx production
├── screenshot/            # Gambar preview
└── docker-compose.yml
```

## Memulai

### Prasyarat

- [Node.js](https://nodejs.org/) **v20+**
- [Docker](https://www.docker.com/) *(opsional, untuk deployment)*
- Discord Bot Token & Webhook URL *(opsional, untuk fitur Discord)*

### Instalasi Lokal

```bash
# 1. Clone repository
git clone https://github.com/Raditt10/foru.io.git
cd foru.io

# 2. Jalankan backend
cd backend
npm install
cp .env.example .env   # atau buat .env manual, lihat bagian Konfigurasi
node server.js

# 3. Jalankan frontend (terminal baru)
cd frontend
npm install
npm run dev
```

Frontend berjalan di `http://localhost:5173`, backend di `http://localhost:5000`.

### Menggunakan Docker

```bash
docker compose up -d --build
```

Aplikasi tersedia di `http://localhost:4001`.

## Konfigurasi

Buat file `backend/.env`:

| Variabel | Wajib | Default | Deskripsi |
| :--- | :-: | :--- | :--- |
| `PORT` | – | `5000` | Port server backend. |
| `DISCORD_BOT_TOKEN` | – | – | Token bot untuk command `!tembak` / `!gombal`. |
| `DISCORD_WEBHOOK_URL` | – | – | Webhook tujuan notifikasi saat target menerima. |
| `FRONTEND_URL` | – | `http://localhost:5173` | Base URL yang dipakai bot untuk membuat link. |

```env
PORT=5000
DISCORD_BOT_TOKEN=your_bot_token
DISCORD_WEBHOOK_URL=https://discord.com/api/webhooks/xxx/yyy
FRONTEND_URL=https://for-u.io
```

## Penggunaan

**Via Discord**

```
!tembak NamaDia
```

Bot akan membalas dengan link personal, contoh: `https://for-u.io/?target=NamaDia`.

**Manual** — cukup tambahkan query `?target=<nama>` ke URL frontend.

## API

| Method | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Health check server. |
| `POST` | `/api/track` | Mencatat jawaban & mengirim notifikasi ke Discord webhook. |

## Kontribusi

Kontribusi sangat terbuka!

1. Fork repository ini
2. Buat branch fitur: `git checkout -b feat/fitur-baru`
3. Commit perubahan: `git commit -m "feat: tambah fitur baru"`
4. Push ke branch: `git push origin feat/fitur-baru`
5. Buka Pull Request

## Lisensi

Didistribusikan di bawah **MIT License**. Lihat [`LICENSE`](./LICENSE) untuk detail.

---

<div align="center">
  <sub>Dibuat oleh <a href="https://github.com/Raditt10">Raditt10</a></sub>
</div>
