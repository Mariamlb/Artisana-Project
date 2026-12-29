import api from "./api";

// GET
export const getFavoris = async (idClient) => {
  const res = await api.get(`/favoris/${idClient}`);
  return res.data;
};

// ADD
export const addFavori = async (data) => {
  const response = await api.post("/favoris", {
    id_client: data.idClient,
    id_produit: data.productId
  });

  return response.data;
};

// DELETE
export const removeFavori = async (id) => {
  const res = await api.delete(`/favoris/${id}`);
  return res.data;
};

// TOGGLE (option pro)
export const toggleFavori = async (data) => {
  const res = await api.post("/favoris/toggle", {
    id_client: data.idClient,
    id_produit: data.productId
  });
  return res.data;
};