import { NextRequest, NextResponse } from 'next/server';
import { createDataProvider } from '@/lib/services/provider-factory';

export async function GET(request: NextRequest) {
  const flightId = request.nextUrl.searchParams.get('flight');
  const seat = request.nextUrl.searchParams.get('seat');
  if (!flightId || !seat) {
    return NextResponse.json({ error: 'flight and seat parameters required' }, { status: 400 });
  }
  try {
    const provider = createDataProvider();
    const data = await provider.getSeatInfo(flightId, seat);
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: 'Failed to fetch seat info' }, { status: 500 });
  }
}
