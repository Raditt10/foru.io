import { useEffect, useRef } from 'react';
import Heart from './Heart';
import './CursorHeart.css';

const SIZE = 26;
const GAP = 14; // jarak dari ujung kursor, supaya tidak menutupi yang mau diklik

const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value));

const CursorHeart = () => {
    const bodyRef = useRef<HTMLDivElement>(null);
    const faceRef = useRef<SVGSVGElement>(null);

    useEffect(() => {
        const body = bodyRef.current!;
        const face = faceRef.current!;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        let x = 0, y = 0, targetX = 0, targetY = 0;
        let frame = 0, last = 0;

        const follow = (now: number) => {
            const ease = 1 - Math.exp(-Math.min((now - last) / 1000, 0.05) * 8);
            last = now;
            const dx = targetX - x;
            const dy = targetY - y;
            x += dx * ease;
            y += dy * ease;
            body.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${clamp(dx * 0.08, 12)}deg)`;
            // Wajah bergeser ke arah gerak. Saat diam, melirik ke kursor di kiri atasnya
            face.style.transform = `translate(${clamp(dx * 0.03 - 1, 2)}px, ${clamp(dy * 0.03 - 0.5, 1.5)}px)`;
            // Berhenti begitu sampai, supaya tidak ada kerja saat kursor diam
            frame = Math.abs(dx) + Math.abs(dy) > 0.3 ? requestAnimationFrame(follow) : 0;
        };

        const onMove = (e: PointerEvent) => {
            if (e.pointerType !== 'mouse') return;
            targetX = Math.min(e.clientX + GAP, window.innerWidth - SIZE);
            targetY = Math.min(e.clientY + GAP, window.innerHeight - SIZE);
            if (!body.dataset.mood) {
                x = targetX;
                y = targetY;
            }
            const el = e.target instanceof Element ? e.target : null;
            body.dataset.mood = el?.closest('.no-btn, .dodge') ? 'sad' : 'calm';
            if (!frame) {
                last = performance.now();
                frame = requestAnimationFrame(follow);
            }
        };
        const onLeave = () => { delete body.dataset.mood; };

        const root = document.documentElement;
        window.addEventListener('pointermove', onMove, { passive: true });
        root.addEventListener('pointerleave', onLeave);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('pointermove', onMove);
            root.removeEventListener('pointerleave', onLeave);
        };
    }, []);

    return (
        <div className="cursor-heart" ref={bodyRef} style={{ width: SIZE }} aria-hidden="true">
            <Heart />
            <svg ref={faceRef} viewBox="0 0 32 30" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
                <path d="M11.5 10v1M20.5 10v1" strokeWidth="3" />
                <path className="smile" d="M12.5 16q3.5 3 7 0" />
                <path className="frown" d="M12.5 18q3.5-3 7 0" />
            </svg>
        </div>
    );
};

export default CursorHeart;
