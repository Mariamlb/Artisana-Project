// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";
// import "./LoginArtisan.css"; // Importation dial l-style l-jdid

// export default function LoginArtisan() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError("");
//     try {
//       // Zdna headers nchfofi wash l-body ghadi idouz nqi
//       const res = await axios.post(
//         "http://localhost:8000/api/auth-artisan/login", 
//         { email, password },
//         { headers: { "Content-Type": "application/json" } }
//       );
      
//       if (res.data.user.role.toUpperCase() !== "ARTISAN") {
//         setError("Accès refusé. Cette interface est réservée aux artisans.");
//         return;
//       }

//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("user", JSON.stringify(res.data.user)); 
//       navigate("/artisan/dashboard"); 
//     } catch (err) {
//       // Db n-jibo l-message exact dial l-Backend
//       console.log("Erreur complète:", err.response?.data);
//       setError(err.response?.data?.message || "Email ou mot de passe incorrect.");
//     }
//   };

//   return (
//     <div className="login-container">
//       <div className="login-card">
        
//         <div className="login-header">
//           <div className="login-logo-wrapper">
//             <span className="login-logo-text">LOGO</span>
//           </div>
//           <p className="login-subtitle-top">
//             L’HÉRITAGE ARTISANAL MAROCAIN
//           </p>
//           <h1 className="login-title">Espace Artisan</h1>
//           <p className="login-subtitle-bottom">Connectez-vous pour gérer vos créations.</p>
//         </div>

//         <div className="login-form-body">
//           {error && (
//             <div className="login-error-alert">
//               {error}
//             </div>
//           )}

//           <form className="login-form-group" onSubmit={handleLogin}>
//             <div>
//               <label className="login-label">Email</label>
//               <input
//                 type="email"
//                 placeholder="Votre email"
//                 className="login-input"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 required
//               />
//             </div>

//             <div>
//               <label className="login-label">Mot de passe</label>
//               <input
//                 type="password"
//                 placeholder="Votre mot de passe"
//                 className="login-input"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 required
//               />
//             </div>

//             <button type="submit" className="login-submit-btn">
//               Connexion
//             </button>
//           </form>

//           <p className="login-footer-text">
//             Nouveau artisan ?
//             <Link to="/register-artisan" className="login-link">
//               Inscription
//             </Link>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./LoginArtisan.css";

const FEATURES = [
  { icon: "🏺", title: "Publiez vos créations", text: "Mettez vos pièces en valeur en quelques clics." },
  { icon: "🧾", title: "Suivez vos commandes", text: "Gérez chaque commande depuis un seul endroit." },
  { icon: "📈", title: "Développez votre clientèle", text: "Touchez des clients partout au Maroc." },
];

export default function LoginArtisan() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await axios.post(
        "http://localhost:8000/api/auth-artisan/login",
        { email, password },
        { headers: { "Content-Type": "application/json" } }
      );

      if (res.data.user.role.toUpperCase() !== "ARTISAN") {
        setError("Accès refusé. Cette interface est réservée aux artisans.");
        return;
      }

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/artisan/dashboard");
    } catch (err) {
      console.log("Erreur complète:", err.response?.data);
      setError(err.response?.data?.message || "Email ou mot de passe incorrect.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="la-page">
      {/* Fond animé */}
      <div className="la-bg">
        <span className="la-blob b1" />
        <span className="la-blob b2" />
        <span className="la-blob b3" />
        <div className="la-grain" />
      </div>

      <div className="la-shell">
        {/* ============ Panneau marque ============ */}
        <aside className="la-brand">
          <div className="la-pattern" />
          <span className="la-ring r1" />
          <span className="la-ring r2" />

          <div className="la-brand-top">
            <div className="la-logo-wrapper">
              <span className="la-logo-text">LOGO</span>
            </div>
            <p className="la-eyebrow">L’HÉRITAGE ARTISANAL MAROCAIN</p>
          </div>

          {/* Illustration : l'atelier du potier */}
          <div className="la-showcase">
            <div className="la-art">
              <svg viewBox="0 0 280 190" role="img" aria-label="Un potier façonne un vase sur son tour">
                <defs>
                  <radialGradient id="laGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#f0d98f" stopOpacity=".5" />
                    <stop offset="100%" stopColor="#f0d98f" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <circle cx="140" cy="105" r="92" fill="url(#laGlow)" className="la-halo" />
                <ellipse cx="140" cy="178" rx="116" ry="7" fill="rgba(0,0,0,.18)" />

                {/* Établi */}
                <rect x="30" y="160" width="220" height="10" rx="4" fill="rgba(255,255,255,.16)" stroke="#fff" strokeWidth="1.4" />
                <path d="M50 170 V186 M230 170 V186" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".7" />

                {/* Tour de potier */}
                <path d="M122 160 L128 148 H152 L158 160 Z" fill="#f0d98f" />
                <ellipse cx="140" cy="146" rx="62" ry="11" fill="rgba(255,255,255,.14)" stroke="#fff" strokeWidth="1.6" />
                <ellipse className="la-wheel" cx="140" cy="146" rx="50" ry="8" fill="none" stroke="#f0d98f" strokeWidth="1.6" strokeDasharray="10 14" />

                {/* Vase en cours de façonnage */}
                <g className="la-vase">
                  <path d="M120 144 C98 120 106 92 126 84 L126 66 H154 L154 84 C174 92 182 120 160 144 Z" fill="rgba(255,255,255,.16)" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
                  <rect x="123" y="60" width="34" height="8" rx="4" fill="#f0d98f" />
                  <path d="M104 108 H176 M108 122 H172" stroke="#f0d98f" strokeWidth="1.6" />
                  <path d="M112 115 l6 -6 6 6 6 -6 6 6 6 -6 6 6 6 -6 6 6 6 -6 6 6" fill="none" stroke="#fff" strokeWidth="1.2" opacity=".85" />
                </g>

                {/* Mains / mouvement de façonnage */}
                <path className="la-shape s1" d="M92 96 C84 104 84 116 92 124" fill="none" stroke="#f0d98f" strokeWidth="2.4" strokeLinecap="round" />
                <path className="la-shape s2" d="M188 96 C196 104 196 116 188 124" fill="none" stroke="#f0d98f" strokeWidth="2.4" strokeLinecap="round" />

                {/* Étiquette prix */}
                <g className="la-tag" transform="translate(38 54)">
                  <path d="M0 8 L10 0 H40 a4 4 0 0 1 4 4 V22 a4 4 0 0 1 -4 4 H10 Z" fill="#f0d98f" />
                  <circle cx="9" cy="13" r="2.4" fill="#8a4524" />
                  <text x="16" y="18" fontSize="11" fontWeight="700" fill="#8a4524" fontFamily="Georgia, serif">DH</text>
                </g>

                {/* Zellige */}
                <g transform="translate(208 34)">
                  <g className="la-tile-spin">
                    <path d="M20 2l4 9 9-4-4 9 9 4-9 4 4 9-9-4-4 9-4-9-9 4 4-9-9-4 9-4-4-9 9 4z" fill="#f0d98f" opacity=".95" />
                    <circle cx="20" cy="20" r="3.4" fill="#8a4524" />
                  </g>
                </g>

                <g fill="#fff" className="la-twinkle">
                  <circle cx="26" cy="116" r="2" />
                  <circle cx="254" cy="110" r="2.2" />
                  <circle cx="96" cy="24" r="1.8" />
                  <circle cx="178" cy="20" r="1.6" />
                </g>
              </svg>

              <span className="la-chip c1"><b>✓</b> Produit publié</span>
              <span className="la-chip c2"><b>🛒</b> Nouvelle commande</span>
            </div>
          </div>

          <ul className="la-features">
            {FEATURES.map((f, i) => (
              <li key={f.title} style={{ "--i": i }}>
                <span className="la-feat-icon">{f.icon}</span>
                <div>
                  <strong>{f.title}</strong>
                  <small>{f.text}</small>
                </div>
              </li>
            ))}
          </ul>
        </aside>

        {/* ============ Panneau formulaire ============ */}
        <main className="la-panel">
          <div className="la-mobile-head">
            <div className="la-logo-wrapper">
              <span className="la-logo-text">LOGO</span>
            </div>
            <p className="la-eyebrow dark">L’HÉRITAGE ARTISANAL MAROCAIN</p>
          </div>

          <header className="la-head">
            <h1>Espace Artisan</h1>
            <p>Connectez-vous pour gérer vos créations.</p>
          </header>

          {error && (
            <div className="la-error" role="alert">
              <span>⚠</span> {error}
            </div>
          )}

          <form className="la-form" onSubmit={handleLogin}>
            <div className="la-field" style={{ "--i": 0 }}>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="Votre email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <i className="la-bar" />
            </div>

            <div className="la-field" style={{ "--i": 1 }}>
              <label htmlFor="password">Mot de passe</label>
              <div className="la-pass">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Votre mot de passe"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="la-eye"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                >
                  {showPassword ? "Masquer" : "Voir"}
                </button>
              </div>
              <i className="la-bar" />
            </div>

            <button type="submit" className="la-submit" style={{ "--i": 2 }} disabled={loading}>
              <span className="la-shine" />
              {loading && <span className="la-spinner" />}
              <span className="la-submit-label">{loading ? "Connexion..." : "Connexion"}</span>
              {!loading && <span className="la-arrow">→</span>}
            </button>
          </form>

          <div className="la-divider"><span>ou</span></div>

          <p className="la-footer">
            Nouveau artisan ?
            <Link to="/register-artisan" className="la-link">
              Inscription
            </Link>
          </p>
        </main>
      </div>
    </div>
  );
}