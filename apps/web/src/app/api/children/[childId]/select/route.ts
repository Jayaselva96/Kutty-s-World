import { forwardAuthed } from '@/lib/serverProxy';

export const dynamic = 'force-dynamic';

export async function PUT(_req: Request, { params }: { params: { childId: string } }) {
  return forwardAuthed(`/children/${encodeURIComponent(params.childId)}/select`, {
    method: 'PUT',
  });
}
