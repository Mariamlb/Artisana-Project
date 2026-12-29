import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAvisProduit, addAvis } from "../services/avisService";
import { useApp } from "../context/AppContext";

const ARTISANS = {
  "Fatima Benali": {
    avatar: "https://i.pravatar.cc/150?img=47",
    since: "Artisane depuis 2009",
    bio: "Maître potière à Fès, spécialisée dans la poterie vernissée.",
    skills: ["Poterie", "Zellige", "Céramique"],
  },
  "Hassan Ouchikh": {
    avatar: "https://i.pravatar.cc/150?img=11",
    since: "Artisan depuis 2001",
    bio: "Maître tisseur de Marrakech, gardien du tapis berbère.",
    skills: ["Tissage", "Kilim", "Broderie"],
  },
  "Khadija Ifergan": {
    avatar: "https://i.pravatar.cc/150?img=32",
    since: "Artisane depuis 2015",
    bio: "Bijoutière berbère spécialisée en argent et pierres naturelles.",
    skills: ["Bijoux", "Argent", "Pierres"],
  },
  "Mohammed Ziani": {
    avatar: "https://i.pravatar.cc/150?img=15",
    since: "Artisan depuis 1998",
    bio: "Maroquinier fassi expert dans le tannage traditionnel.",
    skills: ["Maroquinerie", "Cuir", "Sacs"],
  },
};

function StarRating({ value, onChange, readOnly = false }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div style={{ display: "flex", gap: "4px" }}>
      {[1, 2, 3, 4, 5].map((s) => (
        <span
          key={s}
          onClick={() => !readOnly && onChange && onChange(s)}
          onMouseEnter={() => !readOnly && setHovered(s)}
          onMouseLeave={() => !readOnly && setHovered(0)}
          style={{
            fontSize: readOnly ? "13px" : "20px",
            cursor: readOnly ? "default" : "pointer",
            color: (hovered || value) >= s ? "#e8a838" : "#d4c4b0",
            transition: "color .15s",
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default function ProductModal({ product, onClose, onAddToCart }) {
  const navigate = useNavigate();
  const { user, isFavorite, toggleFavorite } = useApp();
  const [added, setAdded] = useState(false);
  const [avis, setAvis] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [newNote, setNewNote] = useState(5);
  const [newComment, setNewComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const liked = isFavorite(product.id);
  const artisan = ARTISANS[product.artisan] || {
    avatar: "https://i.pravatar.cc/150?img=1",
    since: "",
    bio: "",
    skills: [],
  };

  useEffect(() => {
    if (product.id && !String(product.id).startsWith("m")) {
      getAvisProduit(product.id)
        .then(setAvis)
        .catch(() => {
          setAvis(MOCK_AVIS);
        });
    } else {
      setAvis(MOCK_AVIS);
    }
  }, [product.id]);

  function handleCart() {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  async function submitAvis() {
    if (!user) {
      navigate("/client/login");
      return;
    }
    if (!newComment.trim()) return;
    setSubmitting(true);
    try {
      const a = await addAvis({
        produitId: product.id,
        note: newNote,
        commentaire: newComment,
      });
      setAvis((prev) => [
        {
          ...a,
          nom_utilisateur: user.prenom + " " + user.nom,
          createdAt: new Date(),
        },
        ...prev,
      ]);
      setNewComment("");
      setNewNote(5);
      setShowForm(false);
    } catch {
      // add locally
      setAvis((prev) => [
        {
          _id: Date.now(),
          nom_utilisateur: user ? user.prenom + " " + user.nom : "Vous",
          note: newNote,
          commentaire: newComment,
          createdAt: new Date(),
        },
        ...prev,
      ]);
      setNewComment("");
      setNewNote(5);
      setShowForm(false);
    }
    setSubmitting(false);
  }

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal" style={{ maxHeight: "90vh", overflowY: "auto" }}>
        <button className="modal__close" onClick={onClose}>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <img src={product.image} alt={product.name} className="modal__img" />
        <div className="modal__body">
          {/* Artisan */}
          <div className="modal__artisan-row">
            <img
              src={artisan.avatar}
              alt={product.artisan}
              className="modal__avatar"
            />
            <div className="modal__artisan-info">
              <div className="modal__artisan-name">
                <i
                  className="fa-solid fa-user-pen"
                  style={{ marginRight: "6px", color: "var(--clay)" }}
                ></i>
                {product.artisan}
              </div>

              <div className="modal__artisan-bio">
                <i
                  className="fa-solid fa-quote-left"
                  style={{
                    marginRight: "6px",
                    color: "var(--warm-gray)",
                    fontSize: "10px",
                  }}
                ></i>
                {artisan.bio}
              </div>

              <div className="modal__artisan-badges">
                {artisan.skills.map((s) => (
                  <span key={s} className="modal__pill">
                    <i
                      className="fa-solid fa-sparkles"
                      style={{ marginRight: "5px" }}
                    ></i>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <span className="modal__tag">
            <i
              className="fa-solid fa-layer-group"
              style={{ marginRight: "6px" }}
            ></i>
            {product.category}
          </span>{" "}
          <h2 className="modal__name">{product.name}</h2>
          <p className="modal__desc">{product.desc}</p>
          {/* Rating display */}
          {product.rating && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                margin: "8px 0",
              }}
            >
              <StarRating value={Math.round(product.rating)} readOnly />
              <span style={{ fontSize: ".82rem", color: "var(--warm-gray)" }}>
                {product.rating} / 5 ({product.nb_avis || avis.length} avis)
              </span>
            </div>
          )}
          {/* Footer actions */}
          <div className="modal__footer">
            <div className="modal__price-block">
              <div className="modal__price-label">
                <i
                  className="fa-solid fa-tag"
                  style={{ marginRight: "6px" }}
                ></i>
                Prix
              </div>{" "}
              <div>
                <span className="modal__price">{product.price} MAD</span>
                {product.oldPrice && (
                  <span className="modal__price-old">
                    {product.oldPrice} MAD
                  </span>
                )}
              </div>
            </div>
            <div className="modal__footer-actions">
              <button
                className={`modal__btn modal__btn--fav ${liked ? "active" : ""}`}
                onClick={() => toggleFavorite(product)}
                style={{
                  background: liked ? "var(--clay)" : "transparent",
                  color: liked ? "#fff" : "var(--clay)",
                  border: "1.5px solid var(--clay)",
                }}
              >
                <i
                  className={`fa-${liked ? "solid" : "regular"} fa-heart`}
                  style={{ marginRight: "6px" }}
                ></i>{" "}
              </button>
              <button
                className={`card__btn card__btn--cart ${added ? "card__btn--added" : ""}`}
                onClick={handleCart}
              >
                {added ? (
                  <>✓ Ajouté</>
                ) : (
                  <>
                    <i
                      className="fa-solid fa-cart-shopping"
                      style={{ marginRight: "6px" }}
                    ></i>
                    Ajouter au Panier
                  </>
                )}
              </button>
              <button
                className="modal__btn"
                style={{ background: "var(--gold)", color: "#fff" }}
                onClick={() => navigate("/client")}
              >
                 <i className="fa-solid fa-box" style={{ marginRight: "6px" }}></i>
                 Passer commande
              </button>
              <button
                className="modal__btn"
                style={{
                  background: "transparent",
                  border: "1.5px solid var(--gold)",
                  color: "var(--gold)",
                }}
                onClick={() => navigate("/messages")}
              >
                <i className="fa-solid fa-message" style={{ marginRight: "6px" }}></i>
                Message
              </button>
            </div>
          </div>
          {/* ── COMMENTAIRES ── */}
          <div
            style={{
              marginTop: "2rem",
              borderTop: "1px solid var(--cream-dark)",
              paddingTop: "1.5rem",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "1rem",
              }}
            >
              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: "var(--charcoal)",
                  fontSize: "1.1rem",
                }}
              >
                Avis clients ({avis.length})
              </h3>
              <button
                onClick={() => setShowForm((v) => !v)}
                style={{
                  background: "var(--clay)",
                  color: "#fff",
                  border: "none",
                  borderRadius: "20px",
                  padding: "6px 16px",
                  fontSize: ".82rem",
                  cursor: "pointer",
                }}
              >
                {showForm ? "Annuler" : "+ Laisser un avis"}
              </button>
            </div>

            {showForm && (
              <div
                style={{
                  background: "var(--cream)",
                  borderRadius: "12px",
                  padding: "1.2rem",
                  marginBottom: "1rem",
                  border: "1px solid var(--cream-dark)",
                }}
              >
                <p
                  style={{
                    fontSize: ".85rem",
                    fontWeight: 600,
                    marginBottom: "8px",
                    color: "var(--charcoal)",
                  }}
                >
                  Votre note :
                </p>
                <StarRating value={newNote} onChange={setNewNote} />
                <textarea
                  placeholder="Partagez votre expérience avec ce produit..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  style={{
                    width: "100%",
                    marginTop: "12px",
                    padding: "10px",
                    border: "1px solid var(--cream-dark)",
                    borderRadius: "8px",
                    fontFamily: "inherit",
                    fontSize: ".85rem",
                    resize: "vertical",
                    minHeight: "80px",
                    background: "#fff",
                  }}
                />
                <button
                  onClick={submitAvis}
                  disabled={submitting || !newComment.trim()}
                  style={{
                    marginTop: "10px",
                    background: "var(--clay)",
                    color: "#fff",
                    border: "none",
                    borderRadius: "20px",
                    padding: "8px 20px",
                    cursor: "pointer",
                    opacity: submitting ? 0.6 : 1,
                  }}
                >
                  {submitting ? "Envoi..." : "Publier l'avis"}
                </button>
              </div>
            )}

            {avis.map((a, i) => (
              <div
                key={a._id || i}
                style={{
                  padding: "12px 0",
                  borderBottom: "1px solid var(--cream-dark)",
                  display: "flex",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    background: "var(--clay)",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                    fontSize: ".9rem",
                    flexShrink: 0,
                  }}
                >
                  {(a.nom_utilisateur || "?")[0].toUpperCase()}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                    }}
                  >
                    <div>
                      <strong
                        style={{ fontSize: ".88rem", color: "var(--charcoal)" }}
                      >
                        {a.nom_utilisateur || "Anonyme"}
                      </strong>
                      <div style={{ marginTop: "2px" }}>
                        <StarRating value={a.note} readOnly />
                      </div>
                    </div>
                    <span
                      style={{ fontSize: ".75rem", color: "var(--warm-gray)" }}
                    >
                      {new Date(a.createdAt).toLocaleDateString("fr-FR")}
                    </span>
                  </div>
                  <p
                    style={{
                      marginTop: "6px",
                      fontSize: ".85rem",
                      color: "var(--warm-gray)",
                      lineHeight: 1.5,
                    }}
                  >
                    {a.commentaire}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const MOCK_AVIS = [
  {
    _id: 1,
    nom_utilisateur: "Yasmine L.",
    note: 5,
    commentaire:
      "Magnifique pièce, la qualité artisanale est vraiment exceptionnelle. Je suis ravie de mon achat !",
    createdAt: new Date("2026-03-12"),
  },
  {
    _id: 2,
    nom_utilisateur: "Karim B.",
    note: 4,
    commentaire:
      "Très bon produit, livraison rapide. Le packaging était soigné. Je recommande.",
    createdAt: new Date("2026-02-28"),
  },
  {
    _id: 3,
    nom_utilisateur: "Sofia A.",
    note: 5,
    commentaire:
      "J'adore ! Exactement comme sur la photo. L'artisan a fait un travail remarquable.",
    createdAt: new Date("2026-01-15"),
  },
];
