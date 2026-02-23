'use client';

import { motion } from 'framer-motion';
import type { Seat } from '@/lib/types/seatmap';
import { getSeatColor } from '@/lib/utils/seat-helpers';
import { useState } from 'react';

interface SeatCellProps {
  seat: Seat;
  x: number;
  y: number;
  size: number;
  isSelected: boolean;
  onClick: () => void;
  delay: number;
}

export function SeatCell({ seat, x, y, size, isSelected, onClick, delay }: SeatCellProps) {
  const [hovered, setHovered] = useState(false);
  const color = getSeatColor(seat.cabinClass, seat.availability);
  const isAvailable = seat.availability === 'available';
  const isExit = seat.characteristics.includes('exit_row');
  const r = 5;

  return (
    <motion.g
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.3, ease: 'easeOut' }}
      style={{ cursor: isAvailable ? 'pointer' : 'default' }}
      onClick={isAvailable ? onClick : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Seat background */}
      <motion.rect
        x={x}
        y={y}
        width={size}
        height={size}
        rx={r}
        fill={color}
        opacity={seat.availability === 'blocked' ? 0.3 : seat.availability === 'occupied' ? 0.5 : 0.85}
        animate={
          isSelected
            ? { scale: [1, 1.1, 1], opacity: [0.85, 1, 0.85] }
            : hovered && isAvailable
            ? { scale: 1.1 }
            : { scale: 1 }
        }
        transition={
          isSelected
            ? { duration: 1.5, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0.15 }
        }
        style={{ transformOrigin: `${x + size / 2}px ${y + size / 2}px` }}
      />

      {/* Exit row border */}
      {isExit && isAvailable && (
        <rect
          x={x + 1}
          y={y + 1}
          width={size - 2}
          height={size - 2}
          rx={r - 1}
          fill="none"
          stroke="#22d3ee"
          strokeWidth="1.5"
          opacity="0.6"
        />
      )}

      {/* Selected ring */}
      {isSelected && (
        <motion.rect
          x={x - 3}
          y={y - 3}
          width={size + 6}
          height={size + 6}
          rx={r + 2}
          fill="none"
          stroke="#f472b6"
          strokeWidth="2"
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      )}

      {/* Occupied X pattern */}
      {seat.availability === 'occupied' && (
        <>
          <line x1={x + 8} y1={y + 8} x2={x + size - 8} y2={y + size - 8} stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
          <line x1={x + size - 8} y1={y + 8} x2={x + 8} y2={y + size - 8} stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
        </>
      )}

      {/* Seat label */}
      {isAvailable && (
        <text
          x={x + size / 2}
          y={y + size / 2 + 4}
          textAnchor="middle"
          fill="white"
          fontSize="9"
          fontWeight="600"
          pointerEvents="none"
        >
          {seat.column}
        </text>
      )}

      {/* Tooltip on hover */}
      {hovered && isAvailable && (
        <g>
          <rect
            x={x - 20}
            y={y - 32}
            width={size + 40}
            height={24}
            rx={6}
            fill="rgba(0,0,0,0.9)"
          />
          <text
            x={x + size / 2}
            y={y - 16}
            textAnchor="middle"
            fill="white"
            fontSize="10"
            fontWeight="500"
          >
            {seat.designator}
          </text>
        </g>
      )}
    </motion.g>
  );
}
