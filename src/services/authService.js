import api from "../lib/api";

export async function loginUser(loginData) {
  const response = await api.post("/auth/login", loginData);

  return response.data;
}

export async function registerUser(registerData) {
  const response = await api.post("/auth/register", registerData);
  return response.data;
}

export async function fetchCurrentUser() {
  const response = await api.get("/auth/me");
  return response.data;
}