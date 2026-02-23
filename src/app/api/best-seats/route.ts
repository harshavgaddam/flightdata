import { NextRequest, NextResponse } from 'next/server';
import { createDataProvider } from '@/lib/services/provider-factory';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { flightId, preferences } = body;
    if (!flightId) {
      return NextResponse.json({ error: 'flightId required' }, { status: 400 });
    }
    const provider = createDataProvider();
    const data = await provider.findBestSeats(flightId, preferences || {});
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: 'Failed to find best seats' }, { status: 500 });
  }
}
