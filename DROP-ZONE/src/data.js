/** Normalize list responses from 9NTY and Fortnite-API. */
export function normalize(payload) {
  const data = payload?.data ?? payload;
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.unreleased)) return data.unreleased;
  if (Array.isArray(data?.br)) return data.br;
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(data?.entries)) return data.entries;
  return [];
}
