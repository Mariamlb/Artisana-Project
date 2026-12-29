import { useApp } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import "./FavoritesPage.css";

export default function FavoritesPage() {
  const { favorites, toggleFavorite, addToCart } = useApp();
  const navigate = useNavigate();

  return (
    <div className="favorites-page">

      <div className="favorites-page__inner">

        {/* HEADER */}
        <div className="favorites-page__header">

          <button className="back-btn" onClick={() => navigate("/")}>
            <i className="fa-solid fa-arrow-left"></i>
            Retour
          </button>

          <div className="favorites-page__titles">
            <p className="page-eyebrow">
              <i className="fa-solid fa-heart" style={{ marginRight: "6px", color: "var(--clay)" }}></i>
              Mes favoris
            </p>

            <h1 className="page-title">
              Mes <em>coups de cœur</em>
            </h1>
          </div>

        </div>

        {/* EMPTY */}
        {favorites.length === 0 ? (
          <div className="fav-empty">
            <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>
              <i className="fa-regular fa-heart"></i>
            </div>

            <h2>Aucun favori pour l'instant</h2>
            <p>
              Explorez nos produits et cliquez sur <i className="fa-solid fa-heart"></i> pour sauvegarder vos coups de cœur.
            </p>

            <button
              onClick={() => navigate("/")}
              className="fav-btn-primary"
            >
              <i className="fa-solid fa-compass" style={{ marginRight: "8px" }}></i>
              Explorer les produits
            </button>
          </div>
        ) : (
          <div className="fav-grid">

            {favorites.map((p) => (
              <div key={p.id} className="fav-card">

                <img src={p.image} alt={p.name} className="fav-card__img" />

                <button
                  className="fav-card__remove"
                  onClick={() => toggleFavorite(p)}
                >
                  <i className="fa-solid fa-heart"></i>
                </button>

                <div className="fav-card__body">

                  <span className="fav-card__cat">
                    <i className="fa-solid fa-tag" style={{ marginRight: "5px" }}></i>
                    {p.category}
                  </span>

                  <h4 className="fav-card__name">{p.name}</h4>

                  <p className="fav-card__artisan">
                    <i className="fa-solid fa-user" style={{ marginRight: "6px" }}></i>
                    par {p.artisan}
                  </p>

                  <div className="fav-card__footer">

                    <span className="fav-card__price">
                      {p.price} MAD
                    </span>

                    <button
                      className="fav-card__cart"
                      onClick={() => {
                        addToCart(p);
                        navigate("/cart");
                      }}
                    >
                      <i className="fa-solid fa-cart-shopping"></i>
                      Panier
                    </button>

                  </div>

                </div>
              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}