import { useEffect, useRef, useState, type FormEvent } from 'react';
import { LOCALE, type Lang } from '../lang';
import { usePage } from '../usePage';
import Heart from './Heart';
import LangSwitch from './LangSwitch';
import { LANDING_TEXT } from './Landing.text';
import { LETTER_TEXT, MAX_MESSAGE, MAX_QUESTION } from './Letter.text';
import './Landing.css';

const REPO = 'https://github.com/Raditt10/foru.io';
const TITLES = { id: LANDING_TEXT.id.title, en: LANDING_TEXT.en.title };

const now = new Date();

// Posisi tombol "gamau" di HP tengah, pindah tiap kali didekati
const DODGES = ['0 0', '46px -64px', '-52px -40px', '40px 14px', '-36px -78px'];

// Digambar di kotak 32 x 30, sama dengan ikon Heart
const HeartFace = ({ fill }: { fill: string }) => (
    <>
        <path fill={fill} d="M23.6,0c-3.4,0-6.3,2.7-7.6,5.6C14.7,2.7,11.8,0,8.4,0C3.8,0,0,3.8,0,8.4c0,9.4,9.5,11.9,16,21.2c6.1-9.3,16-12.1,16-21.2C32,3.8,28.2,0,23.6,0z" />
        <path fill="#fff" opacity=".35" d="M4 8.2C4 5.6 5.8 3.6 8.4 3.4c-2 1-3 2.7-3.1 4.9z" />
        <circle cx="11.5" cy="11" r="1.3" fill="#2a1520" />
        <circle cx="20.5" cy="11" r="1.3" fill="#2a1520" />
        <path d="M13.2 14.2q2.8 2.9 5.6 0" fill="none" stroke="#2a1520" strokeWidth="1" strokeLinecap="round" />
        <circle cx="8.7" cy="14" r="1.7" fill="#ff9fbd" />
        <circle cx="23.3" cy="14" r="1.7" fill="#ff9fbd" />
    </>
);

const Landing = () => {
    const [name, setName] = useState('');
    const [shownName, setShownName] = useState(''); // menyusul setelah berhenti mengetik
    const [isCustom, setIsCustom] = useState(false);
    // null = belum disentuh, jadi tetap mengikuti teks bawaan bahasa yang dipilih
    const [message, setMessage] = useState<string | null>(null);
    const [question, setQuestion] = useState<string | null>(null);
    const [note, setNote] = useState<'ready' | 'copied' | 'failed' | null>(null); // null = link belum dibuat
    const [lang, setLang] = usePage(TITLES);
    const [dodge, setDodge] = useState(0);
    const linkRef = useRef<HTMLInputElement>(null);

    const typedName = name.trim();
    useEffect(() => {
        const timer = setTimeout(() => setShownName(typedName), 700);
        return () => clearTimeout(timer);
    }, [typedName]);

    // Tiap .enter tersembunyi (lihat Landing.css) sampai pertama kali terlihat, lalu animasi masuknya diputar.
    // Yang terlihat bersamaan diberi urutan --i supaya munculnya bergantian, dibatasi agar tidak antre lama
    useEffect(() => {
        const observer = new IntersectionObserver(entries => {
            entries
                .filter(({ isIntersecting, target }) => isIntersecting || target.closest('.hero'))
                .forEach(({ target }, i) => {
                    const el = target as HTMLElement;
                    el.style.setProperty('--i', `${Math.min(i, 5)}`);
                    el.dataset.seen = '';
                    observer.unobserve(el);
                });
        }, { rootMargin: '0px 0px -12%' });
        document.querySelectorAll('.enter').forEach(el => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    const t = LANDING_TEXT[lang];
    const letter = LETTER_TEXT[lang];
    const formatDate = (options: Intl.DateTimeFormatOptions) => now.toLocaleDateString(LOCALE[lang], options);

    const doi = typedName || t.defaultName;
    const ownMessage = isCustom && message?.trim();
    const ownQuestion = isCustom && question?.trim();
    const link = `${window.location.origin}/?target=${encodeURIComponent(doi)}`
        + (lang === 'en' ? '&lang=en' : '')
        + (ownMessage ? `&msg=${encodeURIComponent(ownMessage)}` : '')
        + (ownQuestion ? `&ask=${encodeURIComponent(ownQuestion)}` : '');

    const changeLang = (next: Lang) => {
        setLang(next);
        // Link ikut berganti bahasa, jadi yang sudah disalin tidak berlaku lagi
        if (note) setNote('ready');
    };

    const makeLink = (e: FormEvent) => {
        e.preventDefault();
        setNote('ready');
    };

    const copyLink = async () => {
        linkRef.current?.select();
        try {
            await navigator.clipboard.writeText(link);
            setNote('copied');
        } catch {
            // Clipboard API hanya ada di HTTPS atau localhost
            setNote('failed');
        }
    };

    return (
        <div className="landing">
            <header className="nav">
                <a className="brand" href="/">
                    <img src="/logo.svg" alt="" width="38" height="38" />
                    foru.io
                </a>
                <nav aria-label={t.navMain}>
                    <a href="#cara-pakai">{t.nav.steps}</a>
                    <a href="#isi-surat">{t.nav.letter}</a>
                    <a href="#discord">Discord</a>
                    <a href="#faq">FAQ</a>
                </nav>
                <div className="nav-actions">
                    <LangSwitch lang={lang} onChange={changeLang} />
                    <a className="btn btn-ink" href="#nama">{t.make}</a>
                </div>
            </header>

            <main>
                <section className="hero">
                    <div className="headline enter">
                        <h1>{t.hero[0]} <span>{t.hero[1]}</span></h1>
                        <Heart /><Heart /><Heart /><Heart />
                    </div>
                    <p className="lead enter">{t.lead}</p>

                    <form className="enter" onSubmit={makeLink}>
                        <div className="switch letter-switch" role="group" aria-label={t.letterText}>
                            <button type="button" aria-pressed={!isCustom} onClick={() => { setIsCustom(false); setNote(null); }}>{t.defaultText}</button>
                            <button type="button" aria-pressed={isCustom} onClick={() => { setIsCustom(true); setNote(null); }}>{t.customText}</button>
                        </div>
                        {isCustom && (
                            <div className="editor">
                                <label htmlFor="isi">{t.letterText}</label>
                                <small>{(message ?? letter.intro).length}/{MAX_MESSAGE}</small>
                                <textarea
                                    id="isi"
                                    rows={4}
                                    maxLength={MAX_MESSAGE}
                                    placeholder={letter.intro}
                                    value={message ?? letter.intro}
                                    onChange={e => { setMessage(e.target.value); setNote(null); }}
                                    data-lenis-prevent
                                />
                                <label htmlFor="tanya">{t.question}</label>
                                <small>{(question ?? letter.question).length}/{MAX_QUESTION}</small>
                                <div className="question">
                                    <span>{doi}</span>,
                                    <input
                                        id="tanya"
                                        maxLength={MAX_QUESTION}
                                        placeholder={letter.question}
                                        value={question ?? letter.question}
                                        onChange={e => { setQuestion(e.target.value); setNote(null); }}
                                        autoComplete="off"
                                    />
                                </div>
                            </div>
                        )}
                        <div className="maker">
                            <input
                                id="nama"
                                aria-label={t.name}
                                placeholder={t.name}
                                value={name}
                                onChange={e => { setName(e.target.value); setNote(null); }}
                                maxLength={40}
                                autoComplete="off"
                                pattern=".*\S.*"
                                title={t.nameRequired}
                                required
                            />
                            <button className="btn btn-pink">{t.make}</button>
                        </div>
                    </form>
                    {note && (
                        <div className="maker maker-result">
                            <input ref={linkRef} value={link} aria-label={t.linkLabel} readOnly />
                            <button type="button" className="btn btn-ink" onClick={copyLink}>{t.copy}</button>
                        </div>
                    )}
                    <p className="note enter">
                        <span role="status">{note ? t.notes[note] : t.free}</span>
                        {note && <> <a href={link} target="_blank">{t.preview}</a></>}
                    </p>

                    <div className={`phones enter${typedName && !shownName ? ' loading' : ''}`} role="img" aria-label={t.phones}>
                        <div className="phone phone-side screen-envelope">
                            <img src="/envelope.svg" alt="" width="170" />
                            <p><span className="named">{letter.special(doi)}</span></p>
                            <small><span className="named">{letter.clickHint(doi)}</span></small>
                        </div>

                        <div className="phone">
                            <i className="island" />
                            <p className="ask"><span className="named">{doi}, {ownQuestion || letter.question}</span></p>
                            <svg className="mascot" viewBox="0 0 160 160">
                                <circle cx="80" cy="80" r="80" fill="#ffe3ee" />
                                <g transform="translate(24 30) scale(3.5)">
                                    <HeartFace fill="#f5487f" />
                                </g>
                            </svg>
                            <span className="btn btn-pink">{letter.yes}</span>
                            <span
                                className="btn dodge"
                                style={{ translate: DODGES[dodge % DODGES.length] }}
                                onPointerEnter={() => setDodge(dodge + 1)}
                            >
                                {letter.noLabels[0]}
                            </span>
                        </div>

                        <div className="phone phone-side screen-date">
                            <p>{t.dateTitle}</p>
                            <div className="calendar">
                                <b>{formatDate({ month: 'long' })}</b>
                                <strong>{now.getDate()}</strong>
                                <span>{formatDate({ weekday: 'long' })}, {now.getFullYear()}</span>
                            </div>
                            <p><span className="named">{t.couple(doi)}</span></p>
                            <small>{letter.anniversary}</small>
                        </div>
                    </div>
                    <Heart className="hero-heart" />
                </section>

                <section className="steps" id="cara-pakai">
                    <h2 className="enter">{t.stepsTitle[0]} <span>{t.stepsTitle[1]}</span></h2>
                    <div className="tucked enter"><img src="/envelope.svg" alt="" width="250" /></div>
                    <ol>
                        <li className="enter">
                            <h3>{t.steps[0][0]}</h3>
                            <p>{t.steps[0][1]}</p>
                            <span className="chip chip-input" aria-hidden="true">{doi}</span>
                        </li>
                        <li className="enter">
                            <h3>{t.steps[1][0]}</h3>
                            <p>{t.steps[1][1]}</p>
                            <span className="chip chip-chat" aria-hidden="true">{window.location.host}/?target={doi}</span>
                        </li>
                        <li className="enter">
                            <h3>{t.steps[2][0]}</h3>
                            <p>{t.steps[2][1]}</p>
                            <span className="chip chip-yes" aria-hidden="true">{letter.yes}</span>
                        </li>
                    </ol>
                </section>

                <section className="inside" id="isi-surat">
                    <h2 className="enter">{t.insideTitle[0]} <span>{t.insideTitle[1]}</span></h2>

                    <article className="panel panel-wide">
                        <div className="enter">
                            <h3>{t.runaway[0]} <em>{t.runaway[1]}</em></h3>
                            <p>{t.runawayText}</p>
                            <a className="btn btn-pink" href={link} target="_blank">{t.tryIt}</a>
                        </div>
                        <div className="chase enter" aria-hidden="true">
                            {[0, 1, 2, 5].map(i => <span key={i}>{letter.noLabels[i]}</span>)}
                            <svg viewBox="0 0 24 24" width="34"><path d="M5 2.5v17.2l4.6-4.3 2.9 6.3 3-1.4-2.9-6.2h6.2z" fill="#2a1520" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" /></svg>
                        </div>
                    </article>

                    <article className="panel">
                        <h3 className="enter">{t.sealed[0]} <em>{t.sealed[1]}</em></h3>
                        <p className="enter">{t.sealedText}</p>
                        <svg className="open-envelope enter" viewBox="0 0 320 230" aria-hidden="true">
                            <defs>
                                <linearGradient id="openPocket" x2="0" y2="1"><stop stopColor="#8a1742" /><stop offset="1" stopColor="#6a0e30" /></linearGradient>
                                <pattern id="openLiner" width="22" height="22" patternUnits="userSpaceOnUse">
                                    <path d="M23.6,0c-3.4,0-6.3,2.7-7.6,5.6C14.7,2.7,11.8,0,8.4,0C3.8,0,0,3.8,0,8.4c0,9.4,9.5,11.9,16,21.2c6.1-9.3,16-12.1,16-21.2C32,3.8,28.2,0,23.6,0z" fill="#c98f4a" transform="translate(2 2) scale(0.2)" />
                                    <path d="M23.6,0c-3.4,0-6.3,2.7-7.6,5.6C14.7,2.7,11.8,0,8.4,0C3.8,0,0,3.8,0,8.4c0,9.4,9.5,11.9,16,21.2c6.1-9.3,16-12.1,16-21.2C32,3.8,28.2,0,23.6,0z" fill="#c98f4a" transform="translate(13 13) scale(0.2)" />
                                </pattern>
                            </defs>
                            <g className="back">
                                <path fill="#7d133a" d="M20 122C76 80 128 8 160 8s84 72 140 114z" />
                                <path fill="#fff3ea" d="M33 122C86 80 132 16 160 16s74 64 127 106z" />
                                <path fill="url(#openLiner)" stroke="#d3a25c" strokeWidth="1.5" d="M33 122C86 80 132 16 160 16s74 64 127 106z" />
                                <path fill="#4a0820" d="M20 120h280v110H20z" />
                            </g>
                            <g className="sheet">
                                <rect x="52" y="44" width="216" height="190" rx="14" fill="#fff" />
                                <text x="160" y="86" textAnchor="middle" fontSize="21" fontWeight="700" fill="#b3124a">{letter.greeting(doi.length > 12 ? `${doi.slice(0, 12)}…` : doi)}</text>
                                <path d="M92 108h136M108 124h104" stroke="#ffd9e8" strokeWidth="7" strokeLinecap="round" />
                            </g>
                            <path fill="#2e0312" opacity=".16" d="M20 116 160 214 300 116v114H20z" />
                            <path fill="url(#openPocket)" d="M20 122 160 220 300 122v108H20z" />
                        </svg>
                    </article>

                    <article className="panel">
                        <h3 className="enter">{t.party[0]} <em>{t.party[1]}</em></h3>
                        <p className="enter">{t.partyText}</p>
                        <div className="party enter" aria-hidden="true">
                            {Array.from({ length: 16 }, (_, i) => <i key={i} />)}
                            <div className="calendar">
                                <b>{formatDate({ month: 'long' })}</b>
                                <strong>{now.getDate()}</strong>
                                <span>{formatDate({ weekday: 'long' })}, {now.getFullYear()}</span>
                            </div>
                        </div>
                    </article>
                </section>

                <section className="discord" id="discord">
                    <div className="card-edge"><div className="tucked enter"><img src="/discord.svg" alt="" /></div></div>
                    <div className="discord-card">
                        <div className="enter">
                            <h2>{t.discordTitle[0]} <span>{t.discordTitle[1]}</span></h2>
                            <p>
                                {t.discordText[0]} <code>!tembak</code> {t.discordText[1]} <code>!gombal</code> {t.discordText[2]}
                            </p>
                            <p>{t.webhook}</p>
                            <a className="btn btn-pink" href="/discord">{t.botGuide}</a>
                        </div>
                        {/* Balasan bot memang selalu berbahasa Indonesia, jadi tidak diterjemahkan */}
                        <div className="chat" aria-hidden="true">
                            <div className="message enter">
                                <span className="avatar">{t.you[0].toUpperCase()}</span>
                                <p><b>{t.you}</b>!tembak {doi}</p>
                            </div>
                            <div className="message enter">
                                <img src="/logo.svg" alt="" width="38" height="38" />
                                <p><b>foru.io <small>BOT</small></b>Link gombalan spesial buat <strong>{doi}</strong> udah siap nih!</p>
                            </div>
                            <div className="message enter">
                                <img src="/logo.svg" alt="" width="38" height="38" />
                                <p><b>foru.io <small>BOT</small></b><strong>Misi Berhasil!</strong> Target <strong>{doi}</strong> akhirnya bilang YES setelah <strong>4</strong> kali nolak!</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="faq" id="faq">
                    <Heart className="faq-heart" />
                    <h2 className="enter">{t.faqTitle[0]} <span>{t.faqTitle[1]}</span></h2>
                    {/* Key-nya indeks: kalau pakai teks, ganti bahasa membuat elemen baru yang tidak diamati */}
                    {t.faqs.map(([q, a], i) => (
                        <details className="enter" key={i}>
                            <summary>{q}</summary>
                            <p>{a}</p>
                        </details>
                    ))}
                </section>

                <section className="closing">
                    <h2 className="enter">{t.closing[0]} <span>{t.closing[1]}</span></h2>
                    <a className="btn enter" href="#nama">{t.closingButton}</a>
                    <div className="peek enter" aria-hidden="true">
                        {['#ffc2d9', '#fff', '#ffa9c6'].map(fill => (
                            <svg key={fill} viewBox="0 0 32 30"><HeartFace fill={fill} /></svg>
                        ))}
                    </div>
                </section>
            </main>

            <footer className="footer">
                <div>
                    <a className="brand" href="/">
                        <img src="/logo.svg" alt="" width="38" height="38" />
                        foru.io
                    </a>
                    <p>{t.tagline}</p>
                </div>
                <nav aria-label={t.page}>
                    <b>{t.page}</b>
                    <a href="#cara-pakai">{t.nav.steps}</a>
                    <a href="#isi-surat">{t.nav.letter}</a>
                    <a href="#discord">Discord</a>
                    <a href="#faq">FAQ</a>
                </nav>
                <nav aria-label={t.project}>
                    <b>{t.project}</b>
                    <a href={REPO}>GitHub</a>
                    <a href={`${REPO}/issues`}>{t.issues}</a>
                    <a href={`${REPO}/blob/main/LICENSE`}>{t.license}</a>
                </nav>
                <p className="copyright">© {now.getFullYear()} foru.io <Heart width="13" /> All rights reserved.</p>
            </footer>
        </div>
    );
};

export default Landing;
