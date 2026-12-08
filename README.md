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
  <img src="https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Vite_7-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=white" alt="GSAP" />
  <img src="https://img.shields.io/badge/Express_5-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/Discord.js_v14-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Discord.js" />
</p>

<p>
  <a href="#-fitur">Fitur</a> •
  <a href="#-preview">Preview</a> •
  <a href="#-tech-stack">Tech Stack</a> •
  <a href="#-memulai">Memulai</a> •
  <a href="#-konfigurasi">Konfigurasi</a> •
  <a href="#-api">API</a> •
  <a href="#-lisensi">Lisensi</a>
</p>

</div>

---

## 📖 Tentang

**foru.io** adalah aplikasi web interaktif untuk "nembak" seseorang secara kreatif. Buat link personal lewat Discord bot atau langsung, lalu kirim ke doi. Halaman yang terbuka menampilkan animasi amplop, countdown, dan tombol **"gamau"** yang kabur setiap kali didekati.

Saat doi menjawab **"IYA mau!"**, notifikasi real-time langsung terkirim ke server Discord kamu.

## ✨ Fitur

| | Fitur | Deskripsi |
| :-: | :--- | :--- |
| 💌 | **Animasi Amplop** | Pembuka halaman dengan animasi GSAP yang halus. |
| ⏳ | **Countdown** | Membangun suasana sebelum pertanyaan utama muncul. |
| 🏃 | **Tombol "Gamau" Kabur** | Tombol penolakan yang berpindah posisi saat didekati. |
| 🎉 | **Confetti** | Efek perayaan saat jawaban "IYA mau!" dipilih. |
| 🤖 | **Discord Bot** | Command `!tembak <nama>` / `!gombal <nama>` untuk generate link personal. |
| 🔔 | **Discord Webhook** | Notifikasi real-time ketika target menerima. |
| 📱 | **Responsif** | Optimal di desktop maupun mobile. |
| 🐳 | **Docker Ready** | Deploy frontend + backend dengan satu perintah. |

## 🖼 Preview

<div align="center">
  <table>
    <tr>
      <td align="center">
        <img src="./screenshot/landscape1.png" width="360" alt="Desktop - halaman utama" />
        <br/><sub><b>Desktop</b> — Halaman utama</sub>
      </td>
      <td align="center">
        <img src="./screenshot/landscape2.png" width="360" alt="Desktop - halaman target" />
        <br/><sub><b>Desktop</b> — Halaman target</sub>
      </td>
    </tr>
    <tr>
      <td colspan="2" align="center">
        <img src="./screenshot/potrait.png" width="220" alt="Mobile - halaman utama" />
        <br/><sub><b>Mobile</b> — Halaman utama</sub>
      </td>
    </tr>
  </table>
</div>

## 🛠 Tech Stack

<table>
  <tr>
    <th align="left">Frontend</th>
    <th align="left">Backend</th>
    <th align="left">Infrastruktur</th>
  </tr>
  <tr valign="top">
    <td>
      React 19<br/>
      Vite 7<br/>
      TypeScript 5.9<br/>
      GSAP 3.14<br/>
      canvas-confetti
    </td>
    <td>
      Node.js 20<br/>
      Express 5<br/>
      Discord.js 14<br/>
      dotenv, cors
    </td>
    <td>
      Docker &amp; Docker Compose<br/>
      Nginx (static serving)
    </td>
  </tr>
</table>

## 📂 Struktur Project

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

## 🚀 Memulai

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

## ⚙️ Konfigurasi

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

## 💬 Penggunaan

**Via Discord**

```
!tembak NamaDia
```

Bot akan membalas dengan link personal, contoh: `https://for-u.io/?target=NamaDia`.

**Manual** — cukup tambahkan query `?target=<nama>` ke URL frontend.

## 🔌 API

| Method | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Health check server. |
| `POST` | `/api/track` | Mencatat jawaban & mengirim notifikasi ke Discord webhook. |

## 🤝 Kontribusi

Kontribusi sangat terbuka!

1. Fork repository ini
2. Buat branch fitur: `git checkout -b feat/fitur-baru`
3. Commit perubahan: `git commit -m "feat: tambah fitur baru"`
4. Push ke branch: `git push origin feat/fitur-baru`
5. Buka Pull Request

## 📄 Lisensi

Didistribusikan di bawah **MIT License**. Lihat [`LICENSE`](./LICENSE) untuk detail.

---

<div align="center">
  <sub>Dibuat dengan 💖 oleh <a href="https://github.com/Raditt10">Raditt10</a></sub>
</div>
