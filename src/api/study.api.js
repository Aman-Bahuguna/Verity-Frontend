import { apiClient } from "./client";

export async function startStudyApi(fileId, payload) {
  const { data } = await apiClient.post(`/files/${fileId}/study`, payload);
  return data;
}

export async function fetchTopicCardsApi(topicId) {
  const { data } = await apiClient.get(`/topics/${topicId}/cards`);
  return data;
}

export async function toggleCardLearnedApi(cardId, learned) {
  const { data } = await apiClient.patch(`/cards/${cardId}`, { learned });
  return data;
}
