import api from "./api";

export const createCommande = async (data) => {
  const res = await api.post("/commandes", data);
  return res.data;
};

export const getMesCommandes = async () => {
  const res = await api.get("/commandes/mes-commandes");
  return res.data;
};

export const getCommandeById = async (id) => {
  const res = await api.get(`/commandes/${id}`);
  return res.data;
};

export const getTracking = async (id) => {
  const res = await api.get(`/commandes/${id}/tracking`);
  return res.data;
};
