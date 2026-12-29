import api from "./api";

export const getAvisProduit = async (produitId) => {
  const res = await api.get(`/avis/produit/${produitId}`);
  return res.data;
};

export const addAvis = async ({ produitId, note, commentaire }) => {
   const res = await api.post("/avis", {
     id_produit: produitId,   // nom que le controller attend en priorité
     note,
     commentaire,
   });
   return res.data;
 };
