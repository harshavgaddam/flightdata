import { NextRequest, NextResponse } from 'next/server';
import { createDataProvider } from '@/lib/services/provider-factory';

export async function GET(request: NextRequest) {
  const flightId = request.nextUrl.searchParams.get('flight');
  if (!flightId) {
    return NextResponse.json({ error: 'flight parameter required' }, { status: 400 });
  }
  try {
    const provider = createDataProvider();
    const data = await provider.getSeatMap(flightId);
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: 'Failed to fetch seat map' }, { status: 500 });
  }
}
