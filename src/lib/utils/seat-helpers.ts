import type { CabinClass, SeatAvailability } from '@/lib/types/seatmap';

export const cabinColors: Record<CabinClass, string> = {
  first: '#fbbf24',
  business: '#a78bfa',
  premium_economy: '#38bdf8',
  economy: '#4ade80',
};

export const cabinLabels: Record<CabinClass, string> = {
  first: 'First Class',
  business: 'Business',
  premium_economy: 'Premium Economy',
  economy: 'Economy',
};

export const availabilityColors: Record<SeatAvailability, string> = {
  available: '', // uses cabin color
  occupied: '#4b5563',
  blocked: '#1f2937',
};

export function getSeatColor(
  cabinClass: CabinClass,
  availability: SeatAvailability
): string {
  if (availability !== 'available') {
    return availabilityColors[availability];
  }
  return cabinColors[cabinClass];
}

export function parseSeatLayout(layout: string): number[] {
  return layout.split('-').map(Number);
}

export function getSeatLayoutWidth(layout: string): number {
  const sections = parseSeatLayout(layout);
  return sections.reduce((sum, n) => sum + n, 0) + (sections.length - 1); // seats + aisles
}
