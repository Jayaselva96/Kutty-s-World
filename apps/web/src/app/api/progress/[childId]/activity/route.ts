import { forwardAuthed } from '@/lib/serverProxy';

export const dynamic = 'force-dynamic';

export async function POST(req: Request, { params }: { params: { childId: string } }) {
  const body = await req.json().catch(() => ({}));
  return forwardAuthed(`/progress/${encodeURIComponent(params.childId)}/activity`, {
    method: 'POST',
    body: JSON.stringify(body),
  });
}
