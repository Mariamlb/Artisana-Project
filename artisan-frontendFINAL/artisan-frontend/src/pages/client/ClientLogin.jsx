// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useApp } from "../../context/AppContext";

// export default function ClientLogin() {
//   const [mode, setMode] = useState("login"); // login | register
//   const [form, setForm] = useState({ 
//     nom: "", 
//     prenom: "", 
//     email: "", 
//     password: "", 
//     telephone: "", 
//     ville: "" 
//   });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const { login, register } = useApp();
//   const navigate = useNavigate();

//   function handleChange(e) {
//     setForm(f => ({ ...f, [e.target.name]: e.target.value }));
//     setError("");
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();
//     setLoading(true);
//     setError("");
//     try {
//       if (mode === "login") {
//         await login(form.email, form.password);
//       } else {
//         await register(form);
//       }
//       navigate("/client");
//     } catch (err) {
//       setError(err.response?.data?.message || "Erreur de connexion. Vérifiez vos informations.");
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div style={styles.clientLogin}>
//       <div style={styles.clientLoginBg}></div>
//       <div style={styles.clientLoginCard}>
//         <div style={styles.clientLoginLogo}>
//           <em style={styles.logoEm}>Artisana</em>
//           <small style={styles.logoSmall}>Espace Client</small>
//         </div>

//         <div style={styles.clientLoginTabs}>
//           <button
//             type="button"
//             style={{
//               ...styles.clientLoginTab,
//               ...(mode === "login" ? styles.clientLoginTabActive : {})
//             }}
//             onClick={() => setMode("login")}
//           >
//             Connexion
//           </button>
//           <button
//             type="button"
//             style={{
//               ...styles.clientLoginTab,
//               ...(mode === "register" ? styles.clientLoginTabActive : {})
//             }}
//             onClick={() => setMode("register")}
//           >
//             Inscription
//           </button>
//         </div>

//         <form onSubmit={handleSubmit} style={styles.clientLoginForm}>
//           {mode === "register" && (
//             <div style={styles.clientLoginRow}>
//               <div style={styles.clientLoginField}>
//                 <label style={styles.fieldLabel} htmlFor="prenom">Prénom</label>
//                 <input 
//                   id="prenom"
//                   name="prenom" 
//                   value={form.prenom} 
//                   onChange={handleChange} 
//                   placeholder="Votre prénom" 
//                   required 
//                   style={styles.fieldInput}
//                 />
//               </div>
//               <div style={styles.clientLoginField}>
//                 <label style={styles.fieldLabel} htmlFor="nom">Nom</label>
//                 <input 
//                   id="nom"
//                   name="nom" 
//                   value={form.nom} 
//                   onChange={handleChange} 
//                   placeholder="Votre nom" 
//                   required 
//                   style={styles.fieldInput}
//                 />
//               </div>
//             </div>
//           )}

//           <div style={styles.clientLoginField}>
//             <label style={styles.fieldLabel} htmlFor="email">Email</label>
//             <input 
//               id="email"
//               name="email" 
//               type="email" 
//               value={form.email} 
//               onChange={handleChange} 
//               placeholder="votre@email.com" 
//               required 
//               style={styles.fieldInput}
//             />
//           </div>

//           <div style={styles.clientLoginField}>
//             <label style={styles.fieldLabel} htmlFor="password">Mot de passe</label>
//             <input 
//               id="password"
//               name="password" 
//               type="password" 
//               value={form.password} 
//               onChange={handleChange} 
//               placeholder="••••••••" 
//               required 
//               style={styles.fieldInput}
//             />
//           </div>

//           {mode === "register" && (
//             <>
//               <div style={styles.clientLoginField}>
//                 <label style={styles.fieldLabel} htmlFor="telephone">Téléphone</label>
//                 <input 
//                   id="telephone"
//                   name="telephone" 
//                   value={form.telephone} 
//                   onChange={handleChange} 
//                   placeholder="+212 6 00 00 00 00" 
//                   style={styles.fieldInput}
//                 />
//               </div>
//               <div style={styles.clientLoginField}>
//                 <label style={styles.fieldLabel} htmlFor="ville">Ville</label>
//                 <select 
//                   id="ville"
//                   name="ville" 
//                   value={form.ville} 
//                   onChange={handleChange}
//                   required
//                   style={styles.fieldInput}
//                 >
//                   <option value="">Choisir une ville</option>
//                   {["Casablanca", "Rabat", "Marrakech", "Fès", "Tanger", "Agadir", "Meknès", "Salé"].map(v => (
//                     <option key={v} value={v}>{v}</option>
//                   ))}
//                 </select>
//               </div>
//             </>
//           )}

//           {error && <div style={styles.clientLoginError} role="alert">⚠ {error}</div>}

//           <button 
//             type="submit" 
//             style={{
//               ...styles.clientLoginSubmit,
//               ...(loading ? { opacity: 0.6, cursor: "not-allowed" } : {})
//             }} 
//             disabled={loading}
//           >
//             {loading ? "Chargement..." : mode === "login" ? "Se connecter" : "Créer mon compte"}
//           </button>
//         </form>

//         <div style={styles.clientLoginDivider}>ou</div>

//         <button type="button" style={styles.clientLoginDemo} onClick={() => navigate("/client")}>
//           🎭 Continuer en mode démo
//         </button>

//         <p style={styles.clientLoginBack} onClick={() => navigate("/")}>
//           ← Retour à l'accueil
//         </p>
//       </div>
//     </div>
//   );
// }

// // Tout ton CSS nettoyé et converti en objet JavaScript (Inline Styles)
// const styles = {
//   clientLogin: {
//     minHeight: "100vh",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     position: "relative",
//     backgroundColor: "var(--cream)",
//     padding: "2rem",
//     fontFamily: "sans-serif",
//   },
//   clientLoginBg: {
//     position: "fixed",
//     inset: 0,
//     background: "radial-gradient(ellipse at 30% 50%, rgba(180,100,60,.08) 0%, transparent 60%), radial-gradient(ellipse at 70% 20%, rgba(201,168,76,.06) 0%, transparent 50%)",
//     pointerEvents: "none",
//   },
//   clientLoginCard: {
//     background: "#fff",
//     borderRadius: "20px",
//     padding: "2.5rem",
//     width: "100%",
//     maxWidth: "440px",
//     boxShadow: "0 20px 60px rgba(80,50,30,.12)",
//     position: "relative",
//     zIndex: 1,
//   },
//   clientLoginLogo: {
//     textAlign: "center",
//     marginBottom: "1.5rem",
//   },
//   logoEm: {
//     fontFamily: "'Playfair Display', serif",
//     fontSize: "2rem",
//     color: "var(--clay)",
//     display: "block",
//     fontStyle: "normal",
//   },
//   logoSmall: {
//     fontSize: ".75rem",
//     letterSpacing: ".15em",
//     textTransform: "uppercase",
//     color: "var(--warm-gray)",
//   },
//   clientLoginTabs: {
//     display: "flex",
//     borderRadius: "10px",
//     background: "var(--cream)",
//     padding: "4px",
//     marginBottom: "1.8rem",
//     gap: "4px",
//   },
//   clientLoginTab: {
//     flex: 1,
//     padding: "8px",
//     border: "none",
//     background: "transparent",
//     borderRadius: "8px",
//     fontSize: ".88rem",
//     cursor: "pointer",
//     color: "var(--warm-gray)",
//     transition: "all .2s",
//   },
//   clientLoginTabActive: {
//     background: "var(--clay)",
//     color: "#fff",
//     fontWeight: "600",
//   },
//   clientLoginForm: { 
//     display: "flex", 
//     flexDirection: "column", 
//     gap: "1rem" 
//   },
//   clientLoginRow: { 
//     display: "grid", 
//     gridTemplateColumns: "1fr 1fr", 
//     gap: "12px" 
//   },
//   clientLoginField: { 
//     display: "flex", 
//     flexDirection: "column", 
//     gap: "6px" 
//   },
//   fieldLabel: { 
//     fontSize: ".8rem", 
//     fontWeight: "600", 
//     color: "var(--charcoal)", 
//     letterSpacing: ".04em" 
//   },
//   fieldInput: {
//     padding: "10px 14px",
//     border: "1.5px solid var(--cream-dark)",
//     borderRadius: "10px",
//     fontSize: ".9rem",
//     background: "var(--cream)",
//     outline: "none",
//   },
//   clientLoginError: {
//     background: "#fff0f0",
//     color: "#c0392b",
//     padding: "10px 14px",
//     borderRadius: "8px",
//     fontSize: ".83rem",
//     border: "1px solid #fcc",
//   },
//   clientLoginSubmit: {
//     background: "var(--clay)",
//     color: "#fff",
//     border: "none",
//     borderRadius: "12px",
//     padding: "13px",
//     fontSize: "1rem",
//     fontWeight: "600",
//     cursor: "pointer",
//     marginTop: ".5rem",
//   },
//   clientLoginDivider: {
//     textAlign: "center",
//     color: "var(--warm-gray)",
//     fontSize: ".8rem",
//     margin: "1.2rem 0",
//     position: "relative",
//   },
//   clientLoginDemo: {
//     width: "100%",
//     padding: "11px",
//     border: "1.5px solid var(--cream-dark)",
//     borderRadius: "12px",
//     background: "transparent",
//     fontSize: ".9rem",
//     cursor: "pointer",
//     color: "var(--charcoal)",
//   },
//   clientLoginBack: {
//     textAlign: "center",
//     marginTop: "1.2rem",
//     fontSize: ".83rem",
//     color: "var(--warm-gray)",
//     cursor: "pointer",
//   },
// };
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";

const VILLES = ["Casablanca", "Rabat", "Marrakech", "Fès", "Tanger", "Agadir", "Meknès", "Salé"];

const FEATURES = [
  { icon: "✦", title: "Artisans vérifiés", text: "Des profils contrôlés, des avis réels." },
  { icon: "◈", title: "Devis rapides", text: "Recevez des propositions en quelques heures." },
  { icon: "❖", title: "Suivi en direct", text: "Gardez un œil sur l'avancement de vos projets." },
];

/* Bloc qui se déplie / se replie en douceur */
function Collapse({ open, children }) {
  return (
    <div className={`cl-collapse ${open ? "open" : ""}`} aria-hidden={!open}>
      <div className="cl-collapse-inner">{children}</div>
    </div>
  );
}

export default function ClientLogin() {
  const [mode, setMode] = useState("login"); // login | register
  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    email: "",
    password: "",
    telephone: "",
    ville: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login, register } = useApp();
  const navigate = useNavigate();

  const isLogin = mode === "login";

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setError("");
  }

  function switchMode(m) {
    setMode(m);
    setError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      if (mode === "login") {
        await login(form.email, form.password);
      } else {
        await register(form);
      }
      navigate("/client");
    } catch (err) {
      setError(err.response?.data?.message || "Erreur de connexion. Vérifiez vos informations.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="cl-page">
      <style>{css}</style>

      {/* Fond animé */}
      <div className="cl-bg">
        <span className="cl-blob b1" />
        <span className="cl-blob b2" />
        <span className="cl-blob b3" />
        <div className="cl-grain" />
      </div>

      <div className="cl-shell">
        {/* ============ Panneau marque ============ */}
        <aside className="cl-brand">
          <div className="cl-pattern" />
          <span className="cl-ring r1" />
          <span className="cl-ring r2" />

          <div className="cl-brand-top">
            <span className="cl-brand-name">Artisana</span>
            <span className="cl-brand-tag">Espace Client</span>
          </div>

          {/* Illustration + preuves de confiance */}
          <div className="cl-showcase">
            <div className="cl-art">
              <svg viewBox="0 0 280 190" role="img" aria-label="Lanterne, vase et zellige : l'artisanat marocain">
                <defs>
                  <radialGradient id="clGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#f0d98f" stopOpacity=".55" />
                    <stop offset="100%" stopColor="#f0d98f" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="clLight" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ffe9a8" />
                    <stop offset="100%" stopColor="#e0a94a" />
                  </linearGradient>
                </defs>

                {/* halo */}
                <circle cx="140" cy="100" r="92" fill="url(#clGlow)" className="cl-halo" />
                <ellipse cx="140" cy="176" rx="112" ry="7" fill="rgba(0,0,0,.18)" />

                {/* Vase */}
                <g className="cl-art-vase">
                  <path d="M42 174 C22 152 28 124 48 116 L48 102 H70 L70 116 C90 124 96 152 76 174 Z" fill="rgba(255,255,255,.14)" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
                  <path d="M34 144 H84 M37 158 H81" stroke="#f0d98f" strokeWidth="1.6" />
                  <path d="M40 151 l5 -6 5 6 5 -6 5 6 5 -6 5 6 5 -6 5 6" fill="none" stroke="#fff" strokeWidth="1.2" opacity=".8" />
                  <rect x="46" y="96" width="26" height="7" rx="3" fill="#f0d98f" />
                </g>

                {/* Lanterne */}
                <g className="cl-art-lantern">
                  <circle cx="140" cy="16" r="6" fill="none" stroke="#f0d98f" strokeWidth="2" />
                  <path d="M140 22 V30" stroke="#f0d98f" strokeWidth="2" />
                  <path d="M116 46 Q140 22 164 46 Z" fill="#f0d98f" />
                  <path d="M119 46 H161 L170 134 H110 Z" fill="rgba(255,255,255,.12)" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
                  <path className="cl-flame" d="M127 64 Q140 50 153 64 V112 H127 Z" fill="url(#clLight)" />
                  <path d="M140 54 V112 M127 88 H153" stroke="rgba(150,80,31,.55)" strokeWidth="1.4" />
                  <path d="M104 134 H176 L166 154 H114 Z" fill="#f0d98f" />
                  <path d="M140 154 V170" stroke="#f0d98f" strokeWidth="2" />
                  <circle cx="140" cy="172" r="3.5" fill="#f0d98f" />
                </g>

                {/* Zellige (étoile à 8 branches) */}
                <g className="cl-art-tile" transform="translate(190 104)">
                  <g className="cl-tile-spin">
                    <rect x="2" y="2" width="60" height="60" rx="8" fill="rgba(255,255,255,.12)" stroke="#fff" strokeWidth="1.6" />
                    <path d="M32 8l5 12 12-5-5 12 12 5-12 5 5 12-12-5-5 12-5-12-12 5 5-12-12-5 12-5-5-12 12 5z" fill="#f0d98f" opacity=".95" />
                    <circle cx="32" cy="32" r="5" fill="#8a4524" />
                  </g>
                </g>

                {/* Étoiles */}
                <g fill="#fff" className="cl-twinkle">
                  <circle cx="30" cy="40" r="2" />
                  <circle cx="246" cy="52" r="2.4" />
                  <circle cx="214" cy="24" r="1.6" />
                  <circle cx="82" cy="22" r="1.8" />
                </g>
              </svg>

              <span className="cl-chip c1"><b>✓</b> Artisan vérifié</span>
              <span className="cl-chip c2"><b>4,9 ★</b> Avis clients</span>
            </div>

            <div className="cl-stats">
              <div><strong>500+</strong><small>Artisans</small></div>
              <div><strong>12</strong><small>Villes</small></div>
              <div><strong>98%</strong><small>Satisfaits</small></div>
            </div>
          </div>

          <div className="cl-brand-body">
            <h2>
              L'artisanat marocain,
              <br />
              <em>à portée de main.</em>
            </h2>

            <ul>
              {FEATURES.map((f, i) => (
                <li key={f.title} style={{ "--i": i }}>
                  <span className="cl-feat-icon">{f.icon}</span>
                  <div>
                    <strong>{f.title}</strong>
                    <small>{f.text}</small>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* ============ Panneau formulaire ============ */}
        <main className="cl-panel">
          <div className="cl-mobile-logo">
            <span className="cl-brand-name dark">Artisana</span>
          </div>

          {/* key={mode} relance l'animation à chaque changement d'onglet */}
          <header className="cl-head" key={mode}>
            <h1>{isLogin ? "Bon retour 👋" : "Créer un compte"}</h1>
            <p>
              {isLogin
                ? "Connectez-vous pour accéder à votre espace."
                : "Rejoignez Artisana en quelques secondes."}
            </p>
          </header>

          <div className="cl-tabs" role="tablist">
            <span className="cl-tab-pill" style={{ transform: isLogin ? "translateX(0)" : "translateX(100%)" }} />
            <button type="button" role="tab" aria-selected={isLogin} className={`cl-tab ${isLogin ? "active" : ""}`} onClick={() => switchMode("login")}>
              Connexion
            </button>
            <button type="button" role="tab" aria-selected={!isLogin} className={`cl-tab ${!isLogin ? "active" : ""}`} onClick={() => switchMode("register")}>
              Inscription
            </button>
          </div>

          <form onSubmit={handleSubmit} className="cl-form">
            <Collapse open={!isLogin}>
              <div className="cl-row">
                <div className="cl-field">
                  <label htmlFor="prenom">Prénom</label>
                  <input id="prenom" name="prenom" value={form.prenom} onChange={handleChange} placeholder="Votre prénom" required={!isLogin} tabIndex={isLogin ? -1 : 0} />
                  <i className="cl-bar" />
                </div>
                <div className="cl-field">
                  <label htmlFor="nom">Nom</label>
                  <input id="nom" name="nom" value={form.nom} onChange={handleChange} placeholder="Votre nom" required={!isLogin} tabIndex={isLogin ? -1 : 0} />
                  <i className="cl-bar" />
                </div>
              </div>
            </Collapse>

            <div className="cl-field cl-stagger" style={{ "--i": 0 }}>
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="votre@email.com" required />
              <i className="cl-bar" />
            </div>

            <div className="cl-field cl-stagger" style={{ "--i": 1 }}>
              <label htmlFor="password">Mot de passe</label>
              <div className="cl-pass">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  className="cl-eye"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                >
                  {showPassword ? "Masquer" : "Voir"}
                </button>
              </div>
              <i className="cl-bar" />
            </div>

            <Collapse open={!isLogin}>
              <div className="cl-row">
                <div className="cl-field">
                  <label htmlFor="telephone">Téléphone</label>
                  <input id="telephone" name="telephone" value={form.telephone} onChange={handleChange} placeholder="+212 6 00 00 00 00" tabIndex={isLogin ? -1 : 0} />
                  <i className="cl-bar" />
                </div>
                <div className="cl-field">
                  <label htmlFor="ville">Ville</label>
                  <select id="ville" name="ville" value={form.ville} onChange={handleChange} required={!isLogin} tabIndex={isLogin ? -1 : 0}>
                    <option value="">Choisir…</option>
                    {VILLES.map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                  <i className="cl-bar" />
                </div>
              </div>
            </Collapse>

            {error && (
              <div className="cl-error" role="alert">
                <span>⚠</span> {error}
              </div>
            )}

            <button type="submit" className="cl-submit cl-stagger" style={{ "--i": 2 }} disabled={loading}>
              <span className="cl-shine" />
              {loading && <span className="cl-spinner" />}
              <span className="cl-submit-label">
                {loading ? "Chargement..." : isLogin ? "Se connecter" : "Créer mon compte"}
              </span>
              {!loading && <span className="cl-arrow">→</span>}
            </button>
          </form>

          <div className="cl-divider"><span>ou</span></div>

          {/* <button type="button" className="cl-demo" onClick={() => navigate("/client")}>
            <span className="cl-demo-emoji">🎭</span> Continuer en mode démo
          </button> */}

          <button type="button" className="cl-back" onClick={() => navigate("/")}>
            <span>←</span> Retour à l'accueil
          </button>
        </main>
      </div>
    </div>
  );
}

const css = `
.cl-page {
  min-height: 100vh;
  display: flex; align-items: center; justify-content: center;
  position: relative; overflow: hidden;
  background: var(--cream);
  padding: 2rem 1rem;
  font-family: 'Inter', system-ui, sans-serif;
}
.cl-page *, .cl-page *::before, .cl-page *::after { box-sizing: border-box; }

/* ================= Fond animé ================= */
.cl-bg { position: fixed; inset: 0; pointer-events: none; overflow: hidden; }
.cl-blob {
  position: absolute; border-radius: 50%; filter: blur(70px); opacity: .55;
  will-change: transform;
}
.cl-blob.b1 { width: 460px; height: 460px; left: -120px; top: -100px; background: rgba(180,100,60,.35); animation: cl-float1 18s ease-in-out infinite; }
.cl-blob.b2 { width: 380px; height: 380px; right: -100px; top: 25%; background: rgba(201,168,76,.32); animation: cl-float2 22s ease-in-out infinite; }
.cl-blob.b3 { width: 340px; height: 340px; left: 35%; bottom: -160px; background: rgba(180,100,60,.22); animation: cl-float3 20s ease-in-out infinite; }
@keyframes cl-float1 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(90px,70px) scale(1.15); } }
@keyframes cl-float2 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-80px,60px) scale(.9); } }
@keyframes cl-float3 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(60px,-80px) scale(1.2); } }
.cl-grain {
  position: absolute; inset: 0; opacity: .5;
  background-image: radial-gradient(rgba(80,50,30,.05) 1px, transparent 1px);
  background-size: 22px 22px;
}

/* ================= Carte ================= */
.cl-shell {
  position: relative; z-index: 1;
  display: grid; grid-template-columns: 1fr 1.1fr;
  width: 100%; max-width: 960px;
  background: rgba(255,255,255,.92);
  backdrop-filter: blur(14px);
  border: 1px solid rgba(255,255,255,.7);
  border-radius: 30px; overflow: hidden;
  box-shadow: 0 40px 90px rgba(80,50,30,.16), 0 2px 8px rgba(80,50,30,.06);
  animation: cl-card-in .8s cubic-bezier(.2,.8,.2,1) both;
}
@keyframes cl-card-in {
  from { opacity: 0; transform: translateY(40px) scale(.96); filter: blur(8px); }
  to   { opacity: 1; transform: none; filter: blur(0); }
}

/* ================= Panneau marque ================= */
.cl-brand {
  position: relative; overflow: hidden;
  display: flex; flex-direction: column; justify-content: space-between;
  padding: 2.6rem 2.4rem; color: #fff;
  background: linear-gradient(155deg, var(--clay) 0%, #8a4524 100%);
}
/* motif géométrique (étoile à 8 branches) qui dérive lentement */
.cl-pattern {
  position: absolute; inset: -60px; opacity: .13;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'%3E%3Cpath d='M32 4l6 14 14-6-6 14 14 6-14 6 6 14-14-6-6 14-6-14-14 6 6-14-14-6 14-6-6-14 14 6z' fill='none' stroke='white' stroke-width='1.2'/%3E%3C/svg%3E");
  background-size: 64px 64px;
  animation: cl-drift 40s linear infinite;
}
@keyframes cl-drift { to { background-position: 64px 64px; } }

.cl-ring { position: absolute; border-radius: 50%; border: 1.5px solid rgba(255,255,255,.22); }
.cl-ring.r1 { width: 300px; height: 300px; right: -110px; bottom: -110px; animation: cl-pulse 6s ease-in-out infinite; }
.cl-ring.r2 { width: 200px; height: 200px; right: -60px; bottom: -60px; border-color: rgba(230,200,115,.45); animation: cl-pulse 6s ease-in-out 1.2s infinite; }
@keyframes cl-pulse { 0%,100% { transform: scale(1); opacity: .9; } 50% { transform: scale(1.12); opacity: .4; } }

.cl-brand-top, .cl-brand-body { position: relative; z-index: 1; }
.cl-brand-top { animation: cl-fade-down .8s .2s both; }
.cl-brand-name {
  display: block; font-family: 'Playfair Display', serif;
  font-size: 2.1rem; font-style: normal; line-height: 1.1;
  background: linear-gradient(110deg, #fff 30%, #f0d98f 50%, #fff 70%);
  background-size: 250% 100%;
  -webkit-background-clip: text; background-clip: text; color: transparent;
  animation: cl-shimmer 5s linear infinite;
}
.cl-brand-name.dark {
  background: linear-gradient(110deg, var(--clay) 30%, #c9a84c 50%, var(--clay) 70%);
  background-size: 250% 100%;
  -webkit-background-clip: text; background-clip: text;
}
@keyframes cl-shimmer { to { background-position: -250% 0; } }
.cl-brand-tag { font-size: .72rem; letter-spacing: .2em; text-transform: uppercase; opacity: .8; }

.cl-brand-body h2 {
  font-family: 'Playfair Display', serif; font-weight: 600;
  font-size: 1.75rem; line-height: 1.3; margin: 0 0 1.6rem;
  animation: cl-fade-up .8s .35s both;
}
.cl-brand-body h2 em { font-style: italic; color: #f0d98f; }

.cl-brand-body ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 1rem; }
.cl-brand-body li {
  display: flex; gap: 14px; align-items: center;
  padding: 12px 14px; border-radius: 16px;
  background: rgba(255,255,255,.1); border: 1px solid rgba(255,255,255,.14);
  backdrop-filter: blur(6px);
  opacity: 0; animation: cl-slide-in .7s calc(.55s + var(--i) * .15s) cubic-bezier(.2,.8,.2,1) forwards;
  transition: transform .3s, background .3s;
}

.cl-brand-body li:hover { transform: translateX(6px); background: rgba(255,255,255,.18); }
.cl-feat-icon {
  flex: none; width: 38px; height: 38px; border-radius: 12px;
  display: grid; place-items: center; font-size: 1rem; color: #f0d98f;
  background: rgba(255,255,255,.14);
}
.cl-brand-body li strong { display: block; font-size: .92rem; font-weight: 600; }
.cl-brand-body li small { display: block; font-size: .76rem; opacity: .8; margin-top: 2px; }

/* ---- Illustration + stats ---- */
.cl-showcase { position: relative; z-index: 1; margin: 1.4rem 0 1.2rem; animation: cl-fade-up .8s .3s both; }
.cl-art { position: relative; }
.cl-art svg { width: 100%; height: auto; max-height: 190px; display: block; overflow: visible; }
.cl-halo { animation: cl-pulse 5s ease-in-out infinite; transform-origin: 140px 100px; }
.cl-art-lantern { animation: cl-sway 5s ease-in-out infinite; transform-origin: 140px 16px; }
.cl-art-vase { animation: cl-bob 6s ease-in-out infinite; }
.cl-art-tile { }
.cl-tile-spin { animation: cl-rotate 24s linear infinite; transform-origin: 32px 32px; transform-box: fill-box; }
.cl-flame { animation: cl-flicker 2.4s ease-in-out infinite; }
.cl-twinkle circle { animation: cl-twinkle 3s ease-in-out infinite; }
.cl-twinkle circle:nth-child(2) { animation-delay: .7s; }
.cl-twinkle circle:nth-child(3) { animation-delay: 1.4s; }
.cl-twinkle circle:nth-child(4) { animation-delay: 2s; }
@keyframes cl-sway { 0%,100% { transform: rotate(-3deg); } 50% { transform: rotate(3deg); } }
@keyframes cl-bob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
@keyframes cl-rotate { to { transform: rotate(360deg); } }
@keyframes cl-flicker { 0%,100% { opacity: 1; } 40% { opacity: .78; } 60% { opacity: .95; } 80% { opacity: .82; } }
@keyframes cl-twinkle { 0%,100% { opacity: .25; } 50% { opacity: 1; } }

.cl-chip {
  position: absolute; display: inline-flex; align-items: center; gap: 6px;
  padding: 6px 12px; border-radius: 999px; font-size: .72rem; font-weight: 500;
  color: var(--charcoal); background: rgba(255,255,255,.95);
  box-shadow: 0 8px 20px rgba(60,30,10,.25);
}
.cl-chip b { color: var(--clay); font-weight: 700; }
.cl-chip.c1 { top: 6px; right: 0; animation: cl-bob 5s ease-in-out infinite; }
.cl-chip.c2 { bottom: 14px; left: 0; animation: cl-bob 6s ease-in-out 1s infinite; }

.cl-stats {
  display: grid; grid-template-columns: repeat(3, 1fr); margin-top: 1rem;
  border-radius: 16px; background: rgba(255,255,255,.1); border: 1px solid rgba(255,255,255,.16);
  backdrop-filter: blur(6px);
}
.cl-stats > div { text-align: center; padding: 10px 4px; }
.cl-stats > div + div { border-left: 1px solid rgba(255,255,255,.16); }
.cl-stats strong { display: block; font-family: 'Playfair Display', serif; font-size: 1.25rem; color: #f0d98f; }
.cl-stats small { font-size: .68rem; letter-spacing: .08em; text-transform: uppercase; opacity: .8; }

/* ================= Panneau formulaire ================= */
.cl-panel { padding: 2.6rem 2.6rem 2rem; display: flex; flex-direction: column; }
.cl-mobile-logo { display: none; text-align: center; margin-bottom: 1rem; }

.cl-head { animation: cl-fade-up .5s both; }
.cl-head h1 { font-family: 'Playfair Display', serif; font-size: 1.8rem; color: var(--charcoal); margin: 0 0 .3rem; }
.cl-head p { margin: 0 0 1.5rem; color: var(--warm-gray); font-size: .9rem; }

/* Onglets */
.cl-tabs {
  position: relative; display: grid; grid-template-columns: 1fr 1fr;
  background: var(--cream); border-radius: 14px; padding: 4px; margin-bottom: 1.4rem;
}
.cl-tab-pill {
  position: absolute; top: 4px; left: 4px; bottom: 4px; width: calc(50% - 4px);
  background: linear-gradient(135deg, var(--clay), #a05530);
  border-radius: 11px; box-shadow: 0 6px 16px rgba(180,100,60,.38);
  transition: transform .45s cubic-bezier(.34,1.56,.64,1);
}
.cl-tab {
  position: relative; z-index: 1; padding: 10px; border: none; background: transparent;
  cursor: pointer; font-size: .88rem; font-family: inherit;
  color: var(--warm-gray); border-radius: 11px; transition: color .3s;
}
.cl-tab:hover:not(.active) { color: var(--clay); }
.cl-tab.active { color: #fff; font-weight: 600; }

/* Formulaire */
.cl-form { display: flex; flex-direction: column; }
.cl-stagger { opacity: 0; animation: cl-fade-up .6s calc(.45s + var(--i) * .1s) cubic-bezier(.2,.8,.2,1) forwards; }

.cl-collapse { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows .5s cubic-bezier(.4,0,.2,1), opacity .4s; }
.cl-collapse.open { grid-template-rows: 1fr; opacity: 1; }
.cl-collapse-inner { overflow: hidden; min-height: 0; }
.cl-collapse-inner > .cl-row { padding: 2px 2px 1rem; }

.cl-form > .cl-field, .cl-form > .cl-error { margin-bottom: 1rem; }
.cl-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }

.cl-field { position: relative; display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.cl-field label {
  font-size: .74rem; font-weight: 600; color: var(--charcoal);
  letter-spacing: .06em; text-transform: uppercase; transition: color .25s;
}
.cl-field:focus-within label { color: var(--clay); }

.cl-field input, .cl-field select {
  width: 100%; padding: 13px 15px; font-size: .92rem; font-family: inherit;
  color: var(--charcoal); background: var(--cream);
  border: 1.5px solid transparent; border-radius: 13px; outline: none;
  transition: border-color .25s, box-shadow .25s, background .25s, transform .25s;
}
.cl-field input::placeholder { color: var(--warm-gray); opacity: .55; }
.cl-field input:hover, .cl-field select:hover { border-color: var(--cream-dark); }
.cl-field input:focus, .cl-field select:focus {
  background: #fff; border-color: var(--clay);
  box-shadow: 0 0 0 4px rgba(180,100,60,.13), 0 8px 20px rgba(180,100,60,.1);
  transform: translateY(-1px);
}
/* barre dorée qui se déploie sous le champ actif */
.cl-bar {
  position: absolute; left: 14px; right: 14px; bottom: 0; height: 2px; border-radius: 2px;
  background: linear-gradient(90deg, var(--clay), #c9a84c);
  transform: scaleX(0); transform-origin: left; transition: transform .4s cubic-bezier(.2,.8,.2,1);
}
.cl-field:focus-within .cl-bar { transform: scaleX(1); }

.cl-pass { position: relative; }
.cl-pass input { padding-right: 76px; }
.cl-eye {
  position: absolute; right: 8px; top: 50%; transform: translateY(-50%);
  border: none; background: transparent; cursor: pointer; font-family: inherit;
  font-size: .76rem; font-weight: 600; color: var(--clay);
  padding: 6px 10px; border-radius: 9px; transition: background .2s;
}
.cl-eye:hover { background: rgba(180,100,60,.12); }

.cl-error {
  display: flex; gap: 8px; align-items: flex-start;
  background: #fff0f0; color: #c0392b; border: 1px solid #fcc;
  padding: 11px 14px; border-radius: 12px; font-size: .83rem;
  animation: cl-shake .5s both;
}

/* Bouton principal */
.cl-submit {
  position: relative; overflow: hidden;
  display: flex; align-items: center; justify-content: center; gap: 10px;
  padding: 15px; font-size: 1rem; font-weight: 600; font-family: inherit; color: #fff;
  background: linear-gradient(135deg, var(--clay), #96501f);
  border: none; border-radius: 15px; cursor: pointer;
  box-shadow: 0 10px 24px rgba(180,100,60,.35);
  transition: transform .2s, box-shadow .3s, opacity .2s;
}
.cl-submit:hover:not(:disabled) { transform: translateY(-3px); box-shadow: 0 16px 32px rgba(180,100,60,.45); }
.cl-submit:active:not(:disabled) { transform: translateY(0) scale(.98); }
.cl-submit:disabled { opacity: .7; cursor: not-allowed; }
.cl-shine {
  position: absolute; top: 0; left: -80%; width: 50%; height: 100%;
  background: linear-gradient(100deg, transparent, rgba(255,255,255,.4), transparent);
  transform: skewX(-20deg);
}
.cl-submit:hover:not(:disabled) .cl-shine { animation: cl-sweep .9s ease; }
@keyframes cl-sweep { to { left: 140%; } }
.cl-arrow { display: inline-block; transition: transform .3s; }
.cl-submit:hover:not(:disabled) .cl-arrow { transform: translateX(6px); }
.cl-submit-label, .cl-arrow, .cl-spinner { position: relative; }
.cl-spinner {
  width: 17px; height: 17px; border-radius: 50%;
  border: 2px solid rgba(255,255,255,.4); border-top-color: #fff;
  animation: cl-spin .7s linear infinite;
}

/* Séparateur + boutons secondaires */
.cl-divider { display: flex; align-items: center; gap: 12px; margin: 1.3rem 0; color: var(--warm-gray); font-size: .78rem; }
.cl-divider::before, .cl-divider::after { content: ""; flex: 1; height: 1px; background: linear-gradient(90deg, transparent, var(--cream-dark), transparent); }

.cl-demo {
  width: 100%; padding: 13px; font-size: .9rem; font-family: inherit;
  color: var(--charcoal); background: transparent;
  border: 1.5px dashed var(--cream-dark); border-radius: 15px; cursor: pointer;
  transition: background .25s, border-color .25s, transform .2s, color .25s;
}
.cl-demo:hover { background: var(--cream); border-color: var(--clay); border-style: solid; color: var(--clay); transform: translateY(-2px); }
.cl-demo-emoji { display: inline-block; transition: transform .4s; }
.cl-demo:hover .cl-demo-emoji { transform: rotate(-18deg) scale(1.25); }

.cl-back {
  margin: 1.2rem auto 0; border: none; background: none; cursor: pointer;
  font-size: .83rem; font-family: inherit; color: var(--warm-gray); transition: color .25s;
}
.cl-back span { display: inline-block; transition: transform .3s; }
.cl-back:hover { color: var(--clay); }
.cl-back:hover span { transform: translateX(-5px); }

/* ================= Keyframes communes ================= */
@keyframes cl-fade-up { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
@keyframes cl-fade-down { from { opacity: 0; transform: translateY(-14px); } to { opacity: 1; transform: none; } }
@keyframes cl-slide-in { from { opacity: 0; transform: translateX(-26px); } to { opacity: 1; transform: none; } }
@keyframes cl-shake { 0% { opacity: 0; transform: translateY(-8px); } 30% { transform: translateX(-6px); opacity: 1; } 50% { transform: translateX(5px); } 70% { transform: translateX(-3px); } 100% { transform: none; opacity: 1; } }
@keyframes cl-spin { to { transform: rotate(360deg); } }

/* ================= Responsive ================= */
@media (max-width: 780px) {
  .cl-shell { grid-template-columns: 1fr; max-width: 460px; border-radius: 24px; }
  .cl-brand { display: none; }
  .cl-mobile-logo { display: block; }
  .cl-panel { padding: 2rem 1.5rem; }
}
@media (max-width: 420px) { .cl-row { grid-template-columns: 1fr; } }

@media (prefers-reduced-motion: reduce) {
  .cl-page *, .cl-page *::before, .cl-page *::after {
    animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important;
  }
  .cl-stagger, .cl-brand-body li { opacity: 1; }
}
`;