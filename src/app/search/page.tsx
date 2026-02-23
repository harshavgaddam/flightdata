'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import type { FlightSearchResult } from '@/lib/types/seatmap';
import { fadeInUp, staggerContainer } from '@/lib/utils/animation-variants';

export default function SearchPage() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<FlightSearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const search = useCallback(async (q: string) => {
    if (!q.trim()) {
      // Load all flights on empty query
      setLoading(true);
      try {
        const res = await fetch('/api/search-flight', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ airline: '', flightNumber: '' }),
        });
        const data = await res.json();
        setResults(data);
      } finally {
        setLoading(false);
        setHasSearched(true);
      }
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/search-flight', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ airline: q, flightNumber: q }),
      });
      const data = await res.json();
      setResults(data);
    } finally {
      setLoading(false);
      setHasSearched(true);
    }
  }, []);

  // Load all flights on mount
  useEffect(() => {
    search('');
  }, [search]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => search(query), 300);
    return () => clearTimeout(timer);
  }, [query, search]);

  return (
    <div className="min-h-screen stars-bg pt-24 pb-12">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-white mb-2">Search Flights</h1>
          <p className="text-gray-400">Find a flight to explore its seat map</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-6 mb-8"
        >
          <input
            type="text"
            placeholder="Search by airline or flight number (e.g. UA, United, BA178)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cabin-premium/50 focus:ring-1 focus:ring-cabin-premium/30 transition-all"
            autoFocus
          />
        </motion.div>

        {loading && !hasSearched && (
          <div className="text-center py-12">
            <div className="w-10 h-10 border-4 border-cabin-premium/30 border-t-cabin-premium rounded-full animate-spin mx-auto" />
          </div>
        )}

        <AnimatePresence>
          {hasSearched && (
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="space-y-4"
            >
              {results.length === 0 ? (
                <motion.p variants={fadeInUp} className="text-center text-gray-500 py-12">
                  No flights found. Try a different search.
                </motion.p>
              ) : (
                results.map((flight) => (
                  <motion.div
                    key={flight.flightId}
                    variants={fadeInUp}
                    whileHover={{ scale: 1.01 }}
                    onClick={() => router.push(`/flight/${flight.flightId}`)}
                    className="glass glass-hover rounded-xl p-5 cursor-pointer"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <span className="text-lg font-bold text-white">
                            {flight.flightNumber}
                          </span>
                          <span className="text-sm text-gray-400">
                            {flight.airlineName}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-white font-medium">{flight.departure.code}</span>
                          <span className="text-gray-500">{flight.departure.time}</span>
                          <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                          <span className="text-white font-medium">{flight.arrival.code}</span>
                          <span className="text-gray-500">{flight.arrival.time}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-500">{flight.aircraft}</p>
                        <p className="text-sm">
                          <span className="text-cabin-economy font-medium">
                            {flight.seatsAvailable}
                          </span>
                          <span className="text-gray-500"> / {flight.totalSeats} seats</span>
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
