import { NextRequest, NextResponse } from 'next/server';
import { put } from '@vercel/blob';
import { FUNNEL_EVENTS, FUNNEL_MODES, FUNNEL_PHASES } from '@/lib/funnel-events';

export const dynamic = 'force-dynamic';

// Counts one anonymous funnel event as a small blob:
// funnel/<YYYY-MM-DD>/<name>-<timestamp>-<random>.json
// Stores only {name, mode, phase, ts} — no IP, no user agent, no identifiers.
// Always returns 204 so analytics can never break the user flow.
export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { name?: unknown; mode?: unknown; phase?: unknown };
    const name = FUNNEL_EVENTS.find((e) => e === body.name);
    if (!name) return new NextResponse(null, { status: 204 });
    const mode = FUNNEL_MODES.find((m) => m === body.mode) ?? null;
    const phase = FUNNEL_PHASES.find((p) => p === body.phase) ?? null;

    if (!process.env.BLOB_READ_WRITE_TOKEN) {
      console.warn('funnel event dropped: BLOB_READ_WRITE_TOKEN not set', name);
      return new NextResponse(null, { status: 204 });
    }

    const now = new Date();
    const day = now.toISOString().slice(0, 10);
    const random = Math.random().toString(36).slice(2, 10);
    await put(
      `funnel/${day}/${name}-${now.getTime()}-${random}.json`,
      JSON.stringify({ name, mode, phase, ts: now.toISOString() }),
      { access: 'public', contentType: 'application/json', addRandomSuffix: false },
    );
  } catch (err) {
    console.error('funnel event failed', err);
  }
  return new NextResponse(null, { status: 204 });
}
