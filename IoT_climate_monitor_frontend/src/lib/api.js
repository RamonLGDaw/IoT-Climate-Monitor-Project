const BASE = import.meta.env.VITE_API_BASE_URL;

export async function fetchReadings(params = {}) {
  const q = new URLSearchParams();
  if (params.limit) q.set("limit", String(params.limit));
  if (params.offset) q.set("offset", String(params.offset));
  if (params.start) q.set("start", params.start);
  if (params.end) q.set("end", params.end);

  const res = await fetch(`${BASE}/?${q.toString()}`);
  if (!res.ok) throw new Error(`API ${res.status}`);
  return await res.json();
}


