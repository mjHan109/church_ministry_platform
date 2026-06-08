const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api/v1';

export type ApiError = {
  status: number;
  title: string;
  detail?: string;
};

export async function apiFetch<T>(
  path: string,
  options: RequestInit & { token?: string } = {},
): Promise<T> {
  const { token, headers, ...rest } = options;
  const res = await fetch(`${API_BASE}${path}`, {
    ...rest,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    cache: 'no-store',
  });

  if (!res.ok) {
    const problem = (await res.json().catch(() => ({}))) as ApiError;
    throw new Error(problem.detail ?? problem.title ?? res.statusText);
  }

  return res.json() as Promise<T>;
}

export { API_BASE };
