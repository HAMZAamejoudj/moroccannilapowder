import { NextResponse } from 'next/server';
import { randomUUID } from 'node:crypto';

export async function POST(request: Request) {
  try {
    const raw: unknown = await request.json();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }
    const body = raw as Record<string, unknown>;
    const fields = ['name', 'company', 'email', 'country', 'inquiryType', 'product', 'volume', 'message', 'locale'] as const;
    const values = Object.fromEntries(fields.map((key) => [key, typeof body[key] === 'string' ? body[key].trim() : '']));
    if (body.website || values.name.length < 2 || values.company.length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) || values.country.length < 2 ||
      values.message.length < 15 || values.message.length > 5000 ||
      fields.some((key) => key !== 'message' && values[key].length > 250) ||
      !['bulk', 'privateLabel', 'samples', 'distribution'].includes(values.inquiryType) ||
      !['en', 'fr', 'ar', 'es'].includes(values.locale)) {
      return NextResponse.json({ error: 'Invalid inquiry fields' }, { status: 400 });
    }
    const key = process.env.WEB3FORMS_ACCESS_KEY;
    if (!key) return NextResponse.json({ error: 'Inquiry delivery not configured' }, { status: 503 });
    const referenceId = `MNP-${randomUUID().slice(0, 12).toUpperCase()}`;
    const payload = new FormData();
    payload.set('access_key', key);
    payload.set('subject', `[${referenceId}] B2B inquiry`);
    payload.set('from_name', 'MoroccanNilaPowder.com B2B Desk');
    for (const field of fields) payload.set(field, values[field]);
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST', body: payload, signal: AbortSignal.timeout(12000), cache: 'no-store',
    });
    const data = await response.json() as { success?: boolean };
    if (!response.ok || data.success !== true) {
      return NextResponse.json({ error: 'Inquiry delivery failed' }, { status: 502 });
    }
    return NextResponse.json({ ok: true, referenceId });
  } catch {
    return NextResponse.json({ error: 'Unable to process inquiry' }, { status: 400 });
  }
}
