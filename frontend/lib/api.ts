const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5050";

const inflightCache = new Map<string, Promise<unknown>>();

/**
 * Deduplicates concurrent client-side GET requests to the same API path
 * so shared components (Navbar, Footer, Dock, Sections) don't fire duplicate requests.
 */
export function fetchApiJson<T>(path: string): Promise<T | null> {
  const existing = inflightCache.get(path);
  if (existing) {
    return existing as Promise<T | null>;
  }

  const request = fetch(`${API_BASE}${path}`)
    .then((res) => (res.ok ? (res.json() as Promise<T>) : null))
    .catch(() => null);

  inflightCache.set(path, request);
  return request;
}
