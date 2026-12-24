import { forwardAuthed } from '@/lib/serverProxy';

export const dynamic = 'force-dynamic';

export async function PUT(req: Request, { params }: { params: { childId: string } }) {
  const body = await req.json().catch(() => ({}));
  return forwardAuthed(`/children/${encodeURIComponent(params.childId)}`, {
    method: 'PUT',
    body: JSON.stringify(body),
  });
}

export async function DELETE(_req: Request, { params }: { params: { childId: string } }) {
  return forwardAuthed(`/children/${encodeURIComponent(params.childId)}`, {
    method: 'DELETE',
  });
}
