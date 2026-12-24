import { useState } from 'react';
import { usePage } from '../usePage';
import { GUIDE_TEXT } from './Guide.text';
import Heart from './Heart';
import LangSwitch from './LangSwitch';
import './Landing.css';
import './Guide.css';

const TITLES = { id: GUIDE_TEXT.id.title, en: GUIDE_TEXT.en.title };

const rich = (text: string) => text.split('`').map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part));

const Code = ({ code, copy, copied }: { code: string; copy: string; copied: string }) => {
    const [done, setDone] = useState(false);
    const onCopy = async () => {
        try {
            await navigator.clipboard.writeText(code);
            setDone(true);
            setTimeout(() => setDone(false), 1800);
        } catch {
            // Clipboard API hanya ada di HTTPS atau localhost. Kodenya tetap bisa dipilih manual
        }
    };
    return (
        <div className="code">
            <pre tabIndex={0}>{code}</pre>
            <button type="button" onClick={onCopy} aria-live="polite">{done ? copied : copy}</button>
        </div>
    );
};

const Guide = () => {
    const [lang, changeLang] = usePage(TITLES);
    const t = GUIDE_TEXT[lang];

    return (
        <div className="landing guide">
            <header className="nav">
                <a className="brand" href="/">
                    <img src="/logo.svg" alt="" width="38" height="38" />
                    foru.io
                </a>
                <div className="nav-actions">
                    <LangSwitch lang={lang} onChange={changeLang} />
                    <a className="btn btn-ink" href="/">{t.make}</a>
                </div>
            </header>

            <main>
                <div className="guide-head">
                    <div>
                        <h1>{t.heading[0]} <span>{t.heading[1]}</span></h1>
                        <p>{t.lead}</p>
                    </div>
                    <img src="/discord.svg" alt="Discord" width="170" height="170" />
                </div>

                <div className="guide-body">
                    <nav className="toc" aria-label={t.contents}>
                        <b>{t.contents}</b>
                        {t.sections.map(s => <a key={s.id} href={`#${s.id}`}>{s.title}</a>)}
                        <a href="#masalah">{t.troubleTitle}</a>
                    </nav>

                    <div>
                        {t.sections.map(s => (
                            <article key={s.id} id={s.id} className={s.numbered ? 'numbered' : undefined}>
                                <h2>{s.title}</h2>
                                {s.intro && <p>{rich(s.intro)}</p>}
                                <ol>
                                    {s.steps.map(({ text, code, link }) => (
                                        <li key={text}>
                                            {rich(text)}
                                            {link && <> <a href={link} target="_blank" rel="noreferrer">{link.replace('https://', '')}</a></>}
                                            {code && <Code code={code} copy={t.copy} copied={t.copied} />}
                                        </li>
                                    ))}
                                </ol>
                                {s.note && <p className="callout">{rich(s.note)}</p>}
                            </article>
                        ))}
                        <article id="masalah">
                            <h2>{t.troubleTitle}</h2>
                            <dl>
                                {t.troubles.map(([problem, fix]) => (
                                    <div key={problem}>
                                        <dt>{problem}</dt>
                                        <dd>{rich(fix)}</dd>
                                    </div>
                                ))}
                            </dl>
                        </article>
                    </div>
                </div>
            </main>

            <footer className="footer">
                <a href="/">{t.back}</a>
                <p className="copyright">© {new Date().getFullYear()} foru.io <Heart width="13" /> All rights reserved.</p>
            </footer>
        </div>
    );
};

export default Guide;
