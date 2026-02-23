import type { SeatDataService } from './seat-data-service';
import { MockDataProvider } from './mock-data-provider';

export function createDataProvider(): SeatDataService {
  // Switch to MCP provider by setting DATA_SOURCE=mcp in .env.local
  // const dataSource = process.env.DATA_SOURCE || 'mock';
  // if (dataSource === 'mcp') return new MCPDataProvider();
  return new MockDataProvider();
}
