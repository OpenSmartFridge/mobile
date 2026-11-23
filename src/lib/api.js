import CookieManager from "./cookies";

export async function apiFetch(baseURL, path, options = {}) {
  const cookie = await CookieManager.get();
  const normalizedBaseURL = baseURL?.trim().replace(/\/+$/, "") || "";

  const headers = {
    ...options.headers,
  };

  if (cookie) {
    headers.Cookie = cookie.split(";")[0];
  }

  return fetch(`${normalizedBaseURL}${path}`, {
    ...options,
    headers,
    credentials: "include",
  });
}
