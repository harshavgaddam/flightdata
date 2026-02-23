export interface AirlineInfo {
  code: string;
  name: string;
}

export const airlines: AirlineInfo[] = [
  { code: 'UA', name: 'United Airlines' },
  { code: 'AA', name: 'American Airlines' },
  { code: 'DL', name: 'Delta Air Lines' },
  { code: 'BA', name: 'British Airways' },
  { code: 'LH', name: 'Lufthansa' },
  { code: 'AF', name: 'Air France' },
  { code: 'EK', name: 'Emirates' },
  { code: 'SQ', name: 'Singapore Airlines' },
  { code: 'QF', name: 'Qantas' },
  { code: 'JL', name: 'Japan Airlines' },
  { code: 'NH', name: 'ANA' },
  { code: 'CX', name: 'Cathay Pacific' },
  { code: 'TK', name: 'Turkish Airlines' },
  { code: 'KL', name: 'KLM' },
  { code: 'LX', name: 'Swiss' },
  { code: 'QR', name: 'Qatar Airways' },
  { code: 'AI', name: 'Air India' },
  { code: 'VS', name: 'Virgin Atlantic' },
  { code: 'IB', name: 'Iberia' },
  { code: 'SK', name: 'SAS' },
];

export function findAirline(code: string): AirlineInfo | undefined {
  return airlines.find((a) => a.code === code.toUpperCase());
}
