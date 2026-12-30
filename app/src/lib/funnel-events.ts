// Anonymous funnel events. Vercel Analytics custom events are Pro-gated on
// the Hobby plan, so the same events are also counted in Vercel Blob (free)
// and read back aggregated via /api/funnel. No identifiers, no PII.
export const FUNNEL_EVENTS = [
  'check_started',
  'check_context',
  'check_phase',
  'check_completed',
  'result_downloaded',
  'brief_generated',
  'lead_submitted',
] as const;

export type FunnelEventName = (typeof FUNNEL_EVENTS)[number];

export const FUNNEL_MODES = ['project', 'product'] as const;
export const FUNNEL_PHASES = ['preflight', 'live', 'discovery', 'pmf', 'scale'] as const;
