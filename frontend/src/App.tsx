import { lazy, Suspense } from 'react';
import CursorHeart from './components/CursorHeart';

// Dipisah supaya landing page tidak ikut mengunduh GSAP dan confetti milik halaman surat
const Landing = lazy(() => import('./components/Landing'));
const Guide = lazy(() => import('./components/Guide'));
const Letter = lazy(() => import('./components/Letter'));

const params = new URLSearchParams(window.location.search);
const target = params.get('target')?.trim();
const Page = window.location.pathname.replace(/\/$/, '') === '/discord' ? Guide : Landing;

const App = () => (
  <>
    <Suspense fallback={null}>
      {target ? (
        <Letter
          targetName={target}
          lang={params.get('lang') === 'en' ? 'en' : 'id'}
          message={params.get('msg')?.trim()}
          question={params.get('ask')?.trim()}
        />
      ) : <Page />}
    </Suspense>
    <CursorHeart />
  </>
);

export default App;
