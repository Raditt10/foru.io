// Teks di antara `backtick` tampil sebagai kode
interface Section {
  id: string;
  title: string;
  numbered?: boolean;
  intro?: string;
  steps: { text: string; code?: string; link?: string }[];
  note?: string;
}

interface GuideText {
  title: string;
  heading: [string, string];
  lead: string;
  contents: string;
  make: string;
  copy: string;
  copied: string;
  sections: Section[];
  troubleTitle: string;
  troubles: [string, string][];
  back: string;
}

const PORTAL = 'https://discord.com/developers/applications';
const CLONE = 'git clone https://github.com/Raditt10/foru.io.git\ncd foru.io/backend\ncp .env.example .env';
const env = (token: string, webhook: string) =>
  `DISCORD_BOT_TOKEN=${token}\nDISCORD_WEBHOOK_URL=${webhook}\nFRONTEND_URL=${window.location.origin}`;
const RUN_BOT = 'npm install\nnode server.js';
const LOG = 'Server is running on port 5000\nDiscord Bot is online as foru.io#1234';
const RUN_SITE = 'cd foru.io/frontend\nnpm install\nnpm run dev';
const DOCKER = 'docker compose up -d --build';

const id: GuideText = {
  title: 'Pasang bot Discord | foru.io',
  heading: ['Pasang bot Discord,', 'dari nol sampai jalan.'],
  lead: 'Bot foru.io kamu jalankan sendiri di komputer atau server milikmu. Ikuti saja urutannya dari atas ke bawah.',
  contents: 'Isi panduan',
  make: 'Buat link',
  copy: 'Salin',
  copied: 'Tersalin',
  sections: [
    {
      id: 'siapkan',
      title: 'Yang perlu disiapkan',
      steps: [
        { text: 'Akun Discord dan server tempat kamu punya izin “Manage Server”.' },
        { text: 'Node.js versi 20 atau lebih baru, dan Git.' },
        { text: 'Komputer atau server yang tetap menyala. Bot hanya menjawab selama programnya berjalan.' },
      ],
    },
    {
      id: 'aplikasi',
      title: 'Buat aplikasi bot',
      numbered: true,
      steps: [
        { text: 'Buka Discord Developer Portal dan masuk dengan akun Discord kamu.', link: PORTAL },
        { text: 'Klik “New Application”, beri nama, lalu klik “Create”. Nama ini yang nanti muncul di server.' },
      ],
    },
    {
      id: 'token',
      title: 'Ambil token bot',
      numbered: true,
      steps: [
        { text: 'Buka menu “Bot”, klik “Reset Token”, lalu simpan tokennya. Token hanya ditampilkan sekali.' },
        { text: 'Di halaman yang sama, nyalakan “Message Content Intent”. Tanpa ini bot tidak bisa membaca perintahmu.' },
        { text: 'Klik “Save Changes”.' },
      ],
      note: 'Token itu seperti kata sandi. Jangan dibagikan atau diunggah ke GitHub. Kalau telanjur bocor, klik “Reset Token” lagi supaya token lama mati.',
    },
    {
      id: 'undang',
      title: 'Undang bot ke server',
      numbered: true,
      steps: [
        { text: 'Buka menu “OAuth2”, lalu cari “OAuth2 URL Generator”.' },
        { text: 'Di bagian “Scopes”, centang `bot`.' },
        { text: 'Di bagian “Bot Permissions”, centang “View Channels”, “Send Messages”, dan “Read Message History”.' },
        { text: 'Salin link di bagian bawah, buka di browser, pilih servermu, lalu klik “Authorize”.' },
      ],
    },
    {
      id: 'webhook',
      title: 'Buat webhook (opsional)',
      numbered: true,
      intro: 'Webhook mengirim kabar ke channel saat doi menjawab “IYA”. Lewati bagian ini kalau tidak perlu.',
      steps: [
        { text: 'Di Discord, buka pengaturan channel tujuan, lalu “Integrations” dan “Webhooks”.' },
        { text: 'Klik “New Webhook”, lalu “Copy Webhook URL”.' },
      ],
      note: 'Kabar ini dikirim oleh backend, jadi hanya berlaku untuk situs foru.io yang kamu jalankan sendiri.',
    },
    {
      id: 'konfigurasi',
      title: 'Isi konfigurasi',
      numbered: true,
      steps: [
        { text: 'Unduh project-nya dan salin contoh konfigurasinya.', code: CLONE },
        { text: 'Buka file `.env` di folder `backend`, lalu isi tiga baris ini. Kalau tidak memakai webhook, biarkan nilai `DISCORD_WEBHOOK_URL` seperti contohnya.', code: env('token_bot_kamu', 'url_webhook_kamu') },
      ],
      note: '`FRONTEND_URL` adalah alamat situs yang dipakai di link buat doi. Alamat `localhost` hanya terbuka di komputermu sendiri, jadi pakai domain kalau link-nya mau dikirim.',
    },
    {
      id: 'jalankan',
      title: 'Jalankan',
      numbered: true,
      steps: [
        { text: 'Dari folder `backend`, jalankan bot-nya.', code: RUN_BOT },
        { text: 'Bot sudah aktif kalau muncul dua baris seperti ini.', code: LOG },
        { text: 'Untuk menjalankan situsnya juga, buka terminal baru.', code: RUN_SITE },
      ],
      note: 'Lebih suka Docker? Isi `FRONTEND_URL` dengan `http://localhost:4001` atau domainmu, lalu jalankan `' + DOCKER + '` dari folder utama. Ulangi perintah itu setiap kali `.env` berubah.',
    },
    {
      id: 'coba',
      title: 'Coba perintahnya',
      numbered: true,
      steps: [
        { text: 'Ketik ini di channel yang bisa dibaca bot. Perintah `!gombal` hasilnya sama.', code: '!tembak Rara' },
        { text: 'Bot membalas dengan link surat untuk Rara. Tinggal kirim ke orangnya.' },
        { text: 'Kalau webhook terpasang, buka link itu dan jawab “IYA mau!” untuk memastikan kabarnya masuk.' },
      ],
    },
  ],
  troubleTitle: 'Kalau tidak jalan',
  troubles: [
    ['Muncul “An invalid token was provided”', 'Token salah atau sudah diganti. Klik “Reset Token”, tempel yang baru di `.env`, lalu jalankan ulang bot-nya.'],
    ['Muncul “Used disallowed intents”', '“Message Content Intent” belum menyala. Nyalakan di menu “Bot”, simpan, lalu jalankan ulang.'],
    ['Muncul “Discord Bot Token not configured”', '`DISCORD_BOT_TOKEN` belum terbaca. Pastikan file `.env` ada di folder `backend` dan `node server.js` dijalankan dari folder itu.'],
    ['Bot online tapi tidak membalas', 'Periksa izin bot di channel itu: “View Channels”, “Send Messages”, dan “Read Message History”.'],
    ['Link dari bot tidak bisa dibuka doi', '`FRONTEND_URL` masih `localhost`. Ganti dengan alamat situs yang bisa dibuka siapa saja.'],
    ['Kabar “IYA” tidak masuk ke channel', 'Periksa `DISCORD_WEBHOOK_URL` dan pastikan backend sedang berjalan. Setelah mengubah `.env`, jalankan ulang backend.'],
  ],
  back: 'Kembali ke foru.io',
};

const en: GuideText = {
  title: 'Set up the Discord bot | foru.io',
  heading: ['Set up the Discord bot,', 'from zero to running.'],
  lead: 'You run the foru.io bot yourself, on your own computer or server. Just follow the steps from top to bottom.',
  contents: 'In this guide',
  make: 'Create link',
  copy: 'Copy',
  copied: 'Copied',
  sections: [
    {
      id: 'siapkan',
      title: 'What you need',
      steps: [
        { text: 'A Discord account and a server where you have the “Manage Server” permission.' },
        { text: 'Node.js 20 or newer, and Git.' },
        { text: 'A computer or server that stays on. The bot only answers while its program is running.' },
      ],
    },
    {
      id: 'aplikasi',
      title: 'Create the bot application',
      numbered: true,
      steps: [
        { text: 'Open the Discord Developer Portal and log in with your Discord account.', link: PORTAL },
        { text: 'Click “New Application”, give it a name, then click “Create”. This name will show up in your server.' },
      ],
    },
    {
      id: 'token',
      title: 'Get the bot token',
      numbered: true,
      steps: [
        { text: 'Open the “Bot” menu, click “Reset Token”, and save the token. It is only shown once.' },
        { text: 'On the same page, turn on “Message Content Intent”. Without it the bot cannot read your commands.' },
        { text: 'Click “Save Changes”.' },
      ],
      note: 'Treat the token like a password. Do not share it or upload it to GitHub. If it leaks, click “Reset Token” again to disable the old one.',
    },
    {
      id: 'undang',
      title: 'Invite the bot to your server',
      numbered: true,
      steps: [
        { text: 'Open the “OAuth2” menu and find “OAuth2 URL Generator”.' },
        { text: 'Under “Scopes”, check `bot`.' },
        { text: 'Under “Bot Permissions”, check “View Channels”, “Send Messages”, and “Read Message History”.' },
        { text: 'Copy the link at the bottom, open it in your browser, pick your server, then click “Authorize”.' },
      ],
    },
    {
      id: 'webhook',
      title: 'Create a webhook (optional)',
      numbered: true,
      intro: 'The webhook posts to a channel when someone answers “YES”. Skip this part if you do not need it.',
      steps: [
        { text: 'In Discord, open the settings of the channel you want, then “Integrations” and “Webhooks”.' },
        { text: 'Click “New Webhook”, then “Copy Webhook URL”.' },
      ],
      note: 'The backend sends these messages, so they only work for a foru.io site that you run yourself.',
    },
    {
      id: 'konfigurasi',
      title: 'Fill in the configuration',
      numbered: true,
      steps: [
        { text: 'Download the project and copy the example configuration.', code: CLONE },
        { text: 'Open the `.env` file in the `backend` folder and fill in these three lines. If you are not using a webhook, leave `DISCORD_WEBHOOK_URL` as it is in the example.', code: env('your_bot_token', 'your_webhook_url') },
      ],
      note: '`FRONTEND_URL` is the site address used in the links you send. A `localhost` address only opens on your own computer, so use a domain if you want to send the link.',
    },
    {
      id: 'jalankan',
      title: 'Run it',
      numbered: true,
      steps: [
        { text: 'From the `backend` folder, start the bot.', code: RUN_BOT },
        { text: 'The bot is running once you see two lines like these.', code: LOG },
        { text: 'To run the site as well, open a new terminal.', code: RUN_SITE },
      ],
      note: 'Prefer Docker? Set `FRONTEND_URL` to `http://localhost:4001` or your domain, then run `' + DOCKER + '` from the main folder. Run it again every time `.env` changes.',
    },
    {
      id: 'coba',
      title: 'Try the command',
      numbered: true,
      steps: [
        { text: 'Type this in a channel the bot can read. The `!gombal` command does the same thing.', code: '!tembak Rara' },
        { text: 'The bot replies, in Indonesian, with a letter link for Rara. Add `&lang=en` to the end of the link for an English letter.' },
        { text: 'If you set up a webhook, open the link and answer “IYA mau!” to check that the message arrives.' },
      ],
    },
  ],
  troubleTitle: 'If something goes wrong',
  troubles: [
    ['It says “An invalid token was provided”', 'The token is wrong or has been replaced. Click “Reset Token”, paste the new one into `.env`, then restart the bot.'],
    ['It says “Used disallowed intents”', '“Message Content Intent” is off. Turn it on in the “Bot” menu, save, then restart.'],
    ['It says “Discord Bot Token not configured”', '`DISCORD_BOT_TOKEN` was not found. Make sure `.env` is in the `backend` folder and you run `node server.js` from that folder.'],
    ['The bot is online but does not reply', 'Check the bot permissions in that channel: “View Channels”, “Send Messages”, and “Read Message History”.'],
    ['The link from the bot does not open for others', '`FRONTEND_URL` is still `localhost`. Change it to a site address anyone can open.'],
    ['The “YES” message never arrives', 'Check `DISCORD_WEBHOOK_URL` and make sure the backend is running. Restart the backend after changing `.env`.'],
  ],
  back: 'Back to foru.io',
};

export const GUIDE_TEXT = { id, en };
