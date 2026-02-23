'use client';

import { motion } from 'framer-motion';
import type { Cabin } from '@/lib/types/seatmap';
import { SeatCell } from './SeatCell';
import { parseSeatLayout } from '@/lib/utils/seat-helpers';

interface SeatMapViewerProps {
  cabin: Cabin;
  selectedSeat: string | null;
  onSeatClick: (designator: string) => void;
}

export function SeatMapViewer({ cabin, selectedSeat, onSeatClick }: SeatMapViewerProps) {
  const sections = parseSeatLayout(cabin.seatLayout);
  const totalCols = sections.reduce((a, b) => a + b, 0);
  const totalAisles = sections.length - 1;
  const gridWidth = totalCols + totalAisles;

  const seatSize = 36;
  const seatGap = 4;
  const aisleWidth = 24;
  const rowHeight = seatSize + seatGap;
  const labelWidth = 40;
  const padding = 20;

  const svgWidth = labelWidth + padding * 2 + totalCols * (seatSize + seatGap) + totalAisles * aisleWidth;
  const headerHeight = 40;
  const svgHeight = headerHeight + cabin.rows.length * rowHeight + padding * 2;

  // Build column positions
  const colPositions: number[] = [];
  let currentX = labelWidth + padding;
  for (let s = 0; s < sections.length; s++) {
    for (let c = 0; c < sections[s]; c++) {
      colPositions.push(currentX);
      currentX += seatSize + seatGap;
    }
    if (s < sections.length - 1) {
      currentX += aisleWidth;
    }
  }

  // Column letters from first row
  const columns = cabin.rows[0]?.seats.map((s) => s.column) || [];

  return (
    <div className="max-w-7xl mx-auto px-6 pb-6 overflow-x-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="inline-block min-w-fit mx-auto"
      >
        {/* Aircraft fuselage wrapper */}
        <div className="relative">
          {/* Nose */}
          <div className="flex justify-center mb-0">
            <motion.svg
              width={svgWidth}
              height={60}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <path
                d={`M ${svgWidth / 2 - 80} 60 Q ${svgWidth / 2} 0 ${svgWidth / 2 + 80} 60`}
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="2"
              />
              <text
                x={svgWidth / 2}
                y={45}
                textAnchor="middle"
                fill="rgba(255,255,255,0.3)"
                fontSize="11"
              >
                FRONT
              </text>
            </motion.svg>
          </div>

          {/* Seat Grid SVG */}
          <svg width={svgWidth} height={svgHeight} className="block">
            {/* Fuselage outline */}
            <rect
              x={labelWidth + padding - 10}
              y={0}
              width={svgWidth - labelWidth - padding * 2 + 20}
              height={svgHeight}
              rx={16}
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1.5"
            />

            {/* Wing indicators */}
            {cabin.wingRange && (
              <>
                <motion.rect
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.05 }}
                  transition={{ delay: 0.8 }}
                  x={labelWidth + padding - 15}
                  y={headerHeight + (cabin.wingRange.firstRow - cabin.rows[0].number) * rowHeight}
                  width={svgWidth - labelWidth - padding * 2 + 30}
                  height={(cabin.wingRange.lastRow - cabin.wingRange.firstRow + 1) * rowHeight}
                  fill="white"
                  rx={4}
                />
                <text
                  x={labelWidth + padding - 8}
                  y={headerHeight + (cabin.wingRange.firstRow - cabin.rows[0].number + (cabin.wingRange.lastRow - cabin.wingRange.firstRow) / 2) * rowHeight + 4}
                  fill="rgba(255,255,255,0.15)"
                  fontSize="9"
                  transform={`rotate(-90, ${labelWidth + padding - 8}, ${headerHeight + (cabin.wingRange.firstRow - cabin.rows[0].number + (cabin.wingRange.lastRow - cabin.wingRange.firstRow) / 2) * rowHeight + 4})`}
                >
                  WING
                </text>
              </>
            )}

            {/* Column headers */}
            {columns.map((col, i) => (
              <text
                key={col}
                x={colPositions[i] + seatSize / 2}
                y={headerHeight - 10}
                textAnchor="middle"
                fill="rgba(255,255,255,0.3)"
                fontSize="11"
                fontWeight="500"
              >
                {col}
              </text>
            ))}

            {/* Rows */}
            {cabin.rows.map((row, rowIdx) => {
              const y = headerHeight + rowIdx * rowHeight;
              const isExit = row.tags?.includes('exit_row');

              return (
                <g key={row.number}>
                  {/* Row number */}
                  <text
                    x={labelWidth}
                    y={y + seatSize / 2 + 4}
                    textAnchor="end"
                    fill={isExit ? 'rgba(34,211,238,0.6)' : 'rgba(255,255,255,0.2)'}
                    fontSize="10"
                  >
                    {row.number}
                  </text>

                  {/* Exit row indicator */}
                  {isExit && (
                    <line
                      x1={labelWidth + padding - 10}
                      y1={y - 1}
                      x2={svgWidth - padding}
                      y2={y - 1}
                      stroke="rgba(34,211,238,0.15)"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                  )}

                  {/* Seats */}
                  {row.seats.map((seat, seatIdx) => (
                    <SeatCell
                      key={seat.designator}
                      seat={seat}
                      x={colPositions[seatIdx]}
                      y={y}
                      size={seatSize}
                      isSelected={selectedSeat === seat.designator}
                      onClick={() => onSeatClick(seat.designator)}
                      delay={rowIdx * 0.02 + seatIdx * 0.01}
                    />
                  ))}
                </g>
              );
            })}
          </svg>

          {/* Tail */}
          <div className="flex justify-center mt-0">
            <svg width={svgWidth} height={40}>
              <path
                d={`M ${svgWidth / 2 - 60} 0 Q ${svgWidth / 2} 40 ${svgWidth / 2 + 60} 0`}
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="2"
              />
              <text
                x={svgWidth / 2}
                y={28}
                textAnchor="middle"
                fill="rgba(255,255,255,0.3)"
                fontSize="11"
              >
                REAR
              </text>
            </svg>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
