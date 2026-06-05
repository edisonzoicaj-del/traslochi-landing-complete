import { NextRequest, NextResponse } from 'next/server';
import { preventivoSchema } from '@/lib/schemas';
import { sendPreventivoEmail } from '@/lib/sendEmail';
import { sendWhatsAppNotification } from '@/lib/sendWhatsApp';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type RateEntry = { count: number; resetAt: number };

const rateLimitMap = new Map<string, RateEntry>();
const MAX_REQUESTS = 5;
const WINDOW_MS = 60 * 60 * 1000;

function getClientIp(request: NextRequest): string {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || entry.resetAt < now) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  if (entry.count >= MAX_REQUESTS) return true;
  entry.count += 1;
  rateLimitMap.set(ip, entry);
  return false;
}

async function postToCrm(payload: unknown): Promise<void> {
  const crmUrl = process.env.WEBHOOK_CRM_URL;
  if (!crmUrl) return;

  const response = await fetch(crmUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    cache: 'no-store'
  });

  if (!response.ok) throw new Error(`Errore CRM webhook: ${response.status}`);
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  const ip = getClientIp(request);

  if (isRateLimited(ip)) {
    return NextResponse.json({ success: false, message: 'Troppe richieste. Riprova più tardi.' }, { status: 429 });
  }

  const body: unknown = await request.json().catch(() => null);
  const parsed = preventivoSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ success: false, message: 'Dati non validi', errors: parsed.error.flatten() }, { status: 400 });
  }

  try {
    await Promise.all([
      sendPreventivoEmail(parsed.data),
      sendWhatsAppNotification(parsed.data),
      postToCrm({ source: 'landing-traslochi', createdAt: new Date().toISOString(), data: parsed.data })
    ]);

    return NextResponse.json({ success: true, message: 'Richiesta inviata correttamente.' });
  } catch (error) {
    console.error('Errore invio preventivo', error);
    return NextResponse.json({ success: false, message: 'Errore durante l’invio. Riprova o contattaci su WhatsApp.' }, { status: 500 });
  }
}
