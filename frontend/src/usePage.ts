import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { loadLang, saveLang, type Lang } from './lang';

// Dipakai landing page dan panduan: scroll halus, judul tab, dan pilihan bahasa
export const usePage = (titles: Record<Lang, string>) => {
  const [lang, setLang] = useState(loadLang);
  const title = titles[lang];

  useEffect(() => {
    // Halaman baru dirender setelah dimuat, jadi browser tidak sempat menuju #bagian di alamatnya
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    const lenis = new Lenis({ autoRaf: true, anchors: true });
    return () => lenis.destroy();
  }, []);

  useEffect(() => {
    document.title = title;
    document.documentElement.lang = lang;
  }, [title, lang]);

  const changeLang = (next: Lang) => {
    setLang(next);
    saveLang(next);
  };

  return [lang, changeLang] as const;
};
