import { apiClient, clearCsrfCache, ensureCsrfToken } from "./client";

export async function registerApi(payload) {
  await ensureCsrfToken();
  const { data } = await apiClient.post("/auth/register", payload);
  return data;
}

export async function loginApi(payload) {
  await ensureCsrfToken();
  const { data } = await apiClient.post("/auth/login", payload);
  return data;
}

export async function logoutApi() {
  const { data } = await apiClient.post("/auth/logout");
  clearCsrfCache();
  return data;
}

export async function fetchCurrentUserApi() {
  const { data } = await apiClient.get("/auth/me");
  return data;
}
