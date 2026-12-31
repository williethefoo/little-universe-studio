import { append, str } from '@/lib/sheets';
export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  const service = str(b?.service), event = str(b?.event), contact = str(b?.contact, 120);
  if (!b || b.website || !['merchandise', 'ui-ux', 'video-motion'].includes(service) || !['click', 'contact'].includes(event) || (event === 'contact' && (!contact || !b.consent)))
    return Response.json({ ok: false }, { status: 400 });
  try { await append('Waitlist_Interest', [new Date().toISOString(), str(b.interestId), event, service, str(b.locale, 5), str(b.visitorId), contact, contact ? 'yes' : '']); }
  catch (e) { console.error(e); return Response.json({ ok: false }, { status: 502 }); }
  return Response.json({ ok: true });
}
