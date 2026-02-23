import { NextRequest, NextResponse } from 'next/server';
import { createDataProvider } from '@/lib/services/provider-factory';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const provider = createDataProvider();
    const data = await provider.searchFlight(body);
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: 'Failed to search flights' }, { status: 500 });
  }
}
