'use client';

import { motion } from 'framer-motion';
import { CloudLayer } from './CloudLayer';
import { AirplaneAnimation } from './AirplaneAnimation';

const words = ['Explore', 'Every', 'Seat', 'in', 'the', 'Sky'];

export function Hero() {
  return (
    <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
      <CloudLayer />
      <AirplaneAnimation />

      <div className="relative z-10 text-center px-6">
        <motion.h1
          className="text-5xl md:text-7xl font-bold text-white mb-6 flex flex-wrap justify-center gap-x-4"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              variants={{
                hidden: { y: 30, opacity: 0 },
                visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } },
              }}
              className={
                word === 'Seat'
                  ? 'bg-gradient-to-r from-cabin-premium to-cabin-economy bg-clip-text text-transparent'
                  : ''
              }
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto"
        >
          Interactive aircraft seat maps with real-time availability.
          Find your perfect seat on any flight.
        </motion.p>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-sky-deep to-transparent" />
    </section>
  );
}
