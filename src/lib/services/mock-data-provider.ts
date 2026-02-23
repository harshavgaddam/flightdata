import type { SeatDataService } from './seat-data-service';
import type {
  SeatMapResponse,
  SeatDetailResponse,
  BestSeatsResponse,
  SeatPreferences,
  FlightSearchRequest,
  FlightSearchResult,
} from '@/lib/types/seatmap';
import { getMockSeatMap, getMockSeatInfo, getMockBestSeats } from '@/lib/data/mock-seatmap';
import { searchFlights } from '@/lib/data/mock-flights';

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export class MockDataProvider implements SeatDataService {
  async getSeatMap(flightId: string): Promise<SeatMapResponse> {
    await delay(300 + Math.random() * 200);
    return getMockSeatMap(flightId);
  }

  async getSeatInfo(flightId: string, designator: string): Promise<SeatDetailResponse> {
    await delay(150 + Math.random() * 100);
    return getMockSeatInfo(flightId, designator);
  }

  async findBestSeats(flightId: string, preferences: SeatPreferences): Promise<BestSeatsResponse> {
    await delay(400 + Math.random() * 200);
    return getMockBestSeats(flightId, preferences);
  }

  async searchFlight(query: FlightSearchRequest): Promise<FlightSearchResult[]> {
    await delay(200 + Math.random() * 150);
    return searchFlights(query.airline, query.flightNumber);
  }
}
