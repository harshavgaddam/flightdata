'use client';

import { motion } from 'framer-motion';

export function AirplaneAnimation() {
  return (
    <motion.div
      className="absolute right-[5%] top-1/2 -translate-y-1/2 opacity-20 pointer-events-none"
      initial={{ x: 300, opacity: 0 }}
      animate={{ x: 0, opacity: 0.15 }}
      transition={{ duration: 2, ease: 'easeOut' }}
    >
      <motion.svg
        width="500"
        height="500"
        viewBox="0 0 512 512"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <g fill="white">
          <path d="M480 256c0-8.8-7.2-16-16-16H340.8l-80-128H224l40 128H140.8l-24-32H96l16 48-16 48h20.8l24-32H264l-40 128h36.8l80-128H464c8.8 0 16-7.2 16-16z" />
        </g>
      </motion.svg>
    </motion.div>
  );
}
