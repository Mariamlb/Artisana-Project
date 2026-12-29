import React, { useEffect, useState } from "react";
import ArtisanLayout from "../../layouts/ArtisanLayout";
import axios from "axios";
import "./Avis.css"; // Importation dial l-style l-jdid

export default function Avis() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const fetchAvis = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:8000/api/artisan/avis", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setReviews(res.data);
      } catch (err) {
        console.error("Erreur avis:", err);
        // Fallback statique pour ne pas laisser vide pendant les tests
        setReviews([
          { id: 1, client: "Ahmed", note: 5, commentaire: "Excellent produit artisanal, la qualité de la poterie est incroyable.", date: "12 Mai 2026" },
          { id: 2, client: "Salma", note: 4, commentaire: "Très belle pièce, livraison rapide et soignée.", date: "10 Mai 2026" }
        ]);
      }
    };
    fetchAvis();
  }, []);

  return (
    <ArtisanLayout>
      <div className="mb-10">
        <h1 className="avis-title">Avis Clients</h1>
        <p className="avis-subtitle">Ce que la communauté pense de vos créations</p>
      </div>

      <div className="avis-grid-container">
        {reviews.length === 0 ? (
          <div className="avis-empty-state">
            Aucun avis reçu pour l'instant.
          </div>
        ) : (
          reviews.map((rev) => (
            <div key={rev.id} className="review-card">
              <div className="review-header-flex">
                <div>
                  <h2 className="review-client-name">{rev.client_nom || rev.client}</h2>
                  <p className="review-date">{rev.date || "Récemment"}</p>
                </div>
                <div className="review-rating-badge">
                  <span className="review-star-icon">★</span>
                  <span className="review-score-text">{rev.note}/5</span>
                </div>
              </div>
              <p className="review-comment-text">
                "{rev.commentaire}"
              </p>
            </div>
          ))
        )}
      </div>
    </ArtisanLayout>
  );
}