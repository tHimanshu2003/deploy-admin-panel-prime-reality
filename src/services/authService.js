import apiClient from "./apiClient.js";

const login = async (email, password) => {
  const response = await apiClient.post("/login", { email, password });
  return response.data;
};

export { login };
