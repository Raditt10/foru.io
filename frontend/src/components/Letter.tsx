import { useState, useEffect, useLayoutEffect, useRef, type CSSProperties } from 'react';
import Gombalan from './Gombalan';
import HeartEffect from './HeartEffect';
import { Bouquet, Garden } from './Flowers';
import gsap from 'gsap';
import { saveLang, type Lang } from '../lang';
import { useSpin } from '../useSpin';
import { LETTER_TEXT, MAX_MESSAGE, MAX_QUESTION } from './Letter.text';
import './Letter.css';

interface LetterProps {
  targetName: string;
  lang: Lang;
  message?: string;
  question?: string;
}

function Letter({ targetName, lang, message, question }: LetterProps) {
  const t = LETTER_TEXT[lang];
  const [isPromising, setIsPromising] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isEnvelopeOpened, setIsEnvelopeOpened] = useState(false);

  const flapRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLButtonElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const letterRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const textHintRef = useRef<HTMLDivElement>(null);
  const envelopeFrontRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const bouquetRef = useRef<HTMLDivElement>(null);
  const spin = useSpin(tiltRef);

  useEffect(() => {
    document.title = LETTER_TEXT[lang].title(targetName);
    document.documentElement.lang = lang;
  }, [targetName, lang]);

  // Surat yang panjang dikecilkan supaya tetap tersembunyi di dalam amplop
  useLayoutEffect(() => {
    const paper = letterRef.current!;
    const scale = Math.min(0.5, (wrapperRef.current!.offsetHeight * 0.85) / paper.offsetHeight);
    paper.style.transform = `translate(-50%, -50%) scale(${scale})`;
  }, []);

  const handleStart = () => {
    // Play music now that user has interacted
    const audio = document.getElementById('bgMusic') as HTMLAudioElement;
    if (audio) {
      audio.volume = 0.3;
      audio.play().catch(e => console.log('Audio autoplay prevented:', e));
    }

    setIsPromising(true);
    setTimeout(() => setHasStarted(true), 2600); // sama dengan durasi animasi .promise
  };

  const handleSuccess = async (noCount: number) => {
    try {
      await fetch('/api/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetName,
          noClicks: noCount,
          success: true
        })
      });
      console.log('Successfully tracked interaction!');
    } catch (err) {
      console.error('Failed to notify backend:', err);
    }
  };

  const handleOpenEnvelope = () => {
    if (!flapRef.current || !wrapperRef.current || !letterRef.current || !sealRef.current || !tiltRef.current) return;
    if (spin.wasDragged()) return;

    wrapperRef.current.style.pointerEvents = 'none';
    sealRef.current.disabled = true;

    // Di bawah amplop ada tulisan petunjuk, jadi titik tengah layar sedikit lebih rendah dari amplop
    const scene = wrapperRef.current.parentElement!.getBoundingClientRect();
    const envelope = wrapperRef.current.getBoundingClientRect();
    const toCenter = (scene.top + scene.bottom - envelope.top - envelope.bottom) / 2;

    const tl = gsap.timeline({
      defaults: { ease: "power3.inOut" },
      onComplete: () => {
        setIsEnvelopeOpened(true);
        if (wrapperRef.current) wrapperRef.current.style.pointerEvents = 'auto';
      }
    });

    const layers = tiltRef.current.querySelectorAll('.envelope-back');

    // 1. Amplop kembali menghadap depan, petunjuk memudar
    tl.add(spin.flatten())
    .set(tiltRef.current, { attr: { 'data-flat': '' } })
    .to(textHintRef.current, {
      opacity: 0,
      y: 12,
      duration: 0.25,
      ease: "power2.in"
    }, 0)

    // 2. Pin lepas, lalu flap terbuka (3D flip)
    .to(sealRef.current, {
      scale: 1.5,
      opacity: 0,
      duration: 0.3,
      ease: "power2.out"
    })
    .to(flapRef.current, {
      rotateX: 90,
      duration: 0.3,
      ease: "power2.in"
    }, "-=0.1")
    // Tepat saat tegak lurus, ganti ke sisi dalam yang berlapis motif
    .set(flapRef.current, { attr: { 'data-open': '' } })
    .to(flapRef.current, {
      rotateX: 180,
      duration: 0.3,
      ease: "power2.out"
    })
    // Setelah terbuka, flap harus berada di belakang kertas
    .set(flapRef.current, { zIndex: 1 })

    // 3. Kertas naik keluar dari amplop
    .to(letterRef.current, {
      y: "-=110",
      duration: 0.6,
      ease: "power3.out"
    })

    // 4. Amplop dan buketnya jatuh & menghilang
    .to([bouquetRef.current, envelopeFrontRef.current, ...layers, flapRef.current], {
      y: 90,
      autoAlpha: 0,
      duration: 0.45,
      ease: "power3.in"
    }, "-=0.2")

    // 5. Kertas membesar jadi kartu (hanya transform, tanpa layout ulang)
    .to(letterRef.current, {
      y: `+=${110 + toCenter}`,
      scale: 1,
      duration: 0.65,
      ease: "back.out(1.3)"
    }, "-=0.1")

    // 6. Tampilkan tombol dengan animasi pop
    .fromTo(contentRef.current?.querySelector('.start-btn') as HTMLElement, {
      visibility: "visible",
      scale: 0.6,
      opacity: 0,
    }, {
      scale: 1,
      opacity: 1,
      visibility: "visible",
      duration: 0.4,
      ease: "back.out(2)",
      clearProps: "scale"
    }, "-=0.2");
  };

  return (
    <div className="letter">
      <Garden />
      {isEnvelopeOpened && <HeartEffect />}

      <audio id="bgMusic" loop preload="metadata">
        <source src="https://media-hosting.imagekit.io//57d9b82542f24b31/wannabeyours.mp4?Expires=1834834240&Key-Pair-Id=K2ZIVPTIP2VGHC&Signature=fLWj0s-DFN0BYhACzcL2Vt6ns3P8OmnzOirGVSK1ntGY0QYL0c7qPjnfzsffd9Fz9SIj71ykx1RLCoDfTwvwTMBGnRQmkpfuTMp5ooR3SNK3Ql-9KF254A2SyHAzKUGdd~v7NsMUpUILrykwbM-B-hU0C31HZrhgvLd4-4~wk7xdS-TZ~pgfHGWuwqZR3-ya1adDQQ6hLAcAiRPQsy2H~4b4lbhdbXSnCdWjCuxb7zMHdIwEqJk3vwvyqHhoY4-HNtlTJXoCj54FPpqSaLBrcCkNsz-d3oUxUztdeYggJVROeUvEiaf1nZ5IlQdm0vrJzbtE93zAZnXHfEE26VZlzg__" type="video/mp4" />
      </audio>

      <a className="brand letter-brand" href="/" onClick={() => saveLang(lang)}>
        <img src="/logo.svg" alt="" width="32" height="32" />
        foru.io
      </a>

      {!hasStarted ? (
        <div className="start-screen">
          {isPromising ? (
            <p className="promise" role="status">{t.promise(targetName)}</p>
          ) : (
          <div className="envelope-scene">
            <div 
              className="envelope-container" 
              ref={wrapperRef} 
              onClick={!isEnvelopeOpened ? handleOpenEnvelope : undefined}
              {...(!isEnvelopeOpened && spin.handlers)}
            >
              <Bouquet ref={bouquetRef} />
              <div className="envelope-tilt" ref={tiltRef}>
              {/* Tumpukan lapisan tipis ini yang membentuk ketebalan amplop. Tiap lapisan 3D mahal digambar,
                  jadi hanya tepi luar dan pengapit lapisan emas (z 0) yang dipasang */}
              {[-4, -1, 0, 1, 4].map(z => (
                <div key={z} className="envelope-back" style={{ '--z': z } as CSSProperties} />
              ))}

              <div className="envelope-address" aria-hidden="true">
                <span className="stamp"><img src="/logo.svg" alt="" draggable={false} /></span>
                <small>{t.to}</small>
                <b>{targetName}</b>
              </div>

              <div className="envelope-paper" ref={letterRef}>
                <div className="paper-content" ref={contentRef} style={{ userSelect: 'none' }}>
                  <h2>{t.greeting(targetName)}</h2>
                  <p className="modal-desc">{message?.slice(0, MAX_MESSAGE) || t.intro}</p>
                  <button className="btn btn-pink start-btn" onClick={handleStart} style={{ visibility: isEnvelopeOpened ? 'visible' : 'hidden', opacity: isEnvelopeOpened ? 1 : 0 }}>
                    {t.read}
                  </button>
                </div>
              </div>

              <div className="envelope-front" ref={envelopeFrontRef}>
                <svg viewBox="0 0 100 80" width="100%" height="100%" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="envSide" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#7a1238" />
                      <stop offset="1" stopColor="#5d0b29" />
                    </linearGradient>
                    <linearGradient id="envBottom" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#8a1742" />
                      <stop offset="1" stopColor="#6a0e30" />
                    </linearGradient>
                  </defs>
                  <path d="M0,0 L52,42 L0,80 Z" fill="url(#envSide)" />
                  <path d="M100,0 L48,42 L100,80 Z" fill="url(#envSide)" />
                  {/* Bayangan lipatan bawah */}
                  <path d="M0,80 L45,39 Q50,35 55,39 L100,80 Z" fill="#2e0312" opacity="0.3" />
                  <path d="M0,80 L45,41 Q50,37 55,41 L100,80 Z" fill="url(#envBottom)" />
                </svg>
              </div>

              <div className="envelope-flap" ref={flapRef}>
                <svg viewBox="0 0 100 50" width="100%" height="100%" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="envFlap" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#7d133a" />
                      <stop offset="1" stopColor="#9c1f4f" />
                    </linearGradient>
                    <linearGradient id="envGold" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0" stopColor="#f6e0b4" />
                      <stop offset="0.5" stopColor="#d3a25c" />
                      <stop offset="1" stopColor="#f0d29a" />
                    </linearGradient>
                    {/* Hatinya terbalik karena sisi dalam terlihat setelah flap diputar */}
                    <pattern id="envLiner" width="9" height="9" patternUnits="userSpaceOnUse">
                      <path d="M23.6,0c-3.4,0-6.3,2.7-7.6,5.6C14.7,2.7,11.8,0,8.4,0C3.8,0,0,3.8,0,8.4c0,9.4,9.5,11.9,16,21.2c6.1-9.3,16-12.1,16-21.2C32,3.8,28.2,0,23.6,0z" fill="#c98f4a" transform="translate(1 3.5) scale(0.08 -0.08)" />
                      <path d="M23.6,0c-3.4,0-6.3,2.7-7.6,5.6C14.7,2.7,11.8,0,8.4,0C3.8,0,0,3.8,0,8.4c0,9.4,9.5,11.9,16,21.2c6.1-9.3,16-12.1,16-21.2C32,3.8,28.2,0,23.6,0z" fill="#c98f4a" transform="translate(5.5 8) scale(0.08 -0.08)" />
                    </pattern>
                  </defs>
                  <g className="flap-outside">
                    <path d="M0,0 C20,20 38,50 50,50 S80,20 100,0 Z" fill="#2e0312" opacity="0.35" />
                    <path d="M0,0 C20,18 38,47.5 50,47.5 S80,18 100,0 Z" fill="url(#envFlap)" />
                    <path d="M4.5,0 C23,18 40,44.5 50,44.5 S77,18 95.5,0" fill="none" stroke="url(#envGold)" strokeWidth="0.5" />
                  </g>
                  <g className="flap-inside">
                    <path d="M0,0 C20,18 38,47.5 50,47.5 S80,18 100,0 Z" fill="#7d133a" />
                    <path d="M4.5,0 C23,18 40,44.5 50,44.5 S77,18 95.5,0 Z" fill="#fff3ea" />
                    <path d="M4.5,0 C23,18 40,44.5 50,44.5 S77,18 95.5,0 Z" fill="url(#envLiner)" stroke="url(#envGold)" strokeWidth="0.5" />
                  </g>
                </svg>
              </div>

              <div className="envelope-gloss" />

              <button type="button" className="envelope-pin" ref={sealRef} aria-label={t.openEnvelope}>
                {[0, 3, 4, 5].map(z => <i key={z} style={{ '--z': z } as CSSProperties} />)}
              </button>
              </div>
            </div>

            <div className="text-hint" ref={textHintRef}>
              <p>{t.special(targetName)}</p>
              <p className="click-hint">{t.clickHint(targetName)}</p>
            </div>
          </div>
          )}
        </div>
      ) : (
        <Gombalan targetName={targetName} lang={lang} question={question?.slice(0, MAX_QUESTION) || t.question} onSuccess={handleSuccess} />
      )}
    </div>
  );
}

export default Letter;
