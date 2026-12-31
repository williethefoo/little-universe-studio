import { append, str } from '@/lib/sheets';
export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  const id = str(b?.submissionId), service = str(b?.service), goal = str(b?.goal, 2000), name = str(b?.name, 80), contact = str(b?.contact, 120);
  if (!b || b.website || !b.consent || !/^[0-9a-f-]{36}$/.test(id) || !['posters', 'banners', 'line-stickers'].includes(service) || !goal || !name || !contact)
    return Response.json({ ok: false }, { status: 400 });
  const ref = 'LU-' + id.slice(0, 8).toUpperCase();
  try { await append('Briefs', [new Date().toISOString(), ref, id, 'new', str(b.locale, 5), service, goal, name, contact, 'yes']); }
  catch (e) { console.error(e); return Response.json({ ok: false }, { status: 502 }); }
  return Response.json({ ok: true, ref }, { status: 201 });
}
