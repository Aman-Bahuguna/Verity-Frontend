import { apiClient } from "./client";

export async function fetchFilesApi() {
  const { data } = await apiClient.get("/files");
  return data.files || [];
}

export async function uploadStudyFileApi(file, onProgress) {
  const formData = new FormData();
  formData.append("file", file);

  const { data } = await apiClient.post("/files", formData, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress: (evt) => {
      if (onProgress && evt.total) {
        onProgress(Math.round((evt.loaded / evt.total) * 100));
      }
    },
  });
  return data.file;
}

export async function fetchFileDetailsApi(fileId) {
  const { data } = await apiClient.get(`/files/${fileId}`);
  return data;
}

export async function retryFileApi(fileId) {
  const { data } = await apiClient.post(`/files/${fileId}/retry`);
  return data.file;
}

export async function deleteFileApi(fileId) {
  const { data } = await apiClient.delete(`/files/${fileId}`);
  return data;
}
