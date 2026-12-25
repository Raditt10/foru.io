import { useEffect, useRef, type PointerEvent, type RefObject } from 'react';
import gsap from 'gsap';

const REST = { rx: 10, ry: -20 }; // sedikit miring saat diam, supaya bentuk 3D-nya terlihat
const DRAG_START = 6; // px. Di bawah ini dianggap klik, bukan geser

// Memutar elemen 3D dengan geseran jari atau mouse
export const useSpin = (ref: RefObject<HTMLElement | null>) => {
  const pose = useRef({ ...REST, depth: 1 });
  const drag = useRef({ active: false, moved: false, x: 0, y: 0, speed: 0, time: 0 });

  const render = () => {
    const { rx, ry, depth } = pose.current;
    const style = ref.current?.style;
    if (!style) return;
    style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    style.setProperty('--depth', String(depth));
    style.setProperty('--light', String(Math.sin((ry * Math.PI) / 180) * 60 + rx));
  };

  useEffect(() => {
    const current = pose.current;
    render();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Masuk sambil berputar dari sisi alamat, sekaligus memberi tahu bahwa amplopnya bisa diputar
    const intro = gsap.fromTo(current, { rx: -14, ry: -205 }, { ...REST, duration: 1.8, ease: 'power3.out', onUpdate: render });
    return () => { intro.revert(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    drag.current = { active: true, moved: false, x: e.clientX, y: e.clientY, speed: 0, time: e.timeStamp };
  };

  const onPointerMove = (e: PointerEvent) => {
    const d = drag.current;
    if (!d.active) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.moved) {
      if (Math.hypot(dx, dy) < DRAG_START) return;
      d.moved = true;
      gsap.killTweensOf(pose.current);
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    pose.current.ry += dx * 0.6;
    pose.current.rx = gsap.utils.clamp(-55, 55, pose.current.rx - dy * 0.4);
    d.speed = dx / Math.max(e.timeStamp - d.time, 1);
    d.x = e.clientX;
    d.y = e.clientY;
    d.time = e.timeStamp;
    render();
  };

  const onPointerUp = (e: PointerEvent) => {
    const d = drag.current;
    if (!d.active) return;
    d.active = false;
    if (!d.moved) return;
    // Lemparan meneruskan putaran, lalu berhenti di sisi depan atau belakang yang terdekat
    const throwBy = e.timeStamp - d.time < 80 ? d.speed * 160 : 0;
    const side = Math.round((pose.current.ry + throwBy - REST.ry) / 180) * 180;
    gsap.to(pose.current, { rx: REST.rx, ry: side + REST.ry, duration: 1.2, ease: 'back.out(1.3)', onUpdate: render });
    // Klik yang menyusul setelah geser harus diabaikan, klik berikutnya tidak
    setTimeout(() => { d.moved = false; }, 50);
  };

  return {
    handlers: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp },
    wasDragged: () => drag.current.moved,
    // Putar ke depan dan pipihkan, supaya animasi buka berjalan di bidang datar
    flatten: () => {
      gsap.killTweensOf(pose.current);
      const ry = Math.round(pose.current.ry / 360) * 360;
      return gsap.to(pose.current, { rx: 0, ry, depth: 0, duration: 0.6, ease: 'power3.inOut', onUpdate: render });
    },
  };
};
