import { forwardAuthSession } from '@/lib/serverProxy';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  return forwardAuthSession('/auth/register', body);
}
