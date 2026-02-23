'use client';

import { use, useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { SeatMapResponse, SeatDetailResponse, CabinClass } from '@/lib/types/seatmap';
import { SeatMapViewer } from '@/components/seatmap/SeatMapViewer';
import { SeatDetailPanel } from '@/components/seat-detail/SeatDetailPanel';
import { BestSeatFinder } from '@/components/best-seats/BestSeatFinder';
import { cabinLabels, cabinColors } from '@/lib/utils/seat-helpers';

export default function FlightPage({ params }: { params: Promise<{ flightId: string }> }) {
  const { flightId } = use(params);
  const [seatMap, setSeatMap] = useState<SeatMapResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSeat, setSelectedSeat] = useState<string | null>(null);
  const [seatDetail, setSeatDetail] = useState<SeatDetailResponse | null>(null);
  const [selectedCabin, setSelectedCabin] = useState<CabinClass>('economy');
  const [showBestSeats, setShowBestSeats] = useState(false);

  useEffect(() => {
    fetch(`/api/seatmap?flight=${flightId}`)
      .then((r) => r.json())
      .then((data) => {
        setSeatMap(data);
        if (data.seatMap?.cabins?.length) {
          setSelectedCabin(data.seatMap.cabins[0].class);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [flightId]);

  const handleSeatClick = useCallback(
    (designator: string) => {
      setSelectedSeat(designator);
      fetch(`/api/seat-info?flight=${flightId}&seat=${designator}`)
        .then((r) => r.json())
        .then(setSeatDetail);
    },
    [flightId]
  );

  if (loading) {
    return (
      <div className="min-h-screen stars-bg pt-24 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-cabin-premium/30 border-t-cabin-premium rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Loading seat map for {flightId}...</p>
        </div>
      </div>
    );
  }

  if (!seatMap) {
    return (
      <div className="min-h-screen stars-bg pt-24 flex items-center justify-center">
        <p className="text-gray-400">Flight not found</p>
      </div>
    );
  }

  const cabin = seatMap.seatMap.cabins.find((c) => c.class === selectedCabin);
  const totalAvailable = seatMap.seatMap.cabins.reduce(
    (sum, c) => sum + c.rows.reduce((s, r) => s + r.seats.filter((seat) => seat.availability === 'available').length, 0),
    0
  );

  return (
    <div className="min-h-screen stars-bg pt-20">
      {/* Flight Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto px-6 py-6"
      >
        <div className="glass rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <span className="text-2xl font-bold text-white">{seatMap.flight.flightNumber}</span>
              <span className="text-sm text-gray-400">{seatMap.flight.airlineName}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <span className="font-medium">{seatMap.flight.departure.code}</span>
              <span className="text-gray-500">{seatMap.flight.departure.time}</span>
              <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
              <span className="font-medium">{seatMap.flight.arrival.code}</span>
              <span className="text-gray-500">{seatMap.flight.arrival.time}</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {seatMap.aircraft.type} &middot; {totalAvailable} seats available of {seatMap.aircraft.totalSeats}
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowBestSeats(!showBestSeats)}
            className="px-6 py-2.5 bg-gradient-to-r from-cabin-business to-cabin-premium rounded-xl text-white text-sm font-medium hover:shadow-lg hover:shadow-cabin-business/20 transition-shadow"
          >
            {showBestSeats ? 'View Seat Map' : 'Find Best Seats'}
          </motion.button>
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {showBestSeats ? (
          <motion.div
            key="best-seats"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="max-w-4xl mx-auto px-6 pb-12"
          >
            <BestSeatFinder flightId={flightId} />
          </motion.div>
        ) : (
          <motion.div
            key="seatmap"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
          >
            {/* Cabin Tabs */}
            <div className="max-w-7xl mx-auto px-6 mb-4">
              <div className="flex gap-2 overflow-x-auto pb-2">
                {seatMap.seatMap.cabins.map((c) => (
                  <button
                    key={c.class}
                    onClick={() => setSelectedCabin(c.class)}
                    className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                      selectedCabin === c.class
                        ? 'text-white'
                        : 'text-gray-400 hover:text-gray-200'
                    }`}
                  >
                    {selectedCabin === c.class && (
                      <motion.div
                        layoutId="cabin-tab"
                        className="absolute inset-0 rounded-xl"
                        style={{ background: `linear-gradient(135deg, ${cabinColors[c.class]}33, ${cabinColors[c.class]}11)`, border: `1px solid ${cabinColors[c.class]}44` }}
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">
                      {cabinLabels[c.class]}
                      <span className="ml-2 text-xs opacity-60">
                        ({c.rows.reduce((s, r) => s + r.seats.length, 0)})
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Seat Map */}
            {cabin && (
              <SeatMapViewer
                cabin={cabin}
                selectedSeat={selectedSeat}
                onSeatClick={handleSeatClick}
              />
            )}

            {/* Seat Legend */}
            <div className="max-w-7xl mx-auto px-6 py-4">
              <div className="flex flex-wrap gap-4 justify-center text-xs">
                {seatMap.seatMap.cabins.map((c) => (
                  <div key={c.class} className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded" style={{ background: cabinColors[c.class] }} />
                    <span className="text-gray-400">{cabinLabels[c.class]}</span>
                  </div>
                ))}
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded bg-seat-occupied" />
                  <span className="text-gray-400">Occupied</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded bg-seat-blocked" />
                  <span className="text-gray-400">Blocked</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded border-2 border-cyan-400 bg-transparent" />
                  <span className="text-gray-400">Exit Row</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Seat Detail Panel */}
      <AnimatePresence>
        {selectedSeat && seatDetail && (
          <SeatDetailPanel
            detail={seatDetail}
            onClose={() => {
              setSelectedSeat(null);
              setSeatDetail(null);
            }}
            onSelectNeighbor={handleSeatClick}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
