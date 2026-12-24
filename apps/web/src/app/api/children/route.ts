import { forwardAuthed } from '@/lib/serverProxy';

export const dynamic = 'force-dynamic';

export async function GET() {
  return forwardAuthed('/children', { method: 'GET' });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  return forwardAuthed('/children', {
    method: 'POST',
    body: JSON.stringify(body),
  });
}
