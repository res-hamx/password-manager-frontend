import api from "../lib/api";

export async function getVaults() {
  const response = await api.get("/vaults");
  return response.data;
}

export async function createVault(vaultData) {
  const response = await api.post("/vaults", vaultData);
  return response.data;
}

export async function updateVault(id, vaultData) {
  const response = await api.put(`/vaults/${id}`, vaultData);
  return response.data;
}

export async function deleteVault(id) {
  const response = await api.delete(`/vaults/${id}`);
  return response.data;
}