// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const styles = {
//   colors: {
//     sand: "#fcf6f0",
//     terracotta: "#c56d3f",
//     terracottaDark: "#a65a32",
//     charcoal: "#1a1a1a",
//     muted: "#8a8478",
//     border: "#e8e4e1",
//     white: "#ffffff",
//   },
//   page: {
//     minHeight: "100vh",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     background: "#fcf6f0",
//     padding: "2rem 1rem",
//     fontFamily: "'DM Sans', sans-serif",
//     position: "relative",
//   },
//   card: {
//     width: "100%",
//     maxWidth: "420px",
//     background: "#ffffff",
//     borderRadius: "32px",
//     boxShadow: "0 20px 50px rgba(197, 109, 63, 0.05)",
//     overflow: "hidden",
//     padding: "3rem 2.5rem",
//     border: "1px solid #f0ece8",
//   },
//   logoArea: {
//     textAlign: "center",
//     marginBottom: "2rem",
//   },
//   logoCircle: {
//     width: "60px",
//     height: "60px",
//     borderRadius: "50%",
//     background: "#fcf6f0",
//     border: "1px solid #c56d3f",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     margin: "0 auto 1.5rem",
//     color: "#c56d3f",
//     fontSize: "10px",
//     fontWeight: "bold",
//     letterSpacing: "1px",
//   },
//   title: {
//     fontFamily: "Georgia, serif",
//     fontSize: "1.8rem",
//     color: "#1a1a1a",
//     margin: "0 0 0.5rem 0",
//     textAlign: "center",
//   },
//   subtitle: {
//     fontSize: "14px",
//     color: "#8a8478",
//     textAlign: "center",
//     marginBottom: "2.5rem",
//   },
//   field: {
//     marginBottom: "1.2rem",
//   },
//   label: {
//     display: "block",
//     marginBottom: "8px",
//     fontSize: "12px",
//     fontWeight: "600",
//     textTransform: "uppercase",
//     letterSpacing: "0.05em",
//     color: "#1a1a1a",
//   },
//   input: {
//     width: "100%",
//     padding: "14px 16px",
//     borderRadius: "12px",
//     border: "1.5px solid #e8e4e1",
//     background: "#fcf6f0",
//     fontSize: "14px",
//     color: "#1a1a1a",
//     outline: "none",
//     transition: "all 0.2s ease",
//     boxSizing: "border-box",
//   },
//   button: {
//     width: "100%",
//     marginTop: "1.5rem",
//     padding: "16px",
//     border: "none",
//     borderRadius: "50px",
//     background: "#c56d3f",
//     color: "#ffffff",
//     fontSize: "14px",
//     fontWeight: "600",
//     textTransform: "uppercase",
//     letterSpacing: "0.05em",
//     cursor: "pointer",
//     transition: "all 0.3s ease",
//     boxShadow: "0 8px 16px rgba(197, 109, 63, 0.2)",
//   },
//   footerText: {
//     marginTop: "2.5rem",
//     textAlign: "center",
//     fontSize: "11px",
//     color: "#b0aba3",
//     textTransform: "uppercase",
//     letterSpacing: "1px",
//   },
//   error: {
//     color: "#d9534f",
//     background: "#fdf7f7",
//     padding: "10px",
//     borderRadius: "8px",
//     fontSize: "13px",
//     marginBottom: "1.5rem",
//     textAlign: "center",
//     border: "1px solid #f5ecec"
//   }
// };

// export default function LoginAdmin() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError("");
//     try {
//       // Modifié pour matcher la route globale login
//       const res = await axios.post("http://localhost:8000/api/auth-artisan/login", { email, password });
      
//       if (res.data.user.role !== "ADMIN") {
//         setError("Accès refusé. Vous n'êtes pas un administrateur.");
//         return;
//       }

//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("user", JSON.stringify(res.data.user));
//       navigate("/admin/dashboard"); // L'URL d'administration de ton router
//     } catch (err) {
//       setError(err.response?.data?.message || "Identifiants incorrects.");
//     }
//   };

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&display=swap');
//         .admin-input:focus {
//           border-color: #c56d3f !important;
//           background: #ffffff !important;
//           box-shadow: 0 0 0 4px rgba(197, 109, 63, 0.1) !important;
//         }
//         .admin-button:hover {
//           background-color: #a65a32 !important;
//           transform: translateY(-2px);
//           box-shadow: 0 10px 20px rgba(197, 109, 63, 0.3) !important;
//         }
//         .admin-button:active {
//           transform: translateY(0);
//         }
//       `}</style>

//       <div style={styles.page}>
//         <div style={styles.card}>
//           <div style={styles.logoArea}>
//             <div style={styles.logoCircle}>LOGO</div>
//             <h1 style={styles.title}>Espace Admin</h1>
//             <p style={styles.subtitle}>Gestion de l'artisanat marocain</p>
//           </div>

//           {error && <div style={styles.error}>{error}</div>}

//           <form onSubmit={handleLogin}>
//             <div style={styles.field}>
//               <label style={styles.label}>Identifiant Email</label>
//               <input
//                 type="email"
//                 placeholder="admin@artisanat.ma"
//                 className="admin-input"
//                 style={styles.input}
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 required
//               />
//             </div>

//             <div style={styles.field}>
//               <label style={styles.label}>Mot de passe</label>
//               <input
//                 type="password"
//                 placeholder="••••••••"
//                 className="admin-input"
//                 style={styles.input}
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 required
//               />
//             </div>

//             <button type="submit" className="admin-button" style={styles.button}>
//               Se connecter
//             </button>
//           </form>

//           <div style={styles.footerText}>
//             L'Héritage Artisanal Marocain
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const FEATURES = [
  { icon: "✅", title: "Valider les artisans", text: "Contrôlez chaque nouvelle inscription." },
  { icon: "🏺", title: "Modérer les produits", text: "Gardez un catalogue de qualité." },
  { icon: "📊", title: "Suivre l'activité", text: "Une vue claire sur toute la plateforme." },
];

export default function LoginAdmin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [capsLock, setCapsLock] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      // Modifié pour matcher la route globale login
      const res = await axios.post("http://localhost:8000/api/auth-artisan/login", { email, password });

      if (res.data.user.role !== "ADMIN") {
        setError("Accès refusé. Vous n'êtes pas un administrateur.");
        return;
      }

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/admin/dashboard"); // L'URL d'administration de ton router
    } catch (err) {
      setError(err.response?.data?.message || "Identifiants incorrects.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ad-page">
      <style>{css}</style>

      <div className="ad-bg">
        <span className="ad-blob b1" />
        <span className="ad-blob b2" />
        <span className="ad-blob b3" />
        <div className="ad-grain" />
      </div>

      <div className="ad-shell">
        {/* ============ Panneau marque ============ */}
        <aside className="ad-brand">
          <div className="ad-pattern" />
          <span className="ad-ring r1" />
          <span className="ad-ring r2" />

          <div className="ad-brand-top">
            <div className="ad-logo">
              <span>LOGO</span>
            </div>
            <p className="ad-eyebrow">L'HÉRITAGE ARTISANAL MAROCAIN</p>
          </div>

          {/* Illustration : tableau de bord */}
          <div className="ad-showcase">
            <div className="ad-art">
              <svg viewBox="0 0 280 190" role="img" aria-label="Un tableau de bord protégé par un bouclier">
                <defs>
                  <radialGradient id="adGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#f0d98f" stopOpacity=".5" />
                    <stop offset="100%" stopColor="#f0d98f" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <circle cx="140" cy="100" r="96" fill="url(#adGlow)" className="ad-halo" />
                <ellipse cx="140" cy="180" rx="112" ry="6" fill="rgba(0,0,0,.18)" />

                {/* Fenêtre du tableau de bord */}
                <g className="ad-window">
                  <rect x="40" y="26" width="200" height="136" rx="12" fill="rgba(255,255,255,.14)" stroke="#fff" strokeWidth="1.6" />
                  <path d="M40 38 a12 12 0 0 1 12 -12 H228 a12 12 0 0 1 12 12 V48 H40 Z" fill="rgba(255,255,255,.18)" />
                  <circle cx="54" cy="37" r="3" fill="#f0d98f" />
                  <circle cx="65" cy="37" r="3" fill="#fff" opacity=".8" />
                  <circle cx="76" cy="37" r="3" fill="#fff" opacity=".5" />

                  {/* Axe */}
                  <path d="M54 148 H226" stroke="#fff" strokeWidth="1.2" opacity=".55" />

                  {/* Barres */}
                  <rect className="ad-bar" style={{ "--d": "0s" }} x="58" y="120" width="14" height="28" rx="3" fill="#f0d98f" />
                  <rect className="ad-bar" style={{ "--d": ".25s" }} x="80" y="100" width="14" height="48" rx="3" fill="#fff" opacity=".9" />
                  <rect className="ad-bar" style={{ "--d": ".5s" }} x="102" y="112" width="14" height="36" rx="3" fill="#f0d98f" />
                  <rect className="ad-bar" style={{ "--d": ".75s" }} x="124" y="82" width="14" height="66" rx="3" fill="#fff" opacity=".9" />

                  {/* Courbe */}
                  <path className="ad-line" d="M152 112 L170 96 L188 104 L208 72 L228 80" fill="none" stroke="#f0d98f" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                  <circle className="ad-dot" cx="208" cy="72" r="4" fill="#fff" stroke="#f0d98f" strokeWidth="2" />
                </g>

                {/* Bouclier de sécurité */}
                <g transform="translate(206 112)">
                  <g className="ad-shield">
                    <path d="M24 0 L48 9 V30 C48 46 38 56 24 62 C10 56 0 46 0 30 V9 Z" fill="#f0d98f" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
                    <path d="M13 30 L21 38 L36 22" fill="none" stroke="#8a4524" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                </g>

                <g fill="#fff" className="ad-twinkle">
                  <circle cx="22" cy="58" r="2" />
                  <circle cx="262" cy="46" r="2.2" />
                  <circle cx="30" cy="150" r="1.7" />
                  <circle cx="148" cy="12" r="1.8" />
                </g>
              </svg>

              <span className="ad-chip c1"><b>🔒</b> Accès sécurisé</span>
              <span className="ad-chip c2"><b>✓</b> Réservé aux administrateurs</span>
            </div>
          </div>

          <ul className="ad-features">
            {FEATURES.map((f, i) => (
              <li key={f.title} style={{ "--i": i }}>
                <span className="ad-feat-icon">{f.icon}</span>
                <div>
                  <strong>{f.title}</strong>
                  <small>{f.text}</small>
                </div>
              </li>
            ))}
          </ul>
        </aside>

        {/* ============ Panneau formulaire ============ */}
        <main className="ad-panel">
          <div className="ad-mobile-head">
            <div className="ad-logo dark">
              <span>LOGO</span>
            </div>
          </div>

          <header className="ad-head">
            <span className="ad-badge">🔒 Zone réservée</span>
            <h1>Espace Admin</h1>
            <p>Gestion de l'artisanat marocain</p>
          </header>

          {error && (
            <div className="ad-error" role="alert">
              <span>⚠</span> {error}
            </div>
          )}

          <form className="ad-form" onSubmit={handleLogin}>
            <div className="ad-field" style={{ "--i": 0 }}>
              <label htmlFor="email">Identifiant Email</label>
              <input
                id="email"
                type="email"
                placeholder="admin@artisanat.ma"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="ad-field" style={{ "--i": 1 }}>
              <label htmlFor="password">Mot de passe</label>
              <div className="ad-pass">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyUp={(e) => setCapsLock(e.getModifierState && e.getModifierState("CapsLock"))}
                  onBlur={() => setCapsLock(false)}
                  required
                />
                <button
                  type="button"
                  className="ad-eye"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                >
                  {showPassword ? "Masquer" : "Voir"}
                </button>
              </div>
              {capsLock && <small className="ad-caps">⇪ Verr. Maj activée</small>}
            </div>

            <button type="submit" className="ad-submit" style={{ "--i": 2 }} disabled={loading}>
              <span className="ad-shine" />
              {loading && <span className="ad-spinner" />}
              <span className="ad-submit-label">{loading ? "Connexion..." : "Se connecter"}</span>
              {!loading && <span className="ad-arrow">→</span>}
            </button>
          </form>

          <p className="ad-footer">L'Héritage Artisanal Marocain</p>
        </main>
      </div>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&display=swap');

.ad-page {
  min-height: 100vh;
  display: flex; align-items: center; justify-content: center;
  position: relative; overflow: hidden;
  padding: 2rem 1rem;
  background: #fcf6f0;
  font-family: 'DM Sans', system-ui, sans-serif;
}
.ad-page *, .ad-page *::before, .ad-page *::after { box-sizing: border-box; }

/* ================= Fond animé ================= */
.ad-bg { position: fixed; inset: 0; pointer-events: none; overflow: hidden; }
.ad-blob { position: absolute; border-radius: 50%; filter: blur(70px); opacity: .55; will-change: transform; }
.ad-blob.b1 { width: 460px; height: 460px; left: -120px; top: -100px; background: rgba(197,109,63,.33); animation: ad-float1 18s ease-in-out infinite; }
.ad-blob.b2 { width: 380px; height: 380px; right: -100px; top: 25%; background: rgba(201,168,76,.3); animation: ad-float2 22s ease-in-out infinite; }
.ad-blob.b3 { width: 340px; height: 340px; left: 35%; bottom: -160px; background: rgba(197,109,63,.2); animation: ad-float3 20s ease-in-out infinite; }
.ad-grain { position: absolute; inset: 0; opacity: .5; background-image: radial-gradient(rgba(80,50,30,.05) 1px, transparent 1px); background-size: 22px 22px; }
@keyframes ad-float1 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(90px,70px) scale(1.15); } }
@keyframes ad-float2 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-80px,60px) scale(.9); } }
@keyframes ad-float3 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(60px,-80px) scale(1.2); } }

/* ================= Carte ================= */
.ad-shell {
  position: relative; z-index: 1;
  display: grid; grid-template-columns: 1fr 1fr;
  width: 100%; max-width: 920px;
  background: rgba(255,255,255,.93);
  backdrop-filter: blur(14px);
  border: 1px solid #f0ece8;
  border-radius: 32px; overflow: hidden;
  box-shadow: 0 40px 90px rgba(80,50,30,.16), 0 2px 8px rgba(80,50,30,.06);
  animation: ad-card-in .8s cubic-bezier(.2,.8,.2,1) both;
}
@keyframes ad-card-in {
  from { opacity: 0; transform: translateY(40px) scale(.96); filter: blur(8px); }
  to   { opacity: 1; transform: none; filter: blur(0); }
}

/* ================= Panneau marque ================= */
.ad-brand {
  position: relative; overflow: hidden;
  display: flex; flex-direction: column;
  padding: 2.4rem 2.2rem; color: #fff;
  background: linear-gradient(155deg, #c56d3f 0%, #8f4524 100%);
}
.ad-pattern {
  position: absolute; inset: -60px; opacity: .13;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'%3E%3Cpath d='M32 4l6 14 14-6-6 14 14 6-14 6 6 14-14-6-6 14-6-14-14 6 6-14-14-6 14-6-6-14 14 6z' fill='none' stroke='white' stroke-width='1.2'/%3E%3C/svg%3E");
  background-size: 64px 64px;
  animation: ad-drift 40s linear infinite;
}
@keyframes ad-drift { to { background-position: 64px 64px; } }
.ad-ring { position: absolute; border-radius: 50%; border: 1.5px solid rgba(255,255,255,.22); }
.ad-ring.r1 { width: 300px; height: 300px; right: -110px; bottom: -110px; animation: ad-pulse 6s ease-in-out infinite; }
.ad-ring.r2 { width: 200px; height: 200px; right: -60px; bottom: -60px; border-color: rgba(240,217,143,.45); animation: ad-pulse 6s ease-in-out 1.2s infinite; }
@keyframes ad-pulse { 0%,100% { transform: scale(1); opacity: .9; } 50% { transform: scale(1.12); opacity: .4; } }

.ad-brand-top, .ad-showcase, .ad-features { position: relative; z-index: 1; }
.ad-brand-top { display: flex; align-items: center; gap: 1rem; animation: ad-fade-down .8s .2s both; }

.ad-logo {
  position: relative; flex: none;
  display: grid; place-items: center;
  width: 4.2rem; height: 4.2rem; border-radius: 50%;
  background: #fff; border: 4px solid #f3e7d8;
  box-shadow: 0 8px 20px rgba(0,0,0,.18);
}
.ad-logo span { color: #c56d3f; font-weight: 700; font-size: .78rem; letter-spacing: 1px; }
.ad-logo::after {
  content: ""; position: absolute; inset: -9px; border-radius: 50%;
  border: 1.5px dashed rgba(240,217,143,.7);
  animation: ad-rotate 18s linear infinite;
}
.ad-logo.dark::after { border-color: rgba(197,109,63,.4); }
.ad-eyebrow { margin: 0; font-size: 10px; text-transform: uppercase; letter-spacing: 3px; font-weight: 500; line-height: 1.6; color: #f3e7d8; }

/* Illustration */
.ad-showcase { margin: 1.2rem 0 1rem; animation: ad-fade-up .8s .3s both; }
.ad-art { position: relative; }
.ad-art svg { display: block; width: 100%; height: auto; max-height: 200px; overflow: visible; }
.ad-halo { animation: ad-pulse 5s ease-in-out infinite; transform-origin: 140px 100px; }
.ad-window { animation: ad-bob 6s ease-in-out infinite; }
.ad-bar { transform-box: fill-box; transform-origin: 50% 100%; animation: ad-grow 3.6s cubic-bezier(.2,.8,.2,1) var(--d) infinite; }
.ad-line { stroke-dasharray: 120; stroke-dashoffset: 120; animation: ad-draw 3.6s ease-in-out infinite; }
.ad-dot { animation: ad-dot 3.6s ease-in-out infinite; }
.ad-shield { animation: ad-bob 4.5s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
.ad-twinkle circle { animation: ad-twinkle 3s ease-in-out infinite; }
.ad-twinkle circle:nth-child(2) { animation-delay: .7s; }
.ad-twinkle circle:nth-child(3) { animation-delay: 1.4s; }
.ad-twinkle circle:nth-child(4) { animation-delay: 2s; }
@keyframes ad-grow { 0% { transform: scaleY(0); } 30%, 85% { transform: scaleY(1); } 100% { transform: scaleY(0); } }
@keyframes ad-draw { 0% { stroke-dashoffset: 120; } 40%, 85% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: -120; } }
@keyframes ad-dot { 0%, 35% { opacity: 0; } 45%, 85% { opacity: 1; } 100% { opacity: 0; } }
@keyframes ad-twinkle { 0%,100% { opacity: .25; } 50% { opacity: 1; } }

.ad-chip {
  position: absolute; display: inline-flex; align-items: center; gap: 6px;
  padding: 6px 12px; border-radius: 999px; font-size: .72rem; font-weight: 500;
  color: #1a1a1a; background: rgba(255,255,255,.96);
  box-shadow: 0 8px 20px rgba(60,30,10,.25); white-space: nowrap;
}
.ad-chip b { color: #c56d3f; font-weight: 700; }
.ad-chip.c1 { top: 2px; right: 0; animation: ad-bob 5s ease-in-out infinite; }
.ad-chip.c2 { bottom: 4px; left: 0; animation: ad-bob 6s ease-in-out 1s infinite; }

/* Fonctions */
.ad-features { list-style: none; padding: 0; margin: auto 0 0; display: grid; gap: .65rem; }
.ad-features li {
  display: flex; align-items: center; gap: 12px;
  padding: 10px 12px; border-radius: 16px;
  background: rgba(255,255,255,.1); border: 1px solid rgba(255,255,255,.14);
  backdrop-filter: blur(6px);
  opacity: 0; animation: ad-slide-in .7s calc(.55s + var(--i) * .15s) cubic-bezier(.2,.8,.2,1) forwards;
  transition: transform .3s, background .3s;
}
.ad-features li:hover { transform: translateX(6px); background: rgba(255,255,255,.18); }
.ad-feat-icon { flex: none; display: grid; place-items: center; width: 36px; height: 36px; border-radius: 11px; background: rgba(255,255,255,.16); font-size: 1.05rem; }
.ad-features strong { display: block; font-size: .88rem; font-weight: 600; }
.ad-features small { display: block; font-size: .74rem; opacity: .82; margin-top: 2px; }

/* ================= Panneau formulaire ================= */
.ad-panel { display: flex; flex-direction: column; justify-content: center; padding: 2.8rem 2.6rem 2.2rem; }
.ad-mobile-head { display: none; justify-content: center; margin-bottom: 1.5rem; }

.ad-head { margin-bottom: 1.8rem; animation: ad-fade-up .6s .15s both; }
.ad-badge {
  display: inline-block; margin-bottom: .8rem;
  padding: .3rem .8rem; border-radius: 999px;
  font-size: .7rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase;
  color: #c56d3f; background: rgba(197,109,63,.1);
}
.ad-head h1 { margin: 0; font-family: Georgia, serif; font-size: 1.95rem; font-weight: 700; color: #1a1a1a; }
.ad-head p { margin: .4rem 0 0; font-size: .9rem; color: #8a8478; }

.ad-error {
  display: flex; gap: 8px; align-items: flex-start;
  margin-bottom: 1.1rem; padding: .75rem 1rem;
  font-size: .85rem; color: #d9534f; background: #fdf7f7;
  border: 1px solid #f5d5d3; border-radius: .8rem;
  animation: ad-shake .5s both;
}

.ad-form { display: flex; flex-direction: column; gap: 1.15rem; }
.ad-field {
  display: flex; flex-direction: column; gap: 6px;
  opacity: 0; animation: ad-fade-up .6s calc(.3s + var(--i) * .1s) cubic-bezier(.2,.8,.2,1) forwards;
}
.ad-field label { font-size: .74rem; font-weight: 700; text-transform: uppercase; letter-spacing: .06em; color: #1a1a1a; transition: color .25s; }
.ad-field:focus-within label { color: #c56d3f; }
.ad-field input {
  width: 100%; padding: .9rem 1rem;
  font-size: .92rem; font-family: inherit; color: #1a1a1a;
  background: #fcf6f0; border: 1.5px solid #e8e4e1; border-radius: .9rem; outline: none;
  transition: border-color .25s, box-shadow .25s, background .25s, transform .25s;
}
.ad-field input::placeholder { color: #b0aba3; }
.ad-field input:hover { border-color: #dcd5cf; }
.ad-field input:focus {
  background: #fff; border-color: #c56d3f;
  box-shadow: 0 0 0 4px rgba(197,109,63,.12), 0 8px 20px rgba(197,109,63,.08);
  transform: translateY(-1px);
}
.ad-pass { position: relative; }
.ad-pass input { padding-right: 4.6rem; }
.ad-eye {
  position: absolute; right: 8px; top: 50%; transform: translateY(-50%);
  border: none; background: transparent; cursor: pointer; font-family: inherit;
  font-size: .76rem; font-weight: 700; color: #c56d3f;
  padding: 6px 10px; border-radius: 9px; transition: background .2s;
}
.ad-eye:hover { background: rgba(197,109,63,.12); }
.ad-caps { font-size: .72rem; font-weight: 600; color: #a65a32; animation: ad-fade-up .25s both; }

.ad-submit {
  position: relative; overflow: hidden;
  display: flex; align-items: center; justify-content: center; gap: 10px;
  margin-top: .4rem; padding: 1rem;
  font-size: .92rem; font-weight: 700; font-family: inherit;
  text-transform: uppercase; letter-spacing: .06em; color: #fff;
  background: linear-gradient(135deg, #c56d3f, #a65a32);
  border: none; border-radius: 50px; cursor: pointer;
  box-shadow: 0 12px 26px rgba(197,109,63,.32);
  opacity: 0; animation: ad-fade-up .6s calc(.3s + var(--i) * .1s) cubic-bezier(.2,.8,.2,1) forwards;
  transition: transform .2s, box-shadow .3s;
}
.ad-submit:hover:not(:disabled) { transform: translateY(-3px); box-shadow: 0 18px 34px rgba(197,109,63,.42); }
.ad-submit:active:not(:disabled) { transform: scale(.98); }
.ad-submit:disabled { background: #dca685; box-shadow: none; cursor: not-allowed; }
.ad-shine {
  position: absolute; top: 0; left: -80%; width: 50%; height: 100%;
  background: linear-gradient(100deg, transparent, rgba(255,255,255,.4), transparent);
  transform: skewX(-20deg);
}
.ad-submit:hover:not(:disabled) .ad-shine { animation: ad-sweep .9s ease; }
.ad-submit-label, .ad-arrow, .ad-spinner { position: relative; }
.ad-arrow { display: inline-block; transition: transform .3s; }
.ad-submit:hover:not(:disabled) .ad-arrow { transform: translateX(6px); }
.ad-spinner { width: 17px; height: 17px; border-radius: 50%; border: 2px solid rgba(255,255,255,.4); border-top-color: #fff; animation: ad-spin .7s linear infinite; }

.ad-footer {
  margin: 2rem 0 0; text-align: center;
  font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #b0aba3;
  animation: ad-fade-up .6s .8s both;
}

/* ================= Keyframes communes ================= */
@keyframes ad-fade-up { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
@keyframes ad-fade-down { from { opacity: 0; transform: translateY(-14px); } to { opacity: 1; transform: none; } }
@keyframes ad-slide-in { from { opacity: 0; transform: translateX(-26px); } to { opacity: 1; transform: none; } }
@keyframes ad-bob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
@keyframes ad-rotate { to { transform: rotate(360deg); } }
@keyframes ad-sweep { to { left: 140%; } }
@keyframes ad-spin { to { transform: rotate(360deg); } }
@keyframes ad-shake {
  0% { opacity: 0; transform: translateY(-8px); }
  30% { opacity: 1; transform: translateX(-6px); }
  50% { transform: translateX(5px); }
  70% { transform: translateX(-3px); }
  100% { opacity: 1; transform: none; }
}

/* ================= Responsive ================= */
@media (max-width: 780px) {
  .ad-shell { grid-template-columns: 1fr; max-width: 440px; border-radius: 26px; }
  .ad-brand { display: none; }
  .ad-mobile-head { display: flex; }
  .ad-panel { padding: 2rem 1.5rem; }
}

@media (prefers-reduced-motion: reduce) {
  .ad-page *, .ad-page *::before, .ad-page *::after {
    animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important;
  }
  .ad-field, .ad-submit, .ad-features li { opacity: 1; }
  .ad-bar { transform: none; }
  .ad-line { stroke-dashoffset: 0; }
}
`;