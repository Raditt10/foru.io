import type { CSSProperties } from 'react';
import { blush, lily, PETALS, rosy } from './Celebration.images';
import './Celebration.css';

// [bunga, posisi x% dan y% di kartu, arah tumbuh, ukuran], urut dari yang mekar duluan
const BLOOMS: [string, number, number, number, number][] = [
  [rosy, 9, 8, -38, 1.1],
  [rosy, 91, 92, 142, 1.1],
  [lily, 90, 7, 36, 1.08],
  [lily, 10, 93, -144, 1.05],
  [blush, 27, 3, -14, 0.9],
  [blush, 74, 97, 165, 0.9],
  [blush, 98, 25, 72, 0.86],
  [blush, 2, 75, -106, 0.86],
  [lily, 2, 27, -76, 0.84],
  [lily, 98, 73, 104, 0.84],
  [rosy, 70, 2, 12, 0.84],
  [rosy, 29, 98, -166, 0.84],
];

// Rangkaian yang mekar dari balik kartu. Tiap babak bunganya bertambah
export const Blooms = ({ count }: { count: number }) => (
  <div className="blooms" aria-hidden="true">
    {BLOOMS.slice(0, count).map(([src, x, y, angle, size], i) => (
      <i
        key={i}
        style={{
          backgroundImage: `url(${src})`,
          left: `${x}%`,
          top: `${y}%`,
          '--angle': `${angle}deg`,
          '--size': size,
          '--delay': `${0.1 + i * 0.09}s`,
        } as CSSProperties}
      />
    ))}
  </div>
);

export const Petals = () => (
  <div className="petals" aria-hidden="true">
    {Array.from({ length: 18 }, (_, i) => (
      <img
        key={i}
        src={PETALS[i % 3]}
        alt=""
        style={{
          left: `${(i * 37 + 4) % 100}%`,
          width: 20 + (i % 4) * 6,
          '--drift': `${(i % 2 ? 1 : -1) * (30 + (i % 5) * 16)}px`,
          '--turn': `${(i % 2 ? 1 : -1) * (300 + (i % 4) * 90)}deg`,
          animationDuration: `${6 + (i % 5) * 0.8}s`,
          animationDelay: `${(i * 0.37) % 3.4}s`,
        } as CSSProperties}
      />
    ))}
  </div>
);
