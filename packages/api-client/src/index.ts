import type { ApiResponse, ContentCategory, ContentItem, Language } from '@kutty-world/shared-types';

export interface ApiClientConfig {
  baseUrl: string;
  getAccessToken?: () => Promise<string | null> | string | null;
}

export class KuttyWorldApiClient {
  private readonly baseUrl: string;
  private readonly getAccessToken?: ApiClientConfig['getAccessToken'];

  constructor(config: ApiClientConfig) {
    this.baseUrl = config.baseUrl.replace(/\/+$/, '');
    this.getAccessToken = config.getAccessToken;
  }

  private async request<T>(path: string, init?: RequestInit): Promise<ApiResponse<T>> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(init?.headers as Record<string, string> | undefined),
    };

    if (this.getAccessToken) {
      const token = await this.getAccessToken();
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
    }

    const res = await fetch(`${this.baseUrl}${path}`, {
      ...init,
      headers,
    });

    const json = (await res.json()) as ApiResponse<T>;
    return json;
  }

  healthCheck() {
    return this.request<{ status: string; service: string; timestamp: string }>('/health');
  }

  listContent(params?: { language?: Language; category?: ContentCategory; isPremium?: boolean }) {
    const query = new URLSearchParams();
    if (params?.language) query.set('language', params.language);
    if (params?.category) query.set('category', params.category);
    if (typeof params?.isPremium === 'boolean') query.set('isPremium', String(params.isPremium));
    const qs = query.toString();
    return this.request<ContentItem[]>(`/content${qs ? `?${qs}` : ''}`);
  }

  getContentById(id: string) {
    return this.request<ContentItem>(`/content/${encodeURIComponent(id)}`);
  }
}
