'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export function Navbar() {
  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 glass"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cabin-premium to-cabin-business flex items-center justify-center text-white font-bold text-sm">
            SM
          </div>
          <span className="text-lg font-semibold text-white group-hover:text-cabin-premium transition-colors">
            SkyMap
          </span>
        </Link>
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="text-sm text-gray-300 hover:text-white transition-colors"
          >
            Home
          </Link>
          <Link
            href="/search"
            className="text-sm text-gray-300 hover:text-white transition-colors"
          >
            Search Flights
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}
