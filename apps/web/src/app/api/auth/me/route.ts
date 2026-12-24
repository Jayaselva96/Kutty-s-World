import { forwardAuthed } from '@/lib/serverProxy';

export const dynamic = 'force-dynamic';

export async function GET() {
  return forwardAuthed('/auth/me', { method: 'GET' });
}
