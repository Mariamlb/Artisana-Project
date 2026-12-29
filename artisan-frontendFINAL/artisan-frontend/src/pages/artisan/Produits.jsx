import React, { useEffect, useState } from "react";
import ArtisanLayout from "../../layouts/ArtisanLayout";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./Produits.css";

export default function Produits() {
  const [produits, setProduits] = useState([]);
  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:8000/api/artisan/produits", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProduits(res.data);
    } catch (err) { 
      console.error("Erreur fetch produits:", err); 
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer ce produit définitivement ?")) {
      try {
        const token = localStorage.getItem("token");
        await axios.delete(`http://localhost:8000/api/artisan/produits/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        alert("Produit supprimé avec succès !");
        fetchProducts(); 
      } catch (err) { 
        console.error("Erreur suppression:", err); 
        alert("Erreur lors de la suppression du produit.");
      }
    }
  };

  return (
    <ArtisanLayout>
      <div className="produits-header-flex">
        <div>
          <h1 className="produits-main-title">Mes Produits</h1>
          <p className="produits-subtitle">Gérez vos créations exposées</p>
        </div>
        <Link to="/artisan/ajouter-produit" className="produits-add-btn">
          + Ajouter un produit
        </Link>
      </div>

      {produits.length === 0 ? (
        <div className="produits-empty-state">
          Aucun produit disponible. Commencez par en ajouter un !
        </div>
      ) : (
        <div className="produits-grid">
          {produits.map((p) => {
            // 🟢 تصحيح مسار التصويرة: السيرفر ف 8000 + المسار من الـ Database
            const imageAffichage = p.images 
              ? `http://localhost:8000/${p.images}` 
              : "https://images.unsplash.com/photo-1517705008128-361805f42e86";

            return (
              <div key={p.id} className="produit-card">
                <div>
                  <div className="produit-image-container">
                    <img 
                      src={imageAffichage} 
                      className="produit-img" 
                      alt={p.nom} 
                      onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1517705008128-361805f42e86"; }}
                    />
                    
                    <div className="badge-stock-left">
                      {(p.stock > 0) ? (
                        <span className="badge-stock-in">✅ En Stock</span>
                      ) : (
                        <span className="badge-stock-out">❌ Épuisé</span>
                      )}
                    </div>

                    <div className="badge-status-right">
                      {(p.statut === "VALIDE" || p.statut === "actif") ? (
                        <span className="badge-visible">Visible</span>
                      ) : (
                        <span className="badge-pending">En attente</span>
                      )}
                    </div>
                  </div>

                  <div className="produit-info-body">
                    {p.categorie_nom && (
                      <span className="produit-category">{p.categorie_nom}</span>
                    )}
                    <h2 className="produit-name">{p.nom}</h2>
                    {p.description && (
                      <p className="produit-desc-short">{p.description}</p>
                    )}
                    <div className="produit-meta-row">
                      <p className="produit-price">{p.prix} MAD</p>
                      <p className="produit-stock-count">Stock: {p.stock || 0} pces</p>
                    </div>
                  </div>
                </div>

                <div className="produit-actions-footer">
                  <div className="produit-btn-group">
                    <button 
                      onClick={() => navigate(`/artisan/modifier-produit/${p.id}`)}
                      className="produit-edit-btn"
                    >
                      Modifier
                    </button>
                    <button 
                      onClick={() => handleDelete(p.id)} 
                      className="produit-delete-btn"
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </ArtisanLayout>
  );
}