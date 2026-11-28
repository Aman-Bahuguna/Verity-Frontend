import { apiClient } from "./client";

export async function fetchAdminOverviewApi() {
  const { data } = await apiClient.get("/admin/overview");
  return data.overview;
}

export async function fetchAdminUsersApi() {
  const { data } = await apiClient.get("/admin/users");
  return data.users || [];
}

export async function updateAdminUserApi(userId, payload) {
  const { data } = await apiClient.patch(`/admin/users/${userId}`, payload);
  return data.user;
}
