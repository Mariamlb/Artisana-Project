import api from "./api";

export const getProduits = async (params = {}) => {
  const res = await api.get("/produits", { params });
  return res.data;
};

export const getProduitById = async (id) => {
  const res = await api.get(`/produits/${id}`);
  return res.data;
};

export const seedData = async () => {
  const res = await api.post("/seed");
  return res.data;
};
