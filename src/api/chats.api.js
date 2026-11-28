import { apiClient } from "./client";

export async function fetchChatsApi({ fileId, scope } = {}) {
  const params = {};
  if (fileId) params.fileId = fileId;
  if (scope) params.scope = scope;

  const { data } = await apiClient.get("/chats", {
    params: Object.keys(params).length > 0 ? params : undefined,
  });
  return data.chats || [];
}

export async function createChatApi({ fileId = null, sourceMode, title } = {}) {
  const { data } = await apiClient.post("/chats", { fileId, sourceMode, title });
  return data.chat;
}

export async function fetchChatByIdApi(chatId) {
  const { data } = await apiClient.get(`/chats/${chatId}`);
  return data.chat;
}

export async function sendChatMessageApi(chatId, { question, sourceMode, fileId }) {
  const { data } = await apiClient.post(`/chats/${chatId}/messages`, {
    question,
    sourceMode,
    fileId,
  });
  return data;
}

export async function deleteChatApi(chatId) {
  const { data } = await apiClient.delete(`/chats/${chatId}`);
  return data;
}
