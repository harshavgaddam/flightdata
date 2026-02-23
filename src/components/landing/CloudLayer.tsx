'use client';

import { motion } from 'framer-motion';

const clouds = [
  { size: 200, top: '15%', opacity: 0.06, duration: 45 },
  { size: 150, top: '35%', opacity: 0.04, duration: 60 },
  { size: 250, top: '55%', opacity: 0.05, duration: 35 },
  { size: 120, top: '75%', opacity: 0.03, duration: 55 },
];

function CloudShape({ size }: { size: number }) {
  return (
    <svg width={size} height={size * 0.5} viewBox="0 0 200 100" fill="white">
      <ellipse cx="70" cy="65" rx="50" ry="30" />
      <ellipse cx="110" cy="55" rx="40" ry="35" />
      <ellipse cx="140" cy="65" rx="45" ry="25" />
      <ellipse cx="100" cy="50" rx="35" ry="25" />
    </svg>
  );
}

export function CloudLayer() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {clouds.map((cloud, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ top: cloud.top, opacity: cloud.opacity }}
          animate={{ x: ['100vw', '-300px'] }}
          transition={{
            duration: cloud.duration,
            repeat: Infinity,
            ease: 'linear',
            delay: i * 8,
          }}
        >
          <CloudShape size={cloud.size} />
        </motion.div>
      ))}
    </div>
  );
}
