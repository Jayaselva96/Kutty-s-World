import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export const ACCESS_COOKIE = 'kw_access_token';
export const REFRESH_COOKIE = 'kw_refresh_token';

const ACCESS_MAX_AGE = 60 * 15; // 15 minutes
const REFRESH_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

export function getBackendBaseUrl(): string {
  const url =
    process.env.BACKEND_API_URL ||
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    'https://kutty-s-world.onrender.com/api/v1';
  return url.replace(/\/+$/, '');
}

const COOKIE_BASE = {
  httpOnly: true,
  sameSite: 'lax' as const,
  secure: process.env.NODE_ENV === 'production',
  path: '/',
};

export function attachAuthCookies(
  response: NextResponse,
  accessToken?: string,
  refreshToken?: string
): void {
  if (accessToken) {
    response.cookies.set(ACCESS_COOKIE, accessToken, {
      ...COOKIE_BASE,
      maxAge: ACCESS_MAX_AGE,
    });
  }
  if (refreshToken) {
    response.cookies.set(REFRESH_COOKIE, refreshToken, {
      ...COOKIE_BASE,
      maxAge: REFRESH_MAX_AGE,
    });
  }
}

export function clearAuthCookies(response: NextResponse): void {
  response.cookies.set(ACCESS_COOKIE, '', { ...COOKIE_BASE, maxAge: 0 });
  response.cookies.set(REFRESH_COOKIE, '', { ...COOKIE_BASE, maxAge: 0 });
}

export function stripTokens(payload: unknown): unknown {
  if (!payload || typeof payload !== 'object') return payload;
  const clone = { ...(payload as Record<string, unknown>) };
  if (clone.data && typeof clone.data === 'object') {
    const dataClone = { ...(clone.data as Record<string, unknown>) };
    delete dataClone.accessToken;
    delete dataClone.refreshToken;
    clone.data = dataClone;
  }
  return clone;
}

async function callBackend(
  path: string,
  init: RequestInit,
  accessToken?: string
): Promise<{ status: number; json: Record<string, unknown> }> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((init.headers as Record<string, string>) ?? {}),
  };
  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(`${getBackendBaseUrl()}${path}`, {
      ...init,
      headers,
      cache: 'no-store',
      signal: controller.signal,
    });
    const json = (await res.json().catch(() => ({
      success: false,
      error: { code: 'BAD_RESPONSE', message: 'Unexpected server response.' },
    }))) as Record<string, unknown>;
    return { status: res.status, json };
  } catch (err) {
    const timedOut = err instanceof Error && err.name === 'AbortError';
    return {
      status: 503,
      json: {
        success: false,
        error: {
          code: 'BACKEND_UNAVAILABLE',
          message: timedOut
            ? 'The server is waking up. Please try again in a moment.'
            : 'Unable to reach the backend server right now.',
        },
      },
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function forwardAuthed(path: string, init: RequestInit = {}): Promise<NextResponse> {
  const cookieStore = cookies();
  let accessToken = cookieStore.get(ACCESS_COOKIE)?.value;
  const refreshToken = cookieStore.get(REFRESH_COOKIE)?.value;

  if (!accessToken && !refreshToken) {
    return NextResponse.json(
      { success: false, error: { code: 'UNAUTHORIZED', message: 'Not logged in.' } },
      { status: 401 }
    );
  }

  let refreshedTokens: { accessToken?: string; refreshToken?: string } | null = null;

  if (!accessToken && refreshToken) {
    const ref = await callBackend('/auth/refresh', {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
    });
    const refData = ref.json.data as Record<string, unknown> | undefined;
    if (ref.status === 200 && typeof refData?.accessToken === 'string') {
      accessToken = refData.accessToken;
      refreshedTokens = {
        accessToken: refData.accessToken,
        refreshToken:
          typeof refData.refreshToken === 'string' ? refData.refreshToken : refreshToken,
      };
    } else {
      const resp = NextResponse.json(
        { success: false, error: { code: 'UNAUTHORIZED', message: 'Session expired.' } },
        { status: 401 }
      );
      clearAuthCookies(resp);
      return resp;
    }
  }

  let result = await callBackend(path, init, accessToken);

  // If access token expired mid-session, attempt one silent refresh
  if (result.status === 401 && refreshToken && !refreshedTokens) {
    const ref = await callBackend('/auth/refresh', {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
    });
    const refData = ref.json.data as Record<string, unknown> | undefined;
    if (ref.status === 200 && typeof refData?.accessToken === 'string') {
      accessToken = refData.accessToken;
      refreshedTokens = {
        accessToken: refData.accessToken,
        refreshToken:
          typeof refData.refreshToken === 'string' ? refData.refreshToken : refreshToken,
      };
      result = await callBackend(path, init, accessToken);
    } else {
      const resp = NextResponse.json(stripTokens(result.json), { status: 401 });
      clearAuthCookies(resp);
      return resp;
    }
  }

  const response = NextResponse.json(stripTokens(result.json), { status: result.status });
  if (refreshedTokens) {
    attachAuthCookies(response, refreshedTokens.accessToken, refreshedTokens.refreshToken);
  }
  return response;
}

export async function forwardAuthSession(path: string, body: unknown): Promise<NextResponse> {
  const result = await callBackend(path, {
    method: 'POST',
    body: JSON.stringify(body),
  });

  const data = result.json.data as Record<string, unknown> | undefined;
  const response = NextResponse.json(stripTokens(result.json), { status: result.status });

  if (result.status >= 200 && result.status < 300 && data) {
    attachAuthCookies(
      response,
      typeof data.accessToken === 'string' ? data.accessToken : undefined,
      typeof data.refreshToken === 'string' ? data.refreshToken : undefined
    );
  }

  return response;
}

export { callBackend };
