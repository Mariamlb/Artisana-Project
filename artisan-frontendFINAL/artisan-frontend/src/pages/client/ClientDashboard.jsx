import api from "../../services/api";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { FaBox, FaMapMarkedAlt, FaHeart, FaUser } from "react-icons/fa";
import "./ClientDashboard.css";
import { getMesCommandes } from "../../services/commandeService";

const STATUT_CONFIG = {
  en_attente:     { label: "En attente",     color: "#f39c12", icon: "⏳", step: 0 },
  confirmee:      { label: "Confirmée",      color: "#3498db", icon: "✅", step: 1 },
  en_preparation: { label: "En préparation", color: "#9b59b6", icon: "🔨", step: 2 },
  expediee:       { label: "Expédiée",       color: "#e67e22", icon: "📦", step: 3 },
  en_livraison:   { label: "En livraison",   color: "#27ae60", icon: "🚚", step: 4 },
  livree:         { label: "Livrée",         color: "#2ecc71", icon: "🎉", step: 5 },
  annulee:        { label: "Annulée",        color: "#e74c3c", icon: "❌", step: -1 },
};

const STEPS = ["en_attente", "confirmee", "en_preparation", "expediee", "en_livraison", "livree"];

export default function ClientDashboard() {
  const { user, logout, favorites, cart } = useApp();
  const [tab, setTab]           = useState("commandes");
  const [commandes, setCommandes] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [selected, setSelected] = useState(null);
  const [livreurPos, setLivreurPos] = useState(null);
  const [profile, setProfile]   = useState({
    nom: "", prenom: "", email: "", telephone: "", ville: "",
  });
  const navigate    = useNavigate();
  const intervalRef = useRef(null);

  // Chargement des commandes réelles
  useEffect(() => {
    setLoading(true);
    getMesCommandes()
      .then((data) => {
        if (data?.length) setCommandes(data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));

    if (user) {
      setProfile({
        nom:       user.nom       || "",
        prenom:    user.prenom    || "",
        email:     user.email     || "",
        telephone: user.telephone || "",
        ville:     user.ville     || "",
      });
    }
  }, [user]);

  // Suivi GPS réel
  useEffect(() => {
    clearInterval(intervalRef.current);
    setLivreurPos(null);

    if (selected?.statut === "en_livraison" && selected?.code_commande) {
      const fetchPos = () => {
        api.get(`/livreur/position/${selected.code_commande}`)
          .then((r) => {
            if (r.data?.lat) setLivreurPos({ lat: r.data.lat, lng: r.data.lng });
          })
          .catch(() => {});
      };
      fetchPos();
      intervalRef.current = setInterval(fetchPos, 5000);
    }

    return () => clearInterval(intervalRef.current);
  }, [selected]);

  function handleLogout() {
    logout();
    navigate("/");
  }

  async function handleSaveProfile() {
    try {
      await api.put("/utilisateurs/profil", profile);
      alert("Profil mis à jour !");
    } catch {
      alert("Erreur lors de la sauvegarde.");
    }
  }

  const displayName  = user ? `${user.prenom || ""} ${user.nom || ""}`.trim() : "";
  const displayEmail = user?.email || "";

  return (
    <div data-client-dashboard className="dashboard">
      {/* Sidebar */}
      <aside className="dashboard__sidebar">
        <div className="dashboard__brand" onClick={() => navigate("/")}>
          <em>Artisana</em>
          <small>Espace Client</small>
        </div>

        <div className="dashboard__user">
          <div className="dashboard__avatar">
            {(displayName[0] || "C").toUpperCase()}
          </div>
          <div>
            <div className="dashboard__user-name">{displayName || "Client"}</div>
            <div className="dashboard__user-email">{displayEmail}</div>
          </div>
        </div>

        <nav className="dashboard__nav">
          {[
            { key: "commandes", icon: <FaBox />,          label: "Mes Commandes" },
            { key: "tracking",  icon: <FaMapMarkedAlt />, label: "Suivi GPS"     },
            { key: "favoris",   icon: <FaHeart />,        label: "Mes Favoris"   },
            { key: "profil",    icon: <FaUser />,         label: "Mon Profil"    },
          ].map((item) => (
            <button
              key={item.key}
              className={`dashboard__nav-item ${tab === item.key ? "active" : ""}`}
              onClick={() => setTab(item.key)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="dashboard__sidebar-footer">
          <button className="dashboard__nav-item" onClick={() => navigate("/")}>
            <i className="fa-solid fa-house"></i> Accueil
          </button>
          <button className="dashboard__nav-item dashboard__logout" onClick={handleLogout}>
            <i className="fa-solid fa-right-from-bracket"></i> Déconnexion
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="dashboard__main">

        {/* ── COMMANDES ── */}
        {tab === "commandes" && (
          <div>
            <h1 className="dashboard__title">Mes Commandes</h1>

            {loading ? (
              <p className="dashboard__sub">Chargement…</p>
            ) : commandes.length === 0 ? (
              <div className="empty-dash">
                <div className="empty-dash__icon">📦</div>
                <h3>Aucune commande pour l'instant</h3>
                <p>Explorez nos produits et passez votre première commande !</p>
                <button onClick={() => navigate("/")} className="dash-btn">
                  Explorer les produits
                </button>
              </div>
            ) : (
              <>
                <p className="dashboard__sub">
                  {commandes.length} commande{commandes.length > 1 ? "s" : ""}
                </p>
                <div className="orders-list">
                  {commandes.map((cmd) => {
                    const cfg = STATUT_CONFIG[cmd.statut] || {};
                    return (
                      <div
                        key={cmd._id || cmd.id}
                        className="order-card"
                        onClick={() => { setSelected(cmd); setTab("tracking"); }}
                      >
                        <div className="order-card__header">
                          <div>
                            <div className="order-card__code">#{cmd.code_commande || cmd.reference}</div>
                            <div className="order-card__date">
                              {new Date(cmd.createdAt || cmd.date_commande).toLocaleDateString("fr-FR", {
                                day: "numeric", month: "long", year: "numeric",
                              })}
                            </div>
                          </div>
                          <span className="order-badge" style={{ background: cfg.color + "20", color: cfg.color }}>
                            {cfg.icon} {cfg.label}
                          </span>
                        </div>

                        {cmd.items?.length > 0 && (
                          <div className="order-card__items">
                            {cmd.items.slice(0, 2).map((it, i) => (
                              <div key={i} className="order-item-mini">
                                {it.image && <img src={it.image} alt={it.nom} />}
                                <span>{it.nom}</span>
                                <span>×{it.quantite}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="order-card__footer">
                          <span className="order-card__total">
                            {(cmd.total || cmd.total_ttc || 0).toLocaleString()} MAD
                          </span>
                          <span className="order-card__cta">Voir le suivi →</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        )}

        {/* ── TRACKING GPS ── */}
        {tab === "tracking" && (
          <div>
            <h1 className="dashboard__title">Suivi de Commande</h1>

            {!selected ? (
              <div className="tracking-select">
                <p className="dashboard__sub">Choisissez une commande à suivre :</p>
                {commandes.length === 0 ? (
                  <p style={{ color: "var(--warm-gray)" }}>Aucune commande disponible.</p>
                ) : (
                  <div className="orders-list">
                    {commandes.map((cmd) => {
                      const cfg = STATUT_CONFIG[cmd.statut] || {};
                      return (
                        <div key={cmd._id || cmd.id} className="order-card" onClick={() => setSelected(cmd)}>
                          <div className="order-card__header">
                            <div className="order-card__code">#{cmd.code_commande || cmd.reference}</div>
                            <span className="order-badge" style={{ background: cfg.color + "20", color: cfg.color }}>
                              {cfg.icon} {cfg.label}
                            </span>
                          </div>
                          <div className="order-card__footer">
                            <span>{(cmd.total || cmd.total_ttc || 0).toLocaleString()} MAD</span>
                            <span className="order-card__cta">Suivre →</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              <div className="tracking-view">
                <button className="tracking-back" onClick={() => setSelected(null)}>
                  ← Retour aux commandes
                </button>

                <div className="tracking-header">
                  <div>
                    <h2>
                      <i className="fa-solid fa-receipt"></i> Commande #{selected.code_commande || selected.reference}
                    </h2>
                    {selected.date_livraison_estimee && (
                      <p style={{ color: "var(--warm-gray)", fontSize: ".85rem" }}>
                        <i className="fa-regular fa-calendar"></i> Livraison estimée :{" "}
                        {new Date(selected.date_livraison_estimee).toLocaleDateString("fr-FR", {
                          weekday: "long", day: "numeric", month: "long",
                        })}
                      </p>
                    )}
                  </div>
                  <span
                    className="order-badge"
                    style={{
                      background: (STATUT_CONFIG[selected.statut]?.color || "#888") + "20",
                      color: STATUT_CONFIG[selected.statut]?.color,
                    }}
                  >
                    {STATUT_CONFIG[selected.statut]?.icon}{" "}
                    {STATUT_CONFIG[selected.statut]?.label}
                  </span>
                </div>

                {/* Progress bar */}
                <div className="tracking-progress">
                  {STEPS.map((step, i) => {
                    const cfg = STATUT_CONFIG[step];
                    const currentStep = STATUT_CONFIG[selected.statut]?.step ?? 0;
                    const done   = i <= currentStep;
                    const active = i === currentStep;
                    return (
                      <div key={step} className={`tracking-step ${done ? "done" : ""} ${active ? "active" : ""}`}>
                        <div
                          className="tracking-step__circle"
                          style={{ background: done ? cfg.color : "#e0d5c8", borderColor: active ? cfg.color : "transparent" }}
                        >
                          {done ? "✓" : i + 1}
                        </div>
                        <div className="tracking-step__label">{cfg.icon} {cfg.label}</div>
                        {i < STEPS.length - 1 && (
                          <div className="tracking-step__line" style={{ background: done ? cfg.color : "#e0d5c8" }} />
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Carte GPS réelle — seulement si en livraison ET position connue */}
                {selected.statut === "en_livraison" && (
                  <div className="tracking-map">
                    <div className="tracking-map__header">
                      <span>
                        <i className="fa-solid fa-map-location-dot"></i> Position en temps réel du livreur
                      </span>
                      <span className="tracking-map__live">
                        <i className="fa-solid fa-circle"></i> LIVE
                      </span>
                    </div>

                    <div className="tracking-map__visual">
                      {livreurPos ? (
                        <MapSimulation livreurPos={livreurPos} />
                      ) : (
                        <div style={{ padding: "2rem", textAlign: "center", color: "var(--warm-gray)" }}>
                          <i className="fa-solid fa-location-crosshairs" style={{ fontSize: "2rem", marginBottom: "8px" }}></i>
                          <p>En attente de la position du livreur…</p>
                        </div>
                      )}
                    </div>

                    <div className="tracking-map__info">
                      <div className="tracking-map__eta">
                        <span><i className="fa-regular fa-clock"></i></span>
                        <div>
                          <strong>Arrivée estimée</strong>
                          <p>
                            {selected.date_livraison_estimee
                              ? new Date(selected.date_livraison_estimee).toLocaleString("fr-FR", {
                                  day: "numeric", month: "short", hour: "2-digit", minute: "2-digit",
                                })
                              : "Non renseignée"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Timeline réelle */}
                {selected.tracking?.length > 0 && (
                  <div className="tracking-timeline">
                    <h3>
                      <i className="fa-solid fa-clock-rotate-left"></i> Historique de la commande
                    </h3>
                    {[...selected.tracking].reverse().map((t, i) => {
                      const cfg = STATUT_CONFIG[t.statut] || {};
                      return (
                        <div key={i} className="timeline-item">
                          <div className="timeline-dot" style={{ background: cfg.color || "#ccc" }}>
                            <i className={`fa-solid ${cfg.iconClass || "fa-circle"}`}></i>
                          </div>
                          <div className="timeline-content">
                            <div className="timeline-label">{cfg.label || t.statut}</div>
                            <div className="timeline-msg">{t.message}</div>
                            <div className="timeline-time">
                              <i className="fa-regular fa-calendar"></i>{" "}
                              {new Date(t.date).toLocaleString("fr-FR", {
                                day: "numeric", month: "short", hour: "2-digit", minute: "2-digit",
                              })}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ── FAVORIS ── */}
        {tab === "favoris" && (
          <div>
            <h1 className="dashboard__title">Mes Favoris</h1>
            <p className="dashboard__sub">
              {favorites.length} produit{favorites.length > 1 ? "s" : ""} sauvegardé{favorites.length > 1 ? "s" : ""}
            </p>
            {favorites.length === 0 ? (
              <div className="empty-dash">
                <div className="empty-dash__icon">♡</div>
                <h3>Aucun favori pour l'instant</h3>
                <p>Explorez nos produits et cliquez sur ♥ pour les sauvegarder</p>
                <button onClick={() => navigate("/")} className="dash-btn">Explorer les produits</button>
              </div>
            ) : (
              <div className="fav-grid">
                {favorites.map((p) => (
                  <div key={p.id} className="fav-card">
                    <img src={p.image} alt={p.name} className="fav-card__img" />
                    <div className="fav-card__body">
                      <span className="fav-card__cat">{p.category}</span>
                      <h4 className="fav-card__name">{p.name}</h4>
                      <div className="fav-card__footer">
                        <span className="fav-card__price">{p.price} MAD</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── PROFIL ── */}
        {tab === "profil" && (
          <div>
            <h1 className="dashboard__title">
              <i className="fa-solid fa-user"></i> Mon Profil
            </h1>

            <div className="profile-card">
              <div className="profile-card__avatar">
                {(displayName[0] || "C").toUpperCase()}
              </div>

              <div className="profile-card__form">
                <div className="profile-row">
                  <div className="profile-field">
                    <label><i className="fa-solid fa-user"></i> Prénom</label>
                    <input value={profile.prenom} onChange={(e) => setProfile((p) => ({ ...p, prenom: e.target.value }))} />
                  </div>
                  <div className="profile-field">
                    <label><i className="fa-solid fa-user-tag"></i> Nom</label>
                    <input value={profile.nom} onChange={(e) => setProfile((p) => ({ ...p, nom: e.target.value }))} />
                  </div>
                </div>

                <div className="profile-field">
                  <label><i className="fa-solid fa-envelope"></i> Email</label>
                  <input type="email" value={profile.email} onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))} />
                </div>

                <div className="profile-field">
                  <label><i className="fa-solid fa-phone"></i> Téléphone</label>
                  <input value={profile.telephone} onChange={(e) => setProfile((p) => ({ ...p, telephone: e.target.value }))} />
                </div>

                <div className="profile-field">
                  <label><i className="fa-solid fa-city"></i> Ville</label>
                  <input value={profile.ville} onChange={(e) => setProfile((p) => ({ ...p, ville: e.target.value }))} />
                </div>

                <button className="dash-btn" style={{ marginTop: "1rem" }} onClick={handleSaveProfile}>
                  <i className="fa-solid fa-floppy-disk"></i> Sauvegarder
                </button>
              </div>
            </div>

            <div className="profile-stats">
              {[
                { icon: "fa-box",           label: "Commandes", value: commandes.length   },
                { icon: "fa-heart",         label: "Favoris",   value: favorites.length   },
                { icon: "fa-cart-shopping", label: "Panier",    value: cart?.length || 0  },
              ].map((s) => (
                <div key={s.label} className="profile-stat">
                  <div className="profile-stat__icon"><i className={`fa-solid ${s.icon}`}></i></div>
                  <div className="profile-stat__value">{s.value}</div>
                  <div className="profile-stat__label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>
    </div>
  );
}

// Carte SVG affichée uniquement quand livreurPos est réel (fourni par l'API)
function MapSimulation({ livreurPos }) {
  return (
    <svg viewBox="0 0 520 340" style={{ width: "100%", height: "100%", borderRadius: "12px" }}>
      <rect width="520" height="340" fill="#e8ead0" rx="12" />
      <path d="M0 200 Q260 180 520 160" stroke="#fff" strokeWidth="12" fill="none" strokeLinecap="round" />
      <path d="M0 200 Q260 180 520 160" stroke="#e0d8c0" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray="20 10" />
      <path d="M50 0 L80 340"  stroke="#fff" strokeWidth="8" fill="none" />
      <path d="M250 0 L280 340" stroke="#fff" strokeWidth="8" fill="none" />
      <path d="M430 0 L460 340" stroke="#fff" strokeWidth="8" fill="none" />
      {[[100,100,40,60],[180,80,30,80],[320,90,50,70],[400,60,35,90]].map(([x,y,w,h],i) => (
        <rect key={i} x={x} y={y} width={w} height={h} fill="#c8c0a8" rx="3" />
      ))}
      {/* Destination fixe */}
      <circle cx="450" cy="110" r="14" fill="#e74c3c" opacity=".3" />
      <circle cx="450" cy="110" r="8"  fill="#e74c3c" />
      <text x="450" y="90" textAnchor="middle" fontSize="10" fill="#e74c3c" fontWeight="bold">VOUS</text>
      {/* Position livreur réelle convertie en coordonnées SVG (approximation Maroc) */}
      {livreurPos && (() => {
        const svgX = ((livreurPos.lng - (-13)) / ((-1) - (-13))) * 520;
        const svgY = ((36 - livreurPos.lat) / (36 - 27)) * 340;
        const x = Math.max(20, Math.min(500, svgX));
        const y = Math.max(20, Math.min(320, svgY));
        return (
          <g>
            <circle cx={x} cy={y} r="14" fill="#27ae60" />
            <text x={x} y={y + 5} textAnchor="middle" fontSize="14">🚚</text>
            <rect x={x - 30} y={y - 36} width="60" height="18" fill="#27ae60" rx="9" />
            <text x={x} y={y - 23} textAnchor="middle" fontSize="9" fill="#fff" fontWeight="bold">En route!</text>
          </g>
        );
      })()}
    </svg>
  );
}