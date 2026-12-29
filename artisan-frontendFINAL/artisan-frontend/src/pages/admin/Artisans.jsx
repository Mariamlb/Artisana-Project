import React, { useEffect, useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import axios from "axios";
import "./ArtisansAdmin.css"; // Importation dial l-style l-jdid

export default function Artisans() {
  const [artisans, setArtisans] = useState([]);

  const fetchArtisans = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:8000/api/admin/artisans", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setArtisans(res.data);
    } catch (err) {
      console.error("Erreur fetch artisans:", err);
    }
  };

  useEffect(() => { 
    fetchArtisans(); 
  }, []);

  const handleDelete = async (id_utilisateur) => {
    if (window.confirm("Voulez-vous vraiment supprimer cet artisan ? Cette action supprimera également sa boutique et ses produits.")) {
      try {
        const token = localStorage.getItem("token");
        await axios.delete(`http://localhost:8000/api/admin/artisans/${id_utilisateur}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchArtisans(); // Rafraîchir la liste après suppression
      } catch (err) {
        console.error("Erreur suppression artisan:", err);
      }
    }
  };

  return (
    <AdminLayout>
      <h1 className="artisans-title">Gestion Artisans</h1>
      
      <div className="table-container">
        <table className="artisans-table">
          <thead>
            <tr>
              <th className="artisans-th">Nom complet</th>
              <th className="artisans-th">Boutique</th>
              <th className="artisans-th">Spécialité / Région</th>
              <th className="artisans-th">Action</th>
            </tr>
          </thead>
          <tbody className="artisans-tbody">
            {artisans.length === 0 ? (
              <tr>
                <td colSpan="4" className="artisans-empty-row">
                  Aucun artisan inscrit pour le moment.
                </td>
              </tr>
            ) : (
              artisans.map((artisan) => (
                <tr key={artisan.id_utilisateur} className="artisans-tr">
                  <td className="artisans-td artisan-name">
                    {artisan.prenom} {artisan.nom}
                  </td>
                  <td className="artisans-td">
                    {artisan.boutique_nom || "Non renseigné"}
                  </td>
                  <td className="artisans-td">
                    <span className="artisan-specialty">{artisan.specialite || "Artisan"}</span>
                    <span className="artisan-region">{artisan.region || ""}</span>
                  </td>
                  <td className="artisans-td">
                    <button 
                      onClick={() => handleDelete(artisan.id_utilisateur)} 
                      className="btn-delete-artisan"
                    >
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}