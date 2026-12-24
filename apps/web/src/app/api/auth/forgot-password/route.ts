import { NextResponse } from 'next/server';
import { callBackend } from '@/lib/serverProxy';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const result = await callBackend('/auth/forgot-password', {
    method: 'POST',
    body: JSON.stringify(body),
  });
  return NextResponse.json(result.json, { status: result.status });
}
