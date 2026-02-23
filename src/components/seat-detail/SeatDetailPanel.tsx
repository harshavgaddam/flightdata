'use client';

import { motion } from 'framer-motion';
import type { SeatDetailResponse } from '@/lib/types/seatmap';
import { cabinLabels, cabinColors } from '@/lib/utils/seat-helpers';

interface SeatDetailPanelProps {
  detail: SeatDetailResponse;
  onClose: () => void;
  onSelectNeighbor: (designator: string) => void;
}

const characteristicLabels: Record<string, { label: string; icon: string }> = {
  window: { label: 'Window', icon: '🪟' },
  aisle: { label: 'Aisle', icon: '🚶' },
  middle: { label: 'Middle', icon: '↔' },
  extra_legroom: { label: 'Extra Legroom', icon: '🦵' },
  exit_row: { label: 'Exit Row', icon: '🚪' },
  bulkhead: { label: 'Bulkhead', icon: '🧱' },
  wing: { label: 'Over Wing', icon: '✈' },
  limited_recline: { label: 'Limited Recline', icon: '⚠' },
  no_recline: { label: 'No Recline', icon: '🚫' },
  near_lavatory: { label: 'Near Lavatory', icon: '🚻' },
  near_galley: { label: 'Near Galley', icon: '🍽' },
  power_outlet: { label: 'Power Outlet', icon: '🔌' },
};

export function SeatDetailPanel({ detail, onClose, onSelectNeighbor }: SeatDetailPanelProps) {
  const { seat, neighbors, rowTags } = detail;
  const cabinColor = cabinColors[seat.cabinClass];

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/50 z-40"
      />

      {/* Panel */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="fixed top-0 right-0 h-full w-full max-w-md z-50 bg-sky-deep/95 backdrop-blur-xl border-l border-white/10 overflow-y-auto"
      >
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span
                  className="text-4xl font-bold"
                  style={{ color: cabinColor }}
                >
                  {seat.designator}
                </span>
                <span
                  className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{ background: cabinColor + '22', color: cabinColor, border: `1px solid ${cabinColor}44` }}
                >
                  {cabinLabels[seat.cabinClass]}
                </span>
              </div>
              <span
                className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                  seat.availability === 'available'
                    ? 'bg-green-500/20 text-green-400'
                    : seat.availability === 'occupied'
                    ? 'bg-gray-500/20 text-gray-400'
                    : 'bg-red-500/20 text-red-400'
                }`}
              >
                {seat.availability.charAt(0).toUpperCase() + seat.availability.slice(1)}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors text-gray-400 hover:text-white"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Characteristics */}
          <div className="mb-6">
            <h3 className="text-xs text-gray-500 uppercase tracking-wider mb-3">Characteristics</h3>
            <motion.div
              className="flex flex-wrap gap-2"
              initial="hidden"
              animate="visible"
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.05 } } }}
            >
              {seat.characteristics.map((ch) => {
                const info = characteristicLabels[ch] || { label: ch, icon: '•' };
                return (
                  <motion.span
                    key={ch}
                    variants={{ hidden: { scale: 0.8, opacity: 0 }, visible: { scale: 1, opacity: 1 } }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-300"
                  >
                    <span>{info.icon}</span>
                    {info.label}
                  </motion.span>
                );
              })}
              {rowTags.map((tag) => (
                <motion.span
                  key={tag}
                  variants={{ hidden: { scale: 0.8, opacity: 0 }, visible: { scale: 1, opacity: 1 } }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-xs text-cyan-400"
                >
                  {tag.replace(/_/g, ' ')}
                </motion.span>
              ))}
            </motion.div>
          </div>

          {/* Dimensions */}
          <div className="mb-6">
            <h3 className="text-xs text-gray-500 uppercase tracking-wider mb-3">Seat Dimensions</h3>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'Pitch', value: seat.pitch },
                { label: 'Width', value: seat.width },
                { label: 'Recline', value: seat.recline },
              ].map((dim) => (
                <div key={dim.label} className="glass rounded-xl p-3 text-center">
                  <p className="text-xs text-gray-500 mb-1">{dim.label}</p>
                  <p className="text-sm font-medium text-white">{dim.value || '—'}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Price */}
          {seat.price && seat.price.amount > 0 && (
            <div className="mb-6">
              <h3 className="text-xs text-gray-500 uppercase tracking-wider mb-3">Selection Price</h3>
              <div className="glass rounded-xl p-4">
                <span className="text-2xl font-bold text-white">
                  ${seat.price.amount}
                </span>
                <span className="text-sm text-gray-400 ml-1">{seat.price.currency}</span>
              </div>
            </div>
          )}

          {/* Neighbor Seats */}
          {neighbors.length > 0 && (
            <div>
              <h3 className="text-xs text-gray-500 uppercase tracking-wider mb-3">
                Row {seat.row} — Adjacent Seats
              </h3>
              <div className="flex gap-2">
                {neighbors.map((n) => (
                  <button
                    key={n.designator}
                    onClick={() => n.availability === 'available' && onSelectNeighbor(n.designator)}
                    className={`flex-1 p-3 rounded-xl text-center transition-all ${
                      n.availability === 'available'
                        ? 'glass glass-hover cursor-pointer'
                        : 'bg-white/3 opacity-50 cursor-default'
                    }`}
                  >
                    <p className="text-sm font-medium text-white">{n.designator}</p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {n.availability === 'available' ? 'Available' : n.availability}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </>
  );
}
