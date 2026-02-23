import type {
  SeatMapResponse,
  Cabin,
  Row,
  Seat,
  SeatCharacteristic,
  SeatAvailability,
  CabinClass,
  RowTag,
  SeatDetailResponse,
  BestSeatsResponse,
  SeatPreferences,
  RankedSeat,
} from '@/lib/types/seatmap';
import { mockFlights } from './mock-flights';

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function generateSeats(
  rowNum: number,
  columns: string[],
  layout: string,
  cabinClass: CabinClass,
  wingRange: { firstRow: number; lastRow: number } | undefined,
  exitRows: number[],
  bulkheadRows: number[],
  rand: () => number
): Seat[] {
  const layoutSections = layout.split('-').map(Number);
  const isWindow = (colIdx: number): boolean => {
    return colIdx === 0 || colIdx === columns.length - 1;
  };
  const isAisle = (colIdx: number): boolean => {
    let pos = 0;
    for (let i = 0; i < layoutSections.length - 1; i++) {
      pos += layoutSections[i];
      if (colIdx === pos - 1 || colIdx === pos) return true;
    }
    return false;
  };

  return columns.map((col, colIdx) => {
    const characteristics: SeatCharacteristic[] = [];

    if (isWindow(colIdx)) characteristics.push('window');
    else if (isAisle(colIdx)) characteristics.push('aisle');
    else characteristics.push('middle');

    const inWing = wingRange && rowNum >= wingRange.firstRow && rowNum <= wingRange.lastRow;
    if (inWing) characteristics.push('wing');

    if (exitRows.includes(rowNum)) {
      characteristics.push('exit_row', 'extra_legroom');
    }
    if (bulkheadRows.includes(rowNum)) {
      characteristics.push('bulkhead', 'limited_recline');
    }

    if (cabinClass === 'first' || cabinClass === 'business') {
      characteristics.push('power_outlet');
    }

    let availability: SeatAvailability = 'available';
    const r = rand();
    if (cabinClass === 'economy') {
      if (r < 0.15) availability = 'occupied';
      else if (r < 0.20) availability = 'blocked';
    } else if (cabinClass === 'premium_economy') {
      if (r < 0.10) availability = 'occupied';
      else if (r < 0.13) availability = 'blocked';
    } else {
      if (r < 0.08) availability = 'occupied';
    }

    return {
      designator: `${rowNum}${col}`,
      column: col,
      availability,
      characteristics,
      cabinClass,
      price: cabinClass === 'economy' && exitRows.includes(rowNum)
        ? { amount: 45, currency: 'USD' }
        : cabinClass === 'economy'
        ? { amount: 0, currency: 'USD' }
        : null,
    };
  });
}

function generateCabin(
  cabinClass: CabinClass,
  layout: string,
  columns: string[],
  startRow: number,
  endRow: number,
  wingRange: { firstRow: number; lastRow: number } | undefined,
  exitRows: number[],
  bulkheadRows: number[],
  seed: number
): Cabin {
  const rand = seededRandom(seed);
  const rows: Row[] = [];

  for (let r = startRow; r <= endRow; r++) {
    const tags: RowTag[] = [];
    if (exitRows.includes(r)) tags.push('exit_row');
    if (wingRange && r >= wingRange.firstRow && r <= wingRange.lastRow) tags.push('wing_row');
    if (bulkheadRows.includes(r)) tags.push('bulkhead_row');

    rows.push({
      number: r,
      seats: generateSeats(r, columns, layout, cabinClass, wingRange, exitRows, bulkheadRows, rand),
      tags: tags.length > 0 ? tags : undefined,
    });
  }

  return {
    class: cabinClass,
    seatLayout: layout,
    rows,
    wingRange,
  };
}

export function getMockSeatMap(flightId: string): SeatMapResponse {
  const flight = mockFlights.find((f) => f.flightId === flightId) || mockFlights[0];

  const wingRange = { firstRow: 35, lastRow: 45 };

  const firstClass = generateCabin('first', '1-1', ['A', 'K'], 1, 4, undefined, [], [1], 1001);
  const business = generateCabin('business', '1-2-1', ['A', 'D', 'G', 'K'], 5, 15, undefined, [], [5], 2001);
  const premiumEconomy = generateCabin('premium_economy', '2-4-2', ['A', 'B', 'D', 'E', 'F', 'G', 'H', 'K'], 20, 25, undefined, [], [20], 3001);
  const economy = generateCabin('economy', '3-3-3', ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'K'], 30, 60, wingRange, [40, 41], [30], 4001);

  const totalSeats = [firstClass, business, premiumEconomy, economy]
    .reduce((sum, cabin) => sum + cabin.rows.reduce((s, r) => s + r.seats.length, 0), 0);

  return {
    flight: {
      airline: flight.airline,
      airlineName: flight.airlineName,
      flightNumber: flight.flightNumber,
      departure: flight.departure,
      arrival: flight.arrival,
      date: flight.date,
    },
    aircraft: {
      type: flight.aircraft,
      code: '77W',
      totalSeats,
    },
    seatMap: {
      cabins: [firstClass, business, premiumEconomy, economy],
    },
  };
}

export function getMockSeatInfo(flightId: string, designator: string): SeatDetailResponse {
  const seatMap = getMockSeatMap(flightId);
  const rowNum = parseInt(designator.replace(/\D/g, ''));
  const col = designator.replace(/\d/g, '');

  for (const cabin of seatMap.seatMap.cabins) {
    for (const row of cabin.rows) {
      if (row.number === rowNum) {
        const seat = row.seats.find((s) => s.column === col);
        if (seat) {
          const pitchMap: Record<CabinClass, string> = {
            first: '82 inches',
            business: '60 inches',
            premium_economy: '38 inches',
            economy: '32 inches',
          };
          const widthMap: Record<CabinClass, string> = {
            first: '23 inches',
            business: '20 inches',
            premium_economy: '18.5 inches',
            economy: '17.2 inches',
          };
          const reclineMap: Record<CabinClass, string> = {
            first: '180° lie-flat',
            business: '180° lie-flat',
            premium_economy: '8 inches',
            economy: '6 inches',
          };

          return {
            seat: {
              designator: seat.designator,
              row: rowNum,
              column: col,
              cabinClass: seat.cabinClass,
              availability: seat.availability,
              characteristics: seat.characteristics,
              pitch: pitchMap[seat.cabinClass],
              width: widthMap[seat.cabinClass],
              recline: reclineMap[seat.cabinClass],
              price: seat.price,
            },
            neighbors: row.seats
              .filter((s) => s.column !== col)
              .map((s) => ({
                designator: s.designator,
                availability: s.availability,
                characteristics: s.characteristics,
              })),
            rowTags: row.tags || [],
          };
        }
      }
    }
  }

  return {
    seat: {
      designator,
      row: rowNum,
      column: col,
      cabinClass: 'economy',
      availability: 'available',
      characteristics: [],
      pitch: '32 inches',
      width: '17.2 inches',
      recline: '6 inches',
    },
    neighbors: [],
    rowTags: [],
  };
}

export function getMockBestSeats(flightId: string, prefs: SeatPreferences): BestSeatsResponse {
  const seatMap = getMockSeatMap(flightId);
  const allSeats: { seat: typeof seatMap.seatMap.cabins[0]['rows'][0]['seats'][0]; rowNum: number }[] = [];

  for (const cabin of seatMap.seatMap.cabins) {
    if (prefs.cabinClass && cabin.class !== prefs.cabinClass) continue;
    for (const row of cabin.rows) {
      for (const seat of row.seats) {
        if (seat.availability === 'available') {
          allSeats.push({ seat, rowNum: row.number });
        }
      }
    }
  }

  const scored: RankedSeat[] = allSeats.map(({ seat, rowNum }) => {
    let score = 50;
    const matched: string[] = [];

    if (prefs.position === 'window' && seat.characteristics.includes('window')) {
      score += 20;
      matched.push('Window seat');
    }
    if (prefs.position === 'aisle' && seat.characteristics.includes('aisle')) {
      score += 20;
      matched.push('Aisle seat');
    }
    if (prefs.extraLegroom && seat.characteristics.includes('extra_legroom')) {
      score += 25;
      matched.push('Extra legroom');
    }
    if (prefs.exitRow && seat.characteristics.includes('exit_row')) {
      score += 15;
      matched.push('Exit row');
    }
    if (prefs.avoidNearLavatory && seat.characteristics.includes('near_lavatory')) {
      score -= 15;
    }
    if (prefs.avoidNearGalley && seat.characteristics.includes('near_galley')) {
      score -= 15;
    }

    const totalRows = 60;
    if (prefs.location === 'front' && rowNum <= totalRows * 0.33) {
      score += 10;
      matched.push('Front of cabin');
    }
    if (prefs.location === 'rear' && rowNum >= totalRows * 0.66) {
      score += 10;
      matched.push('Rear of cabin');
    }

    return {
      designator: seat.designator,
      score: Math.min(100, Math.max(0, score)),
      cabinClass: seat.cabinClass,
      characteristics: seat.characteristics,
      matchedPreferences: matched,
      availability: seat.availability,
      price: seat.price,
    };
  });

  scored.sort((a, b) => b.score - a.score);

  return {
    flight: seatMap.flight,
    preferences: prefs,
    results: scored.slice(0, 10),
  };
}
