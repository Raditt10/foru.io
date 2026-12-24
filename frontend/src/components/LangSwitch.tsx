import type { Lang } from '../lang';

const LangSwitch = ({ lang, onChange }: { lang: Lang; onChange: (lang: Lang) => void }) => (
    <div className="switch" role="group" aria-label={lang === 'en' ? 'Language' : 'Bahasa'}>
        <button type="button" aria-label="ID, Bahasa Indonesia" aria-pressed={lang === 'id'} onClick={() => onChange('id')}>ID</button>
        <button type="button" aria-label="EN, English" aria-pressed={lang === 'en'} onClick={() => onChange('en')}>EN</button>
    </div>
);

export default LangSwitch;
