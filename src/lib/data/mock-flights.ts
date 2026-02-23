import type { FlightSearchResult } from '@/lib/types/seatmap';

export const mockFlights: FlightSearchResult[] = [
  {
    flightId: 'UA100',
    airline: 'UA',
    airlineName: 'United Airlines',
    flightNumber: 'UA100',
    departure: { code: 'SFO', name: 'San Francisco Intl', time: '08:30' },
    arrival: { code: 'JFK', name: 'John F Kennedy Intl', time: '17:15' },
    aircraft: 'Boeing 777-300ER',
    date: '2026-03-15',
    seatsAvailable: 245,
    totalSeats: 338,
  },
  {
    flightId: 'BA178',
    airline: 'BA',
    airlineName: 'British Airways',
    flightNumber: 'BA178',
    departure: { code: 'LHR', name: 'London Heathrow', time: '10:00' },
    arrival: { code: 'JFK', name: 'John F Kennedy Intl', time: '13:05' },
    aircraft: 'Boeing 777-300ER',
    date: '2026-03-15',
    seatsAvailable: 198,
    totalSeats: 299,
  },
  {
    flightId: 'EK215',
    airline: 'EK',
    airlineName: 'Emirates',
    flightNumber: 'EK215',
    departure: { code: 'DXB', name: 'Dubai Intl', time: '02:45' },
    arrival: { code: 'LAX', name: 'Los Angeles Intl', time: '08:30' },
    aircraft: 'Airbus A380-800',
    date: '2026-03-15',
    seatsAvailable: 389,
    totalSeats: 489,
  },
  {
    flightId: 'SQ308',
    airline: 'SQ',
    airlineName: 'Singapore Airlines',
    flightNumber: 'SQ308',
    departure: { code: 'SIN', name: 'Singapore Changi', time: '23:55' },
    arrival: { code: 'LHR', name: 'London Heathrow', time: '06:05' },
    aircraft: 'Airbus A350-900',
    date: '2026-03-15',
    seatsAvailable: 210,
    totalSeats: 303,
  },
  {
    flightId: 'DL401',
    airline: 'DL',
    airlineName: 'Delta Air Lines',
    flightNumber: 'DL401',
    departure: { code: 'ATL', name: 'Hartsfield-Jackson', time: '07:00' },
    arrival: { code: 'CDG', name: 'Charles de Gaulle', time: '21:30' },
    aircraft: 'Airbus A330-900',
    date: '2026-03-15',
    seatsAvailable: 175,
    totalSeats: 281,
  },
  {
    flightId: 'LH400',
    airline: 'LH',
    airlineName: 'Lufthansa',
    flightNumber: 'LH400',
    departure: { code: 'FRA', name: 'Frankfurt', time: '10:35' },
    arrival: { code: 'JFK', name: 'John F Kennedy Intl', time: '13:20' },
    aircraft: 'Boeing 747-8',
    date: '2026-03-15',
    seatsAvailable: 302,
    totalSeats: 364,
  },
  {
    flightId: 'QR777',
    airline: 'QR',
    airlineName: 'Qatar Airways',
    flightNumber: 'QR777',
    departure: { code: 'DOH', name: 'Hamad Intl', time: '01:15' },
    arrival: { code: 'SFO', name: 'San Francisco Intl', time: '07:35' },
    aircraft: 'Boeing 777-300ER',
    date: '2026-03-15',
    seatsAvailable: 256,
    totalSeats: 358,
  },
  {
    flightId: 'AA101',
    airline: 'AA',
    airlineName: 'American Airlines',
    flightNumber: 'AA101',
    departure: { code: 'DFW', name: 'Dallas Fort Worth', time: '09:15' },
    arrival: { code: 'NRT', name: 'Narita Intl', time: '13:40' },
    aircraft: 'Boeing 787-9',
    date: '2026-03-15',
    seatsAvailable: 190,
    totalSeats: 285,
  },
];

export function searchFlights(airline?: string, flightNumber?: string): FlightSearchResult[] {
  return mockFlights.filter((f) => {
    if (airline && !f.airline.toLowerCase().includes(airline.toLowerCase()) &&
        !f.airlineName.toLowerCase().includes(airline.toLowerCase())) return false;
    if (flightNumber && !f.flightNumber.toLowerCase().includes(flightNumber.toLowerCase())) return false;
    return true;
  });
}
