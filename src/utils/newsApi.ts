import type {
  NewsAdminListResponse,
  NewsDetailResponse,
  NewsListResponse,
  NewsPost,
  NewsPostStatus,
  NewsUploadResult,
} from '../types/news';

export interface FetchNewsParams {
  category?: string;
  q?: string;
  from?: string;
  to?: string;
  sort?: 'latest' | 'oldest' | 'upcoming';
  page?: number;
  limit?: number;
}

export async function fetchPublicNews(params: FetchNewsParams = {}): Promise<NewsListResponse> {
  const qs = new URLSearchParams();
  if (params.category && params.category !== 'all') qs.set('category', params.category);
  if (params.q?.trim()) qs.set('q', params.q.trim());
  if (params.from) qs.set('from', params.from);
  if (params.to) qs.set('to', params.to);
  if (params.sort) qs.set('sort', params.sort);
  if (params.page) qs.set('page', String(params.page));
  if (params.limit) qs.set('limit', String(params.limit));

  const res = await fetch(`/api/news${qs.toString() ? `?${qs.toString()}` : ''}`, {
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch news (${res.status})`);
  }
  return (await res.json()) as NewsListResponse;
}

export async function fetchNewsArticle(slugOrId: string): Promise<NewsDetailResponse> {
  const res = await fetch(`/api/news/${encodeURIComponent(slugOrId)}`, {
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error(res.status === 404 ? 'Article not found' : `Failed to load article (${res.status})`);
  }
  return (await res.json()) as NewsDetailResponse;
}

export async function fetchAdminNews(params?: {
  status?: string;
  category?: string;
  q?: string;
}): Promise<NewsAdminListResponse> {
  const qs = new URLSearchParams();
  if (params?.status && params.status !== 'all') qs.set('status', params.status);
  if (params?.category && params.category !== 'all') qs.set('category', params.category);
  if (params?.q?.trim()) qs.set('q', params.q.trim());

  const res = await fetch(`/api/admin/news${qs.toString() ? `?${qs.toString()}` : ''}`, {
    cache: 'no-store',
    credentials: 'same-origin',
  });
  if (!res.ok) {
    const errBody = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(errBody.error || `Failed to load admin posts (${res.status})`);
  }
  return (await res.json()) as NewsAdminListResponse;
}

export async function createAdminPost(payload: Partial<NewsPost>): Promise<NewsPost> {
  const res = await fetch('/api/admin/news', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    body: JSON.stringify(payload),
  });
  const data = (await res.json().catch(() => ({}))) as { post?: NewsPost; error?: string };
  if (!res.ok || !data.post) {
    throw new Error(data.error || 'Failed to create post');
  }
  return data.post;
}

export async function updateAdminPost(id: string, payload: Partial<NewsPost>): Promise<NewsPost> {
  const res = await fetch(`/api/admin/news/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    body: JSON.stringify(payload),
  });
  const data = (await res.json().catch(() => ({}))) as { post?: NewsPost; error?: string };
  if (!res.ok || !data.post) {
    throw new Error(data.error || 'Failed to update post');
  }
  return data.post;
}

export async function patchAdminPostFlags(
  id: string,
  patch: Partial<{
    status: NewsPostStatus;
    isPinned: boolean;
    isFeatured: boolean;
    isImportant: boolean;
    scheduledAt: string;
  }>
): Promise<NewsPost> {
  const res = await fetch(`/api/admin/news/${encodeURIComponent(id)}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    body: JSON.stringify(patch),
  });
  const data = (await res.json().catch(() => ({}))) as { post?: NewsPost; error?: string };
  if (!res.ok || !data.post) {
    throw new Error(data.error || 'Failed to update post status');
  }
  return data.post;
}

export async function deleteAdminPost(id: string): Promise<void> {
  const res = await fetch(`/api/admin/news/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    credentials: 'same-origin',
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(data.error || 'Failed to delete post');
  }
}

export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

export async function uploadNewsAsset(file: File): Promise<NewsUploadResult> {
  const dataUrl = await fileToDataUrl(file);
  const res = await fetch('/api/admin/news/upload', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    body: JSON.stringify({ dataUrl, filename: file.name }),
  });
  const data = (await res.json().catch(() => ({}))) as { file?: NewsUploadResult; error?: string };
  if (!res.ok || !data.file) {
    throw new Error(data.error || 'Upload failed');
  }
  return data.file;
}

export async function fetchAdminUploads(): Promise<
  { filename: string; url: string; sizeBytes: number; uploadedAt: string }[]
> {
  const res = await fetch('/api/admin/news/uploads', {
    cache: 'no-store',
    credentials: 'same-origin',
  });
  if (!res.ok) return [];
  const data = (await res.json().catch(() => ({}))) as {
    files?: { filename: string; url: string; sizeBytes: number; uploadedAt: string }[];
  };
  return data.files || [];
}
