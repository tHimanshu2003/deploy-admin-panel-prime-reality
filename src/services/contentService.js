import apiClient from "./apiClient.js";

const getContent = async () => {
  const response = await apiClient.get("/content");
  return response.data;
};

const updateContent = async (data) => {
  const response = await apiClient.put("/content", data);
  return response.data;
};

export { getContent, updateContent };
