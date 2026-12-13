import { NextRequest, NextResponse } from 'next/server';

export interface LeadCapturePayload {
  name: string;
  email: string;
  company: string;
  role: string;
  programName?: string;
  quadrantId?: string;
  govScore?: number;
  delScore?: number;
  message?: string;
}

// Leads are forwarded to Ali's Formspree form (same inbox as the
// alimaleki.cz contact form) so every submission lands in his email.
// Override with LEAD_WEBHOOK_URL in Vercel env vars to change destination.
const LEAD_ENDPOINT =
  process.env.LEAD_WEBHOOK_URL || 'https://formspree.io/f/xyeyrowg';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as LeadCapturePayload;
    const { name, email, company, role, programName, quadrantId, govScore, delScore, message } = body;

    if (!name || !email || !company) {
      return NextResponse.json(
        { error: 'Name, corporate email, and organization are required fields.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid corporate email address.' },
        { status: 400 }
      );
    }

    const leadRecord = {
      id: `lead_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      name,
      email,
      company,
      role: role || 'IT Executive',
      programName: programName || 'Confidential Program',
      diagnosticProfile: {
        quadrantId: quadrantId || 'N/A',
        govScore: govScore ?? null,
        delScore: delScore ?? null,
      },
      message: message || '',
      submittedAt: new Date().toISOString(),
      status: 'SCHEDULED_FOR_EXECUTIVE_TRIAGE',
    };

    const delivery = await fetch(LEAD_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: `DeliveryPulse lead: ${name} (${company})`,
        _replyto: email,
        source: 'DeliveryPulse diagnostic (pulse.alimaleki.cz)',
        name,
        email,
        company,
        role: leadRecord.role,
        programName: leadRecord.programName,
        quadrantId: leadRecord.diagnosticProfile.quadrantId,
        govScore: leadRecord.diagnosticProfile.govScore,
        delScore: leadRecord.diagnosticProfile.delScore,
        message: leadRecord.message,
        leadId: leadRecord.id,
        submittedAt: leadRecord.submittedAt,
      }),
    });

    if (!delivery.ok) {
      console.error('[DeliveryPulse Lead] delivery failed:', delivery.status);
      return NextResponse.json(
        { error: 'We could not deliver your request. Please email ali.maleki100@gmail.com directly.' },
        { status: 502 }
      );
    }

    const triageConfirmation = {
      leadId: leadRecord.id,
      advisoryTier: quadrantId === 'Q1' ? 'EMERGENCY_TURNAROUND' : 'STRATEGIC_GOVERNANCE',
      estimatedResponseHours: quadrantId === 'Q1' ? 4 : 24,
      advisorAssigned: 'Ali Maleki',
    };

    return NextResponse.json(
      {
        success: true,
        message: 'Request received. Ali will reply personally.',
        data: triageConfirmation,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('API /api/lead error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error processing lead consultation.' },
      { status: 500 }
    );
  }
}
