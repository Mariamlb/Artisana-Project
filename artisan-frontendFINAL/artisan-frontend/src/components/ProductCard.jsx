import { useState } from "react";
import { useApp } from "../context/AppContext";
import "./ProductCard.css";

function StarDisplay({ rating }) {
  const full = Math.floor(rating || 0);
  return (
    <span style={{ display:"inline-flex", gap:"1px", alignItems:"center" }}>
      {[1,2,3,4,5].map(s => (
        <i key={s} className="fa-solid fa-star" style={{ fontSize:"11px", color: s <= full ? "#e8a838" : "#d4c4b0" }}></i>
      ))}
    </span>
  );
}

export default function ProductCard({ product, onAddToCart, onDetail }) {
  const [added, setAdded] = useState(false);
  const { isFavorite, toggleFavorite } = useApp();
  const liked = isFavorite(product.id);

  function handleCart(e) {
    e.stopPropagation();
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  function handleFav(e) {
    e.stopPropagation();
    toggleFavorite(product);
  }

  return (
    <article className="card">
      <div className="card__img-wrap">
        <img src={product.image} alt={product.name} className="card__img" loading="lazy" />
        <div className="card__overlay" />
        <span className="card__tag">
          <i className="fa-solid fa-tag" style={{marginRight:"4px",fontSize:"0.65rem"}}></i>
          {product.category}
        </span>
        <button className={`card__fav ${liked ? "card__fav--active" : ""}`} onClick={handleFav}>
          <i className={`fa-${liked ? "solid" : "regular"} fa-heart`}></i>
        </button>
      </div>

      <div className="card__artisan-strip">
        <div className="card__avatar-initials">
          {(product.artisan || "A")[0].toUpperCase()}
        </div>
        <div className="card__artisan-info">
          <div className="card__artisan-name">{product.artisan}</div>
          <div className="card__artisan-since">
            <i className="fa-solid fa-award" style={{color:"var(--gold)",marginRight:"3px",fontSize:"10px"}}></i>
            Artisan certifié
          </div>
        </div>
        <span className="card__badge">
          <i className="fa-solid fa-location-dot" style={{marginRight:"3px",fontSize:"9px"}}></i>
          {product.city}
          {product.verified && <i className="fa-solid fa-circle-check card__check" style={{marginLeft:"4px"}}></i>}
        </span>
      </div>

      <div className="card__body">
        <div className="card__meta">
          {product.rating > 0 && (
            <span className="card__rating">
              <StarDisplay rating={product.rating} />
              <span style={{ marginLeft:"4px", fontSize:"11px" }}>{Number(product.rating).toFixed(1)}</span>
            </span>
          )}
          {product.nb_avis > 0 && (
            <span style={{ fontSize:"11px", color:"var(--warm-gray)" }}>({product.nb_avis} avis)</span>
          )}
        </div>
        <h3 className="card__name">{product.name}</h3>
        <p className="card__short-desc">{product.desc}</p>

        <div className="card__footer">
          <div className="card__price">
            <span className="card__price-current">{product.price} MAD</span>
            {product.oldPrice && <span className="card__price-old">{product.oldPrice} MAD</span>}
          </div>
          <div className="card__actions">
            <button className="card__btn card__btn--detail" onClick={() => onDetail(product)}>
              <i className="fa-solid fa-eye" style={{marginRight:"4px"}}></i>Détail
            </button>
            <button className={`card__btn card__btn--cart ${added ? "card__btn--added" : ""}`} onClick={handleCart}>
              {added
                ? <><i className="fa-solid fa-check" style={{marginRight:"4px"}}></i>Ajouté</>
                : <><i className="fa-solid fa-cart-plus" style={{marginRight:"4px"}}></i>Panier</>
              }
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
