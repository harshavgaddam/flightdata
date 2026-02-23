'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export function FlightSearchBar() {
  const router = useRouter();
  const [flightNumber, setFlightNumber] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = flightNumber.trim().toUpperCase().replace(/\s+/g, '');
    if (cleaned) {
      router.push(`/flight/${cleaned}`);
    }
  };

  const quickFlights = ['UA100', 'BA178', 'EK215', 'SQ308'];

  return (
    <motion.div
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 0.6 }}
      className="glass rounded-2xl p-8"
    >
      <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <label className="block text-xs text-gray-400 mb-2 uppercase tracking-wider">
            Flight Number
          </label>
          <input
            type="text"
            placeholder="e.g. UA100, BA178, EK215"
            value={flightNumber}
            onChange={(e) => setFlightNumber(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cabin-premium/50 focus:ring-1 focus:ring-cabin-premium/30 transition-all"
          />
        </div>
        <div className="flex items-end">
          <motion.button
            type="submit"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-cabin-premium to-cabin-business rounded-xl text-white font-medium hover:shadow-lg hover:shadow-cabin-premium/20 transition-shadow"
          >
            View Seat Map
          </motion.button>
        </div>
      </form>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="text-xs text-gray-500">Try:</span>
        {quickFlights.map((f) => (
          <button
            key={f}
            onClick={() => router.push(`/flight/${f}`)}
            className="text-xs px-3 py-1 rounded-full bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white transition-colors"
          >
            {f}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
