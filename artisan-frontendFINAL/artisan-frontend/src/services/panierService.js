import api from "./api";

export const getPanier = async (idClient) => {
  const response = await api.get(`/paniers/${idClient}`);
  return response.data;
}; 

export const addToPanier = async (data) => {
  const response = await api.post("/paniers", data);
  return response.data;
}; 

export const removeFromPanier = async (idPanier) => {
  const response = await api.delete(`/paniers/${idPanier}`);
  return response.data;
}; 