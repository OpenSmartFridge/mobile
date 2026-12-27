export async function apiFetch(baseURL, path, options = {}) {
  const normalizedBaseURL = baseURL?.trim().replace(/\/+$/, "") || "";

  return fetch(`${normalizedBaseURL}${path}`, {
    ...options,
    credentials: "include",
  });
}
