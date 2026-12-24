export type Lang = 'id' | 'en';

export const LOCALE = { id: 'id-ID', en: 'en-US' };

// localStorage bisa melempar error kalau penyimpanan situs diblokir browser
export const loadLang = (): Lang => {
  try {
    return localStorage.getItem('lang') === 'en' ? 'en' : 'id';
  } catch {
    return 'id';
  }
};

export const saveLang = (lang: Lang) => {
  try {
    localStorage.setItem('lang', lang);
  } catch {
    // Pilihan tetap berlaku sampai halaman ditutup
  }
};
