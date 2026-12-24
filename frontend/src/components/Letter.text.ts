// Batas panjang teks buatan sendiri, dipakai form dan halaman surat
export const MAX_MESSAGE = 300;
export const MAX_QUESTION = 80;

const id = {
  title: (name: string) => `SURAT TERBUKA UNTUK ${name.toUpperCase()}`,
  openEnvelope: 'Buka amplop',
  to: 'Untuk',
  special: (name: string) => `Ada surat spesial buat kamu nih ${name}!`,
  clickHint: (name: string) => `(geser buat muter, klik buat buka ya ${name}!)`,
  greeting: (name: string) => `Haii ${name}!`,
  intro: 'Ada sesuatu yang udah lama pengen aku sampaiin... deg-degannya lebih besar dari kata-katanya',
  read: 'Baca yuk!',
  promise: (name: string) => `janji, gaakan kaget ya ${name}`,
  question: 'Kamu mau ngga jadi Pacarku?', // selalu didahului nama
  yes: 'IYA mau!',
  noReplies: [
    'Itu salah klik kan? Iya kann??',
    'Beneran mau no? Yakin banget?',
    'Oke oke... ini terakhir lho! Oke kalo masih no juga, aku anggap kamu emang gatau cara klik mau :(',
  ],
  runTexts: [
    'Masih yakin pilih NO terus?',
    'Aku tetep nunggu jawaban IYA kamu kok!',
    'Udah ah,, mending klik YES aja!!',
    'Serius deh, YES itu enak lho!!',
  ],
  noLabels: [
    'gamau', 'gamau ihh', 'pokoknya gamau',
    'beneran gamau!!', 'gamau titik!', 'GAMAU DONG!!', 'udah deh gamau', 'hahaha gamau!!',
  ],
  noCount: (count: number) => `Kamu udah nyoba pencet tombol gamau sebanyak ${count}x loh`,
  accepted: 'HOREE KAMU NERIMA AKU!!',
  official: (name: string) => `KITA RESMI PACARAN YA ${name.toUpperCase()}!`,
  kiss: 'muah!',
  dateTitle: 'TANGGAL JADIAN KITA!!',
  anniversary: 'Happy anniversary setiap hari!',
  wish: 'semoga kita selalu bahagia ya',
};

const en: typeof id = {
  title: name => `AN OPEN LETTER FOR ${name.toUpperCase()}`,
  openEnvelope: 'Open the envelope',
  to: 'For',
  special: name => `There's a special letter for you, ${name}!`,
  clickHint: name => `(drag to spin it, click to open it, ${name}!)`,
  greeting: name => `Hiii ${name}!`,
  intro: "There's something I've wanted to tell you for so long... my heart is louder than my words",
  read: 'Read it!',
  promise: name => `promise you won't freak out, ${name}`,
  question: 'will you go out with me?',
  yes: 'YES, I will!',
  noReplies: [
    'That was a misclick, right? Right??',
    'Really, a no? Are you super sure?',
    "Okay okay... last chance! If it's still a no, I'll assume you just can't find the yes button :(",
  ],
  runTexts: [
    'Still going with NO?',
    "I'm still waiting for your YES!",
    'Come on, just click YES already!!',
    'Seriously, YES feels so good!!',
  ],
  noLabels: [
    'nope', 'still nope', 'absolutely not',
    'definitely no!!', 'no, period!', 'NO WAY!!', 'I said nope', 'hahaha nope!!',
  ],
  noCount: count => `You've tried to press no ${count}x already`,
  accepted: 'YAY, YOU SAID YES!!',
  official: name => `WE'RE OFFICIALLY TOGETHER, ${name.toUpperCase()}!`,
  kiss: 'mwah!',
  dateTitle: 'OUR OFFICIAL DATE!!',
  anniversary: 'Happy anniversary, every single day!',
  wish: 'may we always be this happy',
};

export const LETTER_TEXT = { id, en };
