import axios from "axios";

// Rule #1 & #2: Frontend talks exclusively to "/api" (proxied or VITE_API_BASE_URL) and holds zero secrets.
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "/api";

export const apiClient = axios.create({
  baseURL: apiBaseUrl,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

let csrfTokenCache = null;
let csrfPromise = null;

export async function ensureCsrfToken(forceRefresh = false) {
  if (csrfTokenCache && !forceRefresh) return csrfTokenCache;
  if (!csrfPromise || forceRefresh) {
    csrfPromise = axios
      .get(`${apiBaseUrl}/auth/csrf`, { withCredentials: true })
      .then((res) => {
        csrfTokenCache = res.data?.csrfToken || null;
        return csrfTokenCache;
      })
      .finally(() => {
        csrfPromise = null;
      });
  }
  return csrfPromise;
}

export function clearCsrfCache() {
  csrfTokenCache = null;
}

const MUTATING_METHODS = new Set(["post", "patch", "put", "delete"]);

apiClient.interceptors.request.use(async (config) => {
  const method = (config.method || "get").toLowerCase();
  if (MUTATING_METHODS.has(method)) {
    const token = await ensureCsrfToken();
    if (token) {
      config.headers["X-CSRF-Token"] = token;
    }
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    const code = error.response?.data?.code;
    // Refresh CSRF once automatically if nonce rotated
    if (error.response?.status === 403 && code === "CSRF_INVALID" && original && !original._csrfRetried) {
      original._csrfRetried = true;
      const freshToken = await ensureCsrfToken(true);
      if (freshToken) {
        original.headers["X-CSRF-Token"] = freshToken;
      }
      return apiClient(original);
    }
    return Promise.reject(error);
  }
);

export function extractApiError(err, fallback = "Something went wrong. Please try again.") {
  return err?.response?.data?.error || err?.message || fallback;
}
