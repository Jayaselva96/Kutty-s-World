import { forwardAuthed } from '@/lib/serverProxy';

export const dynamic = 'force-dynamic';

export async function GET(_req: Request, { params }: { params: { childId: string } }) {
  return forwardAuthed(`/progress/${encodeURIComponent(params.childId)}`, {
    method: 'GET',
  });
}

export async function PUT(req: Request, { params }: { params: { childId: string } }) {
  const body = await req.json().catch(() => ({}));
  return forwardAuthed(`/progress/${encodeURIComponent(params.childId)}`, {
    method: 'PUT',
    body: JSON.stringify(body),
  });
}
