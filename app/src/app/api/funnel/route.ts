import { NextResponse } from 'next/server';
import { list } from '@vercel/blob';
import { FUNNEL_EVENTS, FunnelEventName } from '@/lib/funnel-events';

export const dynamic = 'force-dynamic';

type Counts = Record<FunnelEventName, number>;

function emptyCounts(): Counts {
  return Object.fromEntries(FUNNEL_EVENTS.map((e) => [e, 0])) as Counts;
}

// Aggregated funnel counts read from the event blobs written by /api/event.
// Returns counts only — no raw records, nothing identifying.
export async function GET() {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json({
      stored: false,
      note: 'BLOB_READ_WRITE_TOKEN not set: connect a Vercel Blob store to this project.',
      totals: emptyCounts(),
      byDay: {},
      completedBreakdown: {},
    });
  }

  const totals = emptyCounts();
  const byDay: Record<string, Counts> = {};
  const completedUrls: string[] = [];
  let cursor: string | undefined;

  do {
    const page = await list({ prefix: 'funnel/', cursor, limit: 1000 });
    for (const blob of page.blobs) {
      // funnel/<YYYY-MM-DD>/<name>-<timestamp>-<random>.json
      const match = blob.pathname.match(/^funnel\/(\d{4}-\d{2}-\d{2})\/([a-z_]+)-\d+-[a-z0-9]+\.json$/);
      if (!match) continue;
      const [, day, rawName] = match;
      const name = FUNNEL_EVENTS.find((e) => e === rawName);
      if (!name) continue;
      totals[name] += 1;
      byDay[day] ??= emptyCounts();
      byDay[day][name] += 1;
      if (name === 'check_completed') completedUrls.push(blob.url);
    }
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);

  // Mode/phase breakdown for completions (small numbers; capped fetch).
  const completedBreakdown: Record<string, number> = {};
  await Promise.all(
    completedUrls.slice(-2000).map(async (url) => {
      try {
        const res = await fetch(url);
        if (!res.ok) return;
        const data = (await res.json()) as { mode?: string | null; phase?: string | null };
        const key = `${data.mode ?? 'unknown'}/${data.phase ?? 'unknown'}`;
        completedBreakdown[key] = (completedBreakdown[key] ?? 0) + 1;
      } catch {
        // Skip unreadable blobs; counts above stay correct.
      }
    }),
  );

  return NextResponse.json({
    stored: true,
    generatedAt: new Date().toISOString(),
    totals,
    byDay,
    completedBreakdown,
  });
}
