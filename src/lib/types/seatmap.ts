export type CabinClass = 'first' | 'business' | 'premium_economy' | 'economy';
export type SeatAvailability = 'available' | 'occupied' | 'blocked';

export type SeatCharacteristic =
  | 'window'
  | 'aisle'
  | 'middle'
  | 'extra_legroom'
  | 'exit_row'
  | 'bulkhead'
  | 'wing'
  | 'limited_recline'
  | 'no_recline'
  | 'near_lavatory'
  | 'near_galley'
  | 'bassinet'
  | 'power_outlet'
  | 'no_window';

export interface SeatMapResponse {
  flight: FlightInfo;
  aircraft: AircraftInfo;
  seatMap: SeatMap;
}

export interface FlightInfo {
  airline: string;
  airlineName: string;
  flightNumber: string;
  departure: AirportInfo;
  arrival: AirportInfo;
  date: string;
}

export interface AirportInfo {
  code: string;
  name: string;
  time: string;
}

export interface AircraftInfo {
  type: string;
  code: string;
  totalSeats: number;
}

export interface SeatMap {
  cabins: Cabin[];
}

export interface Cabin {
  class: CabinClass;
  seatLayout: string;
  rows: Row[];
  wingRange?: { firstRow: number; lastRow: number };
}

export interface Row {
  number: number;
  seats: Seat[];
  tags?: RowTag[];
}

export type RowTag = 'exit_row' | 'wing_row' | 'bulkhead_row';

export interface Seat {
  designator: string;
  column: string;
  availability: SeatAvailability;
  characteristics: SeatCharacteristic[];
  cabinClass: CabinClass;
  price?: SeatPrice | null;
}

export interface SeatPrice {
  amount: number;
  currency: string;
}

export interface SeatDetailResponse {
  seat: {
    designator: string;
    row: number;
    column: string;
    cabinClass: CabinClass;
    availability: SeatAvailability;
    characteristics: SeatCharacteristic[];
    pitch?: string;
    width?: string;
    recline?: string;
    price?: SeatPrice | null;
  };
  neighbors: NeighborSeat[];
  rowTags: RowTag[];
}

export interface NeighborSeat {
  designator: string;
  availability: SeatAvailability;
  characteristics: SeatCharacteristic[];
}

export interface SeatPreferences {
  position?: 'window' | 'aisle' | 'middle';
  extraLegroom?: boolean;
  exitRow?: boolean;
  location?: 'front' | 'middle' | 'rear';
  cabinClass?: CabinClass;
  avoidNearLavatory?: boolean;
  avoidNearGalley?: boolean;
}

export interface BestSeatsResponse {
  flight: FlightInfo;
  preferences: SeatPreferences;
  results: RankedSeat[];
}

export interface RankedSeat {
  designator: string;
  score: number;
  cabinClass: CabinClass;
  characteristics: SeatCharacteristic[];
  matchedPreferences: string[];
  availability: SeatAvailability;
  price?: SeatPrice | null;
}

export interface FlightSearchRequest {
  airline: string;
  flightNumber: string;
  date?: string;
}

export interface FlightSearchResult {
  flightId: string;
  airline: string;
  airlineName: string;
  flightNumber: string;
  departure: AirportInfo;
  arrival: AirportInfo;
  aircraft: string;
  date: string;
  seatsAvailable: number;
  totalSeats: number;
}
