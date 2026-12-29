import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { createCommande } from "../services/commandeService";
import { useApp } from "../context/AppContext";

export default function PaymentPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { cart, clearCart, user } = useApp();
  const orderData = location.state || {};

  const [step, setStep] = useState(1); // 1=adresse, 2=paiement, 3=confirmation
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const [adresse, setAdresse] = useState({
    prenom: user?.prenom || "",
    nom: user?.nom || "",
    telephone: user?.telephone || "",
    rue: "",
    ville: user?.ville || "Casablanca",
    code_postal: "",
  });

  const [paiement, setPaiement] = useState({
    mode: "carte",
    numero: "",
    expiry: "",
    cvv: "",
    nom_carte: "",
  });

  const subtotal = orderData.subtotal || cart.reduce((s, i) => s + i.price * i.qty, 0);
  const frais = orderData.frais || (subtotal >= 500 ? 0 : 50);
  const tva = orderData.tva || Math.round(subtotal * 0.2);
  const total = orderData.total || subtotal + frais + tva;

  const VILLES = ["Casablanca", "Rabat", "Marrakech", "Fès", "Tanger", "Agadir", "Meknès", "Salé", "Oujda", "Tétouan"];

  async function handlePay() {
    setLoading(true);
    setError("");
    try {
      // Validation carte
      if (paiement.mode === "carte") {
        if (paiement.numero.replace(/\s/g, "").length < 16) {
          throw new Error("Numéro de carte invalide");
        }
        if (!paiement.expiry.match(/^\d{2}\/\d{2}$/)) {
          throw new Error("Date d'expiration invalide (MM/AA)");
        }
        if (paiement.cvv.length < 3) {
          throw new Error("CVV invalide");
        }
      }

      const items = (orderData.items || cart).map(item => ({
        id_produit: item.id,
        quantite: item.qty || item.quantite || 1,
      }));

      const res = await createCommande({
        items,
        adresse_livraison: adresse,
        mode_paiement: paiement.mode,
        frais_livraison: frais,
      });

      clearCart();
      setResult(res);
      setStep(3);
    } catch (err) {
      setError(err.message || err.response?.data?.message || "Erreur lors du paiement");
    } finally {
      setLoading(false);
    }
  }

  function formatCard(val) {
    return val.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  }
  function formatExpiry(val) {
    const v = val.replace(/\D/g, "").slice(0, 4);
    return v.length >= 3 ? v.slice(0, 2) + "/" + v.slice(2) : v;
  }

  // ── ÉTAPE 3 : CONFIRMATION ─────────────────────────────────────────
  if (step === 3 && result) {
    return (
      <div style={{ minHeight: "100vh", background: "#faf8f5", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
        <div style={{ background: "#fff", borderRadius: "24px", padding: "3rem", textAlign: "center", maxWidth: "480px", width: "100%", boxShadow: "0 8px 40px rgba(0,0,0,0.08)" }}>
          <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🎉</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", color: "#2d2520", marginBottom: "0.5rem" }}>Commande confirmée !</h1>
          <p style={{ color: "#8b7355", marginBottom: "1.5rem" }}>Votre commande a été passée avec succès</p>

          <div style={{ background: "#faf8f5", borderRadius: "12px", padding: "1.2rem", marginBottom: "1.5rem", textAlign: "left" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <span style={{ color: "#8b7355", fontSize: ".9rem" }}>Référence</span>
              <strong style={{ color: "#8b5e3c", fontFamily: "monospace" }}>{result.reference}</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <span style={{ color: "#8b7355", fontSize: ".9rem" }}>Total payé</span>
              <strong style={{ color: "#2d2520" }}>{total.toLocaleString()} MAD</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "#8b7355", fontSize: ".9rem" }}>Livraison à</span>
              <strong style={{ color: "#2d2520" }}>{adresse.ville}</strong>
            </div>
          </div>

          <p style={{ fontSize: ".85rem", color: "#8b7355", marginBottom: "1.5rem" }}>
            Vous recevrez une notification dès que votre artisan confirme la commande. Suivez l'état en temps réel depuis votre espace client.
          </p>

          <div style={{ display: "flex", gap: "12px", flexDirection: "column" }}>
            <button
              onClick={() => navigate("/client")}
              style={{ background: "#8b5e3c", color: "#fff", border: "none", borderRadius: "12px", padding: "14px", fontSize: "1rem", cursor: "pointer", fontWeight: 600 }}
            >
              📦 Suivre ma commande
            </button>
            <button
              onClick={() => navigate("/")}
              style={{ background: "transparent", color: "#8b5e3c", border: "1.5px solid #8b5e3c", borderRadius: "12px", padding: "12px", fontSize: ".95rem", cursor: "pointer" }}
            >
              Continuer mes achats
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#faf8f5", padding: "2rem 1rem" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
          <button onClick={() => navigate("/cart")} style={{ background: "none", border: "none", cursor: "pointer", color: "#8b5e3c", fontSize: "1.2rem" }}>←</button>
          <h1 style={{ fontFamily: "'Playfair Display', serif", color: "#2d2520", margin: 0 }}>
            {step === 1 ? "Adresse de livraison" : "Paiement sécurisé"}
          </h1>
        </div>

        {/* Steps indicator */}
        <div style={{ display: "flex", gap: "8px", marginBottom: "2rem" }}>
          {["Adresse", "Paiement", "Confirmation"].map((s, i) => (
            <div key={s} style={{ flex: 1, display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{
                width: "28px", height: "28px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: ".8rem", fontWeight: 700, flexShrink: 0,
                background: step > i + 1 ? "#27ae60" : step === i + 1 ? "#8b5e3c" : "#e0d5c8",
                color: step >= i + 1 ? "#fff" : "#8b7355",
              }}>
                {step > i + 1 ? "✓" : i + 1}
              </div>
              <span style={{ fontSize: ".82rem", color: step === i + 1 ? "#2d2520" : "#8b7355", fontWeight: step === i + 1 ? 600 : 400 }}>{s}</span>
              {i < 2 && <div style={{ flex: 1, height: "2px", background: step > i + 1 ? "#27ae60" : "#e0d5c8" }} />}
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "24px" }}>

          {/* Formulaire principal */}
          <div style={{ background: "#fff", borderRadius: "20px", padding: "2rem", boxShadow: "0 2px 20px rgba(0,0,0,0.06)" }}>

            {/* ── ÉTAPE 1 : ADRESSE ── */}
            {step === 1 && (
              <div>
                <h2 style={{ fontFamily: "'Playfair Display', serif", color: "#2d2520", marginBottom: "1.5rem", fontSize: "1.2rem" }}>
                  📍 Informations de livraison
                </h2>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
                  {[["Prénom", "prenom", "text"], ["Nom", "nom", "text"]].map(([label, key, type]) => (
                    <div key={key}>
                      <label style={labelStyle}>{label} *</label>
                      <input
                        type={type}
                        value={adresse[key]}
                        onChange={e => setAdresse(a => ({ ...a, [key]: e.target.value }))}
                        style={inputStyle}
                        placeholder={label}
                      />
                    </div>
                  ))}
                </div>

                <div style={{ marginBottom: "16px" }}>
                  <label style={labelStyle}>Téléphone *</label>
                  <input
                    type="tel"
                    value={adresse.telephone}
                    onChange={e => setAdresse(a => ({ ...a, telephone: e.target.value }))}
                    style={inputStyle}
                    placeholder="+212 6 00 00 00 00"
                  />
                </div>

                <div style={{ marginBottom: "16px" }}>
                  <label style={labelStyle}>Adresse (rue, numéro) *</label>
                  <input
                    type="text"
                    value={adresse.rue}
                    onChange={e => setAdresse(a => ({ ...a, rue: e.target.value }))}
                    style={inputStyle}
                    placeholder="Ex: 45 Avenue Hassan II"
                  />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "24px" }}>
                  <div>
                    <label style={labelStyle}>Ville *</label>
                    <select value={adresse.ville} onChange={e => setAdresse(a => ({ ...a, ville: e.target.value }))} style={inputStyle}>
                      {VILLES.map(v => <option key={v} value={v}>{v}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={labelStyle}>Code postal</label>
                    <input
                      type="text"
                      value={adresse.code_postal}
                      onChange={e => setAdresse(a => ({ ...a, code_postal: e.target.value }))}
                      style={inputStyle}
                      placeholder="20000"
                    />
                  </div>
                </div>

                <button
                  onClick={() => {
                    if (!adresse.prenom || !adresse.nom || !adresse.rue || !adresse.telephone) {
                      setError("Veuillez remplir tous les champs obligatoires (*)");
                      return;
                    }
                    setError("");
                    setStep(2);
                  }}
                  style={btnPrimaryStyle}
                >
                  Continuer vers le paiement →
                </button>
                {error && <p style={errorStyle}>{error}</p>}
              </div>
            )}

            {/* ── ÉTAPE 2 : PAIEMENT ── */}
            {step === 2 && (
              <div>
                <h2 style={{ fontFamily: "'Playfair Display', serif", color: "#2d2520", marginBottom: "1.5rem", fontSize: "1.2rem" }}>
                  💳 Mode de paiement
                </h2>

                {/* Choix mode */}
                <div style={{ display: "flex", gap: "12px", marginBottom: "24px" }}>
                  {[
                    { id: "carte", label: "💳 Carte bancaire" },
                    { id: "virement", label: "🏦 Virement" },
                    { id: "cash", label: "💵 À la livraison" },
                  ].map(m => (
                    <button
                      key={m.id}
                      onClick={() => setPaiement(p => ({ ...p, mode: m.id }))}
                      style={{
                        flex: 1, padding: "12px 8px", borderRadius: "12px", fontSize: ".85rem", cursor: "pointer", fontWeight: 600, transition: "all .2s",
                        background: paiement.mode === m.id ? "#8b5e3c" : "#faf8f5",
                        color: paiement.mode === m.id ? "#fff" : "#8b7355",
                        border: `2px solid ${paiement.mode === m.id ? "#8b5e3c" : "#e0d5c8"}`,
                      }}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                {/* Formulaire carte */}
                {paiement.mode === "carte" && (
                  <div>
                    {/* Carte visuelle */}
                    <div style={{
                      background: "linear-gradient(135deg, #8b5e3c 0%, #2d2520 100%)",
                      borderRadius: "16px", padding: "1.5rem", marginBottom: "24px", color: "#fff", position: "relative"
                    }}>
                      <div style={{ fontSize: ".75rem", opacity: .7, marginBottom: "1rem" }}>ARTISANA SECURE CARD</div>
                      <div style={{ fontSize: "1.3rem", letterSpacing: "4px", fontFamily: "monospace", marginBottom: "1rem" }}>
                        {paiement.numero || "•••• •••• •••• ••••"}
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span style={{ fontSize: ".8rem" }}>{paiement.nom_carte || "VOTRE NOM"}</span>
                        <span style={{ fontSize: ".8rem" }}>{paiement.expiry || "MM/AA"}</span>
                      </div>
                    </div>

                    <div style={{ marginBottom: "16px" }}>
                      <label style={labelStyle}>Numéro de carte *</label>
                      <input
                        type="text"
                        value={paiement.numero}
                        onChange={e => setPaiement(p => ({ ...p, numero: formatCard(e.target.value) }))}
                        style={inputStyle}
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                      />
                    </div>

                    <div style={{ marginBottom: "16px" }}>
                      <label style={labelStyle}>Nom sur la carte *</label>
                      <input
                        type="text"
                        value={paiement.nom_carte}
                        onChange={e => setPaiement(p => ({ ...p, nom_carte: e.target.value.toUpperCase() }))}
                        style={inputStyle}
                        placeholder="PRÉNOM NOM"
                      />
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "24px" }}>
                      <div>
                        <label style={labelStyle}>Date d'expiration *</label>
                        <input
                          type="text"
                          value={paiement.expiry}
                          onChange={e => setPaiement(p => ({ ...p, expiry: formatExpiry(e.target.value) }))}
                          style={inputStyle}
                          placeholder="MM/AA"
                          maxLength={5}
                        />
                      </div>
                      <div>
                        <label style={labelStyle}>CVV *</label>
                        <input
                          type="password"
                          value={paiement.cvv}
                          onChange={e => setPaiement(p => ({ ...p, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) }))}
                          style={inputStyle}
                          placeholder="•••"
                          maxLength={4}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paiement.mode === "virement" && (
                  <div style={{ background: "#faf8f5", borderRadius: "12px", padding: "1.5rem", marginBottom: "24px" }}>
                    <p style={{ fontWeight: 600, marginBottom: "8px", color: "#2d2520" }}>Coordonnées bancaires :</p>
                    <p style={{ fontSize: ".85rem", color: "#8b7355", lineHeight: 1.8 }}>
                      <strong>Banque :</strong> CIH Bank<br/>
                      <strong>RIB :</strong> 230 780 1234567890123456 78<br/>
                      <strong>Bénéficiaire :</strong> ARTISANA SARL<br/>
                      <strong>Référence :</strong> Votre email
                    </p>
                    <p style={{ fontSize: ".8rem", color: "#e67e22", marginTop: "8px" }}>
                      ⚠️ La commande sera validée après réception du virement (1-2 jours ouvrables)
                    </p>
                  </div>
                )}

                {paiement.mode === "cash" && (
                  <div style={{ background: "#f0fff4", borderRadius: "12px", padding: "1.5rem", marginBottom: "24px", border: "1px solid #c3e6cb" }}>
                    <p style={{ fontWeight: 600, marginBottom: "8px", color: "#27ae60" }}>✅ Paiement à la livraison</p>
                    <p style={{ fontSize: ".85rem", color: "#555" }}>
                      Préparez exactement <strong>{total.toLocaleString()} MAD</strong> en espèces.<br/>
                      Le livreur accepte uniquement les espèces.
                    </p>
                  </div>
                )}

                {error && <p style={errorStyle}>{error}</p>}

                <div style={{ display: "flex", gap: "12px" }}>
                  <button onClick={() => setStep(1)} style={{ ...btnPrimaryStyle, background: "#f5efe8", color: "#8b5e3c", flex: "0 0 auto", padding: "14px 24px" }}>
                    ← Retour
                  </button>
                  <button onClick={handlePay} disabled={loading} style={{ ...btnPrimaryStyle, flex: 1, opacity: loading ? .7 : 1 }}>
                    {loading ? "⏳ Traitement en cours..." : `🔒 Payer ${total.toLocaleString()} MAD`}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Récapitulatif commande */}
          <div style={{ background: "#fff", borderRadius: "20px", padding: "1.5rem", boxShadow: "0 2px 20px rgba(0,0,0,0.06)", height: "fit-content", position: "sticky", top: "20px" }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", color: "#2d2520", marginBottom: "1rem", fontSize: "1rem" }}>Récapitulatif</h3>

            <div style={{ maxHeight: "200px", overflowY: "auto", marginBottom: "1rem" }}>
              {(orderData.items || cart).map((item, i) => (
                <div key={i} style={{ display: "flex", gap: "10px", marginBottom: "10px", alignItems: "center" }}>
                  <img src={item.image} alt={item.name || item.nom} style={{ width: "44px", height: "44px", borderRadius: "8px", objectFit: "cover" }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: ".82rem", color: "#2d2520", fontWeight: 600, margin: 0 }}>{item.name || item.nom}</p>
                    <p style={{ fontSize: ".78rem", color: "#8b7355", margin: 0 }}>×{item.qty || item.quantite || 1}</p>
                  </div>
                  <span style={{ fontSize: ".85rem", fontWeight: 600, color: "#8b5e3c" }}>
                    {((item.price || item.prix || 0) * (item.qty || item.quantite || 1)).toLocaleString()} MAD
                  </span>
                </div>
              ))}
            </div>

            <div style={{ borderTop: "1px solid #f0e8df", paddingTop: "1rem" }}>
              {[
                ["Sous-total", `${subtotal.toLocaleString()} MAD`],
                ["Livraison", frais === 0 ? "Gratuite 🎁" : `${frais} MAD`],
                ["TVA (20%)", `${tva.toLocaleString()} MAD`],
              ].map(([label, val]) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", fontSize: ".85rem" }}>
                  <span style={{ color: "#8b7355" }}>{label}</span>
                  <span style={{ color: "#2d2520" }}>{val}</span>
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, borderTop: "1px solid #f0e8df", paddingTop: "8px", marginTop: "4px" }}>
                <span style={{ color: "#2d2520" }}>Total</span>
                <span style={{ color: "#8b5e3c", fontSize: "1.1rem" }}>{total.toLocaleString()} MAD</span>
              </div>
            </div>

            <div style={{ marginTop: "1rem", background: "#faf8f5", borderRadius: "10px", padding: "10px", fontSize: ".75rem", color: "#8b7355", textAlign: "center" }}>
              🔒 Paiement sécurisé SSL · Données chiffrées
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const labelStyle = {
  display: "block", fontSize: ".82rem", fontWeight: 600, color: "#5a4a3a", marginBottom: "6px"
};
const inputStyle = {
  width: "100%", padding: "12px 14px", border: "1.5px solid #e0d5c8", borderRadius: "10px",
  fontSize: ".9rem", color: "#2d2520", background: "#faf8f5", outline: "none", boxSizing: "border-box",
  fontFamily: "inherit",
};
const btnPrimaryStyle = {
  width: "100%", padding: "14px", background: "#8b5e3c", color: "#fff", border: "none",
  borderRadius: "12px", fontSize: "1rem", fontWeight: 600, cursor: "pointer",
};
const errorStyle = {
  color: "#e74c3c", fontSize: ".82rem", marginTop: "10px", background: "#fdecea",
  padding: "8px 12px", borderRadius: "8px",
};
