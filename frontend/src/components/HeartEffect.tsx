import React from 'react';
import Heart from './Heart';

// Animasi murni CSS transform supaya jalan di GPU, bukan digambar ulang oleh JavaScript tiap frame
const hearts = Array.from({ length: 7 }, (_, i) => {
    const duration = 20 + (i % 3) * 4;
    return (
        <Heart
            key={i}
            style={{
                left: `${6 + ((i * 37) % 90)}%`,
                width: 10 + (i % 3) * 4,
                opacity: 0.25 + (i % 3) * 0.1,
                animationDuration: `${duration}s`,
                animationDelay: `${-((i * 7.3) % duration)}s`,
            }}
        />
    );
});

const HeartEffect: React.FC = () => <div className="hearts" aria-hidden="true">{hearts}</div>;

export default React.memo(HeartEffect);
