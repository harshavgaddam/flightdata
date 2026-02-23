import type {
  SeatMapResponse,
  SeatDetailResponse,
  BestSeatsResponse,
  SeatPreferences,
  FlightSearchRequest,
  FlightSearchResult,
} from '@/lib/types/seatmap';

export interface SeatDataService {
  getSeatMap(flightId: string): Promise<SeatMapResponse>;
  getSeatInfo(flightId: string, designator: string): Promise<SeatDetailResponse>;
  findBestSeats(flightId: string, preferences: SeatPreferences): Promise<BestSeatsResponse>;
  searchFlight(query: FlightSearchRequest): Promise<FlightSearchResult[]>;
}
