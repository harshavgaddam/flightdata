'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { SeatPreferences, BestSeatsResponse, CabinClass } from '@/lib/types/seatmap';
import { cabinColors, cabinLabels } from '@/lib/utils/seat-helpers';

interface BestSeatFinderProps {
  flightId: string;
}

export function BestSeatFinder({ flightId }: BestSeatFinderProps) {
  const [prefs, setPrefs] = useState<SeatPreferences>({});
  const [results, setResults] = useState<BestSeatsResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const search = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/best-seats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ flightId, preferences: prefs }),
      });
      const data = await res.json();
      setResults(data);
    } finally {
      setLoading(false);
    }
  };

  const toggleButtons = [
    {
      label: 'Seat Position',
      key: 'position' as const,
      options: [
        { value: 'window', label: 'Window' },
        { value: 'aisle', label: 'Aisle' },
        { value: undefined, label: 'Any' },
      ],
    },
    {
      label: 'Cabin Location',
      key: 'location' as const,
      options: [
        { value: 'front', label: 'Front' },
        { value: 'middle', label: 'Middle' },
        { value: 'rear', label: 'Rear' },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      {/* Preferences Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl p-6 space-y-5"
      >
        <h2 className="text-lg font-semibold text-white">Find Your Best Seat</h2>

        {toggleButtons.map((group) => (
          <div key={group.key}>
            <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">
              {group.label}
            </label>
            <div className="flex gap-2">
              {group.options.map((opt) => {
                const isActive = prefs[group.key] === opt.value;
                return (
                  <button
                    key={opt.label}
                    onClick={() => setPrefs({ ...prefs, [group.key]: opt.value })}
                    className={`relative flex-1 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                      isActive ? 'text-white' : 'text-gray-400 hover:text-gray-200'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId={`toggle-${group.key}`}
                        className="absolute inset-0 bg-white/10 rounded-xl border border-white/20"
                        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                      />
                    )}
                    <span className="relative">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {/* Cabin Class */}
        <div>
          <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">
            Cabin Class
          </label>
          <select
            value={prefs.cabinClass || ''}
            onChange={(e) =>
              setPrefs({ ...prefs, cabinClass: (e.target.value || undefined) as CabinClass | undefined })
            }
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cabin-premium/50"
          >
            <option value="">Any</option>
            <option value="first">First Class</option>
            <option value="business">Business</option>
            <option value="premium_economy">Premium Economy</option>
            <option value="economy">Economy</option>
          </select>
        </div>

        {/* Toggles */}
        <div className="flex flex-wrap gap-4">
          {[
            { key: 'extraLegroom', label: 'Extra Legroom' },
            { key: 'exitRow', label: 'Exit Row' },
            { key: 'avoidNearLavatory', label: 'Avoid Lavatory' },
            { key: 'avoidNearGalley', label: 'Avoid Galley' },
          ].map((toggle) => (
            <label key={toggle.key} className="flex items-center gap-2 cursor-pointer">
              <div
                className={`w-10 h-5 rounded-full transition-colors relative ${
                  prefs[toggle.key as keyof SeatPreferences]
                    ? 'bg-cabin-premium'
                    : 'bg-white/10'
                }`}
                onClick={() =>
                  setPrefs({
                    ...prefs,
                    [toggle.key]: !prefs[toggle.key as keyof SeatPreferences],
                  })
                }
              >
                <motion.div
                  className="absolute top-0.5 w-4 h-4 bg-white rounded-full"
                  animate={{ left: prefs[toggle.key as keyof SeatPreferences] ? 22 : 2 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              </div>
              <span className="text-sm text-gray-300">{toggle.label}</span>
            </label>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={search}
          disabled={loading}
          className="w-full py-3 bg-gradient-to-r from-cabin-business to-cabin-premium rounded-xl text-white font-medium hover:shadow-lg hover:shadow-cabin-premium/20 transition-shadow disabled:opacity-50"
        >
          {loading ? 'Searching...' : 'Find Best Seats'}
        </motion.button>
      </motion.div>

      {/* Results */}
      <AnimatePresence>
        {results && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-3"
          >
            <h3 className="text-sm text-gray-400 mb-2">
              Top {results.results.length} seats found
            </h3>
            {results.results.map((seat, i) => (
              <motion.div
                key={seat.designator}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="glass rounded-xl p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span
                      className="text-xl font-bold"
                      style={{ color: cabinColors[seat.cabinClass] }}
                    >
                      {seat.designator}
                    </span>
                    <span
                      className="px-2 py-0.5 rounded text-xs"
                      style={{ background: cabinColors[seat.cabinClass] + '22', color: cabinColors[seat.cabinClass] }}
                    >
                      {cabinLabels[seat.cabinClass]}
                    </span>
                  </div>
                  <span className="text-sm font-bold text-white">{seat.score}/100</span>
                </div>

                {/* Score bar */}
                <div className="h-2 bg-white/5 rounded-full overflow-hidden mb-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${seat.score}%` }}
                    transition={{ delay: i * 0.08 + 0.3, duration: 0.6, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{
                      background: `linear-gradient(90deg, ${
                        seat.score > 70 ? '#4ade80' : seat.score > 40 ? '#fbbf24' : '#ef4444'
                      }, ${
                        seat.score > 70 ? '#22d3ee' : seat.score > 40 ? '#f97316' : '#dc2626'
                      })`,
                    }}
                  />
                </div>

                {/* Matched preferences */}
                {seat.matchedPreferences.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {seat.matchedPreferences.map((p) => (
                      <span
                        key={p}
                        className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-green-500/10 text-green-400"
                      >
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {p}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
