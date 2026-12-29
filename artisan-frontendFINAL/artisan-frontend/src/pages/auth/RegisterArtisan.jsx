// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import "./RegisterArtisan.css"; // Importation dial l-style l-jdid

// export default function RegisterArtisan() {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     nom: "",
//     prenom: "",
//     email: "",
//     password: "",
//     telephone: "",
//     photo: "",
//     boutique_nom: "",
//     specialite: "",
//     region: "",
//     description: ""
//   });
//   const [error, setError] = useState("");

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError(""); 

//     try {
//       const res = await axios.post("http://localhost:8000/api/auth-artisan/register-artisan", formData);

//       // Stockage des données de session
//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("user", JSON.stringify(res.data.user));

//       alert("Votre compte Artisan a été créé avec succès ! Bienvenue.");
//       navigate("/artisan/dashboard"); 
      
//     } catch (err) {
//       setError(err.response?.data?.message || "Une erreur est survenue lors de l'inscription.");
//     }
//   };

//   return (
//     <div className="register-container">
//       <div className="register-card">
//         <div className="register-header">
//           <h1 className="register-title">Créer un compte Artisan</h1>
//           <p className="register-subtitle">Rejoignez notre communauté d'artisans passionnés</p>
//         </div>

//         {error && (
//           <div className="register-error-alert">
//             {error}
//           </div>
//         )}

//         <form className="register-form" onSubmit={handleSubmit}>
//           {/* Section 1: Infos Personnelles */}
//           <div className="register-grid">
//             <div>
//               <label className="register-label">Nom</label>
//               <input type="text" name="nom" value={formData.nom} onChange={handleChange} placeholder="Votre nom" className="register-input" required />
//             </div>
//             <div>
//               <label className="register-label">Prénom</label>
//               <input type="text" name="prenom" value={formData.prenom} onChange={handleChange} placeholder="Votre prénom" className="register-input" required />
//             </div>
//           </div>

//           <div className="register-grid">
//             <div>
//               <label className="register-label">Adresse Email</label>
//               <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="exemple@domaine.com" className="register-input" required />
//             </div>
//             <div>
//               <label className="register-label">Mot de passe</label>
//               <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Minimum 6 caractères" className="register-input" required />
//             </div>
//           </div>

//           <div className="register-grid">
//             <div>
//               <label className="register-label">Téléphone</label>
//               <input type="text" name="telephone" value={formData.telephone} onChange={handleChange} placeholder="06XXXXXXXX" className="register-input" required />
//             </div>
//             <div>
//               <label className="register-label">Photo de profil (URL)</label>
//               <input type="text" name="photo" value={formData.photo} onChange={handleChange} placeholder="https://link-to-photo.com" className="register-input" />
//             </div>
//           </div>

//           {/* Section 2: Infos Atelier */}
//           <div className="register-grid register-section-divider">
//             <div>
//               <label className="register-label">Nom de la Boutique</label>
//               <input type="text" name="boutique_nom" value={formData.boutique_nom} onChange={handleChange} placeholder="Ex: Rayon d'Atlas" className="register-input" required />
//             </div>
//             <div>
//               <label className="register-label">Spécialité</label>
//               <input type="text" name="specialite" value={formData.specialite} onChange={handleChange} placeholder="Ex: Poterie, Tapis, Cuir" className="register-input" required />
//             </div>
//           </div>

//           <div>
//             <label className="register-label">Région (Maroc)</label>
//             <select name="region" value={formData.region} onChange={handleChange} className="register-input" required>
//               <option value="">-- Sélectionnez votre Région --</option>
//               <option value="Casablanca-Settat">Casablanca-Settat</option>
//               <option value="Rabat-Salé-Kénitra">Rabat-Salé-Kénitra</option>
//               <option value="Marrakech-Safi">Marrakech-Safi</option>
//               <option value="Fès-Meknès">Fès-Meknès</option>
//               <option value="Tanger-Tétouan-Al Hoceïma">Tanger-Tétouan-Al Hoceïma</option>
//               <option value="Souss-Massa">Souss-Massa</option>
//             </select>
//           </div>

//           <div>
//             <label className="register-label">Description de votre savoir-faire</label>
//             <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Racontez-nous un peu votre histoire artisanale..." className="register-input register-textarea" required />
//           </div>

//           <div className="register-btn-container">
//             <button type="submit" className="register-submit-btn">
//               Créer mon espace atelier
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./RegisterArtisan.css";

const SPECIALITES = [
  { label: "Poterie", icon: "🏺" },
  { label: "Tapis", icon: "🧶" },
  { label: "Cuir", icon: "👜" },
  { label: "Bois", icon: "🪵" },
  { label: "Bijoux", icon: "💍" },
  { label: "Zellige", icon: "✦" },
];

const STEPS = [
  { icon: "📝", title: "Créez votre compte", text: "Présentez-vous et votre atelier." },
  { icon: "🏺", title: "Publiez vos produits", text: "Ajoutez photos, prix et histoires." },
  { icon: "🛒", title: "Recevez des commandes", text: "Des clients partout au Maroc." },
];

function passwordScore(pw) {
  if (!pw) return 0;
  let s = 0;
  if (pw.length >= 6) s++;
  if (pw.length >= 10) s++;
  if (/\d/.test(pw) && /[a-zA-Z]/.test(pw)) s++;
  if (/[A-Z]/.test(pw) || /[^a-zA-Z0-9]/.test(pw)) s++;
  return s;
}
const SCORE_LABELS = ["", "Faible", "Moyen", "Bon", "Excellent"];

export default function RegisterArtisan() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    password: "",
    telephone: "",
    photo: "",
    boutique_nom: "",
    specialite: "",
    region: "",
    description: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [photoError, setPhotoError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => setPhotoError(false), [formData.photo]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const setField = (name, value) => setFormData((f) => ({ ...f, [name]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:8000/api/auth-artisan/register-artisan", formData);

      // Stockage des données de session
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      setSuccess(true);
      setTimeout(() => navigate("/artisan/dashboard"), 1400);
    } catch (err) {
      setError(err.response?.data?.message || "Une erreur est survenue lors de l'inscription.");
      document.documentElement.scrollTop = 0;
    } finally {
      setLoading(false);
    }
  };

  /* Progression */
  const required = ["nom", "prenom", "email", "password", "telephone", "boutique_nom", "specialite", "region", "description"];
  const done = required.filter((k) => String(formData[k]).trim() !== "").length;
  const progress = Math.round((done / required.length) * 100);

  const score = passwordScore(formData.password);
  const initials = `${formData.prenom.trim()[0] || ""}${formData.nom.trim()[0] || ""}`.toUpperCase();
  const showPhoto = formData.photo.trim() !== "" && !photoError;

  return (
    <div className="ra-page">
      <div className="ra-bg">
        <span className="ra-blob b1" />
        <span className="ra-blob b2" />
        <span className="ra-blob b3" />
        <div className="ra-grain" />
      </div>

      <div className="ra-shell">
        {/* ============ Panneau marque ============ */}
        <aside className="ra-brand">
          <div className="ra-pattern" />
          <span className="ra-ring r1" />
          <span className="ra-ring r2" />

          <div className="ra-brand-top">
            <p className="ra-eyebrow">L’HÉRITAGE ARTISANAL MAROCAIN</p>
            <h2>
              Ouvrez votre <em>atelier en ligne.</em>
            </h2>
          </div>

          {/* Illustration : la boutique */}
          <div className="ra-showcase">
            <div className="ra-art">
              <svg viewBox="0 0 280 190" role="img" aria-label="La façade d'une boutique d'artisan">
                <defs>
                  <radialGradient id="raGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#f0d98f" stopOpacity=".5" />
                    <stop offset="100%" stopColor="#f0d98f" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <circle cx="140" cy="108" r="96" fill="url(#raGlow)" className="ra-halo" />
                <ellipse cx="140" cy="178" rx="118" ry="7" fill="rgba(0,0,0,.18)" />

                {/* Façade */}
                <rect x="50" y="70" width="180" height="104" rx="6" fill="rgba(255,255,255,.14)" stroke="#fff" strokeWidth="1.6" />

                {/* Fenêtre gauche : vase */}
                <rect x="62" y="104" width="48" height="42" rx="5" fill="rgba(255,255,255,.1)" stroke="#fff" strokeWidth="1.3" />
                <g className="ra-mini">
                  <path d="M80 140 C70 130 73 120 80 117 V112 H92 V117 C99 120 102 130 92 140 Z" fill="#f0d98f" />
                </g>

                {/* Fenêtre droite : zellige */}
                <rect x="170" y="104" width="48" height="42" rx="5" fill="rgba(255,255,255,.1)" stroke="#fff" strokeWidth="1.3" />
                <g transform="translate(182 112)">
                  <g className="ra-tile-spin">
                    <path d="M12 1l2.6 5.4 5.4-2.6-2.6 5.4L23 12l-5.6 2.6 2.6 5.4-5.4-2.6L12 23l-2.6-5.6L4 20l2.6-5.4L1 12l5.6-2.6L4 4l5.4 2.6z" fill="#f0d98f" />
                  </g>
                </g>

                {/* Porte */}
                <rect x="120" y="118" width="40" height="56" rx="5" fill="rgba(0,0,0,.2)" stroke="#fff" strokeWidth="1.4" />
                <circle cx="152" cy="148" r="2.2" fill="#f0d98f" />
                <path d="M120 118 Q140 100 160 118" fill="none" stroke="#f0d98f" strokeWidth="1.6" />

                {/* Auvent rayé */}
                <rect x="40" y="46" width="200" height="8" rx="3" fill="#f0d98f" />
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <path
                    key={i}
                    d={`M${44 + i * 32} 54 h32 v26 a16 14 0 0 1 -32 0 Z`}
                    fill={i % 2 ? "#f0d98f" : "#ffffff"}
                    opacity=".95"
                  />
                ))}

                {/* Enseigne */}
                <g className="ra-sign">
                  <path d="M112 36 V30 M168 36 V30" stroke="#f0d98f" strokeWidth="1.6" />
                  <rect x="100" y="12" width="80" height="22" rx="5" fill="#fff" />
                  <text x="140" y="27" textAnchor="middle" fontSize="10" fontWeight="700" letterSpacing="2" fill="#c46a2e" fontFamily="Georgia, serif">ATELIER</text>
                </g>

                <g fill="#fff" className="ra-twinkle">
                  <circle cx="22" cy="60" r="2" />
                  <circle cx="258" cy="84" r="2.2" />
                  <circle cx="30" cy="132" r="1.7" />
                  <circle cx="252" cy="30" r="1.8" />
                </g>
              </svg>

              <span className="ra-chip c1"><b>✓</b> Compte créé</span>
              <span className="ra-chip c2"><b>🌍</b> Visible partout au Maroc</span>
            </div>
          </div>

          <ul className="ra-steps">
            {STEPS.map((s, i) => (
              <li key={s.title} style={{ "--i": i }}>
                <span className="ra-step-num">{i + 1}</span>
                <div>
                  <strong>{s.title}</strong>
                  <small>{s.text}</small>
                </div>
                <span className="ra-step-icon">{s.icon}</span>
              </li>
            ))}
          </ul>
        </aside>

        {/* ============ Panneau formulaire ============ */}
        <main className="ra-panel">
          <header className="ra-head">
            <h1>Créer un compte Artisan</h1>
            <p>Rejoignez notre communauté d'artisans passionnés</p>

            <div className="ra-progress" aria-label={`Formulaire rempli à ${progress}%`}>
              <div className="ra-progress-top">
                <span>Complétion</span>
                <strong>{progress}%</strong>
              </div>
              <div className="ra-progress-track">
                <span style={{ width: `${progress}%` }} />
              </div>
            </div>
          </header>

          {success && (
            <div className="ra-success" role="status">
              <span className="ra-success-icon">✓</span>
              Votre compte Artisan a été créé avec succès ! Bienvenue.
            </div>
          )}

          {error && (
            <div className="ra-error" role="alert">
              <span>⚠</span> {error}
            </div>
          )}

          <form className="ra-form" onSubmit={handleSubmit}>
            {/* ---- Section 1 : infos personnelles ---- */}
            <section className="ra-section" style={{ "--i": 0 }}>
              <div className="ra-section-head">
                <span className="ra-num">1</span>
                <h2>Vous</h2>
              </div>

              <div className="ra-avatar-row">
                <div className="ra-avatar" aria-hidden="true">
                  {showPhoto ? (
                    <img src={formData.photo} alt="" onError={() => setPhotoError(true)} key={formData.photo} />
                  ) : (
                    <span>{initials || "👤"}</span>
                  )}
                </div>
                <div className="ra-field grow">
                  <label htmlFor="photo">Photo de profil (URL)</label>
                  <input id="photo" type="text" name="photo" value={formData.photo} onChange={handleChange} placeholder="https://link-to-photo.com" />
                  {photoError && <small className="ra-hint warn">Impossible de charger cette image.</small>}
                </div>
              </div>

              <div className="ra-grid">
                <div className="ra-field">
                  <label htmlFor="nom">Nom</label>
                  <input id="nom" type="text" name="nom" value={formData.nom} onChange={handleChange} placeholder="Votre nom" required />
                </div>
                <div className="ra-field">
                  <label htmlFor="prenom">Prénom</label>
                  <input id="prenom" type="text" name="prenom" value={formData.prenom} onChange={handleChange} placeholder="Votre prénom" required />
                </div>
              </div>

              <div className="ra-grid">
                <div className="ra-field">
                  <label htmlFor="email">Adresse Email</label>
                  <input id="email" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="exemple@domaine.com" required />
                </div>
                <div className="ra-field">
                  <label htmlFor="telephone">Téléphone</label>
                  <input id="telephone" type="tel" name="telephone" value={formData.telephone} onChange={handleChange} placeholder="06XXXXXXXX" required />
                </div>
              </div>

              <div className="ra-field">
                <label htmlFor="password">Mot de passe</label>
                <div className="ra-pass">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Minimum 6 caractères"
                    minLength={6}
                    required
                  />
                  <button
                    type="button"
                    className="ra-eye"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                  >
                    {showPassword ? "Masquer" : "Voir"}
                  </button>
                </div>
                {formData.password && (
                  <div className={`ra-strength s${score}`}>
                    <div className="ra-strength-bars">
                      {[1, 2, 3, 4].map((n) => (
                        <span key={n} className={n <= score ? "on" : ""} />
                      ))}
                    </div>
                    <small>{SCORE_LABELS[score] || "Trop court"}</small>
                  </div>
                )}
              </div>
            </section>

            {/* ---- Section 2 : atelier ---- */}
            <section className="ra-section" style={{ "--i": 1 }}>
              <div className="ra-section-head">
                <span className="ra-num">2</span>
                <h2>Votre atelier</h2>
              </div>

              <div className="ra-field">
                <label htmlFor="boutique_nom">Nom de la Boutique</label>
                <input id="boutique_nom" type="text" name="boutique_nom" value={formData.boutique_nom} onChange={handleChange} placeholder="Ex: Rayon d'Atlas" required />
              </div>

              <div className="ra-field">
                <label htmlFor="specialite">Spécialité</label>
                <input id="specialite" type="text" name="specialite" value={formData.specialite} onChange={handleChange} placeholder="Ex: Poterie, Tapis, Cuir" required />
                <div className="ra-chips" aria-label="Suggestions de spécialité">
                  {SPECIALITES.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      className={`ra-pill ${formData.specialite.trim().toLowerCase() === s.label.toLowerCase() ? "active" : ""}`}
                      onClick={() => setField("specialite", s.label)}
                    >
                      <span>{s.icon}</span> {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="ra-field">
                <label htmlFor="region">Région (Maroc)</label>
                <select id="region" name="region" value={formData.region} onChange={handleChange} required>
                  <option value="">-- Sélectionnez votre Région --</option>
                  <option value="Casablanca-Settat">Casablanca-Settat</option>
                  <option value="Rabat-Salé-Kénitra">Rabat-Salé-Kénitra</option>
                  <option value="Marrakech-Safi">Marrakech-Safi</option>
                  <option value="Fès-Meknès">Fès-Meknès</option>
                  <option value="Tanger-Tétouan-Al Hoceïma">Tanger-Tétouan-Al Hoceïma</option>
                  <option value="Souss-Massa">Souss-Massa</option>
                </select>
              </div>

              <div className="ra-field">
                <label htmlFor="description">
                  Description de votre savoir-faire
                  <span className="ra-counter">{formData.description.length} caractères</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Racontez-nous un peu votre histoire artisanale..."
                  required
                />
              </div>
            </section>

            <button type="submit" className="ra-submit" disabled={loading || success}>
              <span className="ra-shine" />
              {loading && <span className="ra-spinner" />}
              <span className="ra-submit-label">{loading ? "Création en cours..." : "Créer mon espace atelier"}</span>
              {!loading && <span className="ra-arrow">→</span>}
            </button>
          </form>

          <p className="ra-footer">
            Déjà artisan ?
            <Link to="/login-artisan" className="ra-link">Connexion</Link>
          </p>
        </main>
      </div>
    </div>
  );
}