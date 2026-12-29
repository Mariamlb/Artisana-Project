import { useState, useEffect, useRef } from "react";
import api from "../services/api";

export default function LivreurPage() {
  const [reference, setReference] = useState("");
  const [commandes, setCommandes] = useState([]);
  const [selected, setSelected] = useState(null);
  const [tracking, setTracking] = useState(false);
  const [position, setPosition] = useState(null);
  const [statut, setStatut] = useState("en_livraison");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const watchRef = useRef(null);

  const STATUTS = [
    { key:"confirmee", label:"Confirmée", icon:"fa-circle-check" },
    { key:"en_preparation", label:"En préparation", icon:"fa-wrench" },
    { key:"expediee", label:"Expédiée", icon:"fa-box" },
    { key:"en_livraison", label:"En livraison", icon:"fa-truck" },
    { key:"livree", label:"Livrée", icon:"fa-house-chimney-crack" },
  ];

  useEffect(() => {
    api.get("/livreur/commandes").then(r => setCommandes(r.data)).catch(() => {});
  }, []);

  function startTracking() {
    if (!navigator.geolocation) {
      setError("GPS non disponible sur cet appareil");
      return;
    }
    setTracking(true);
    setMsg("");
    watchRef.current = navigator.geolocation.watchPosition(
      async (pos) => {
        const { latitude: lat, longitude: lng } = pos.coords;
        setPosition({ lat, lng });
        try {
          await api.post("/livreur/position", {
            reference: selected?.reference || reference,
            lat, lng, statut
          });
          setMsg("✅ Position mise à jour");
        } catch { setMsg("⚠️ Erreur de mise à jour"); }
      },
      () => setError("Accès GPS refusé. Activez la localisation."),
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 10000 }
    );
  }

  function stopTracking() {
    if (watchRef.current) navigator.geolocation.clearWatch(watchRef.current);
    setTracking(false);
    setMsg("Suivi arrêté");
  }

  async function updateStatut(newStatut) {
    setStatut(newStatut);
    if (tracking && position) {
      try {
        await api.post("/livreur/position", {
          reference: selected?.reference || reference,
          lat: position.lat, lng: position.lng, statut: newStatut
        });
        setMsg(`✅ Statut mis à jour : ${newStatut}`);
      } catch { setMsg("⚠️ Erreur"); }
    }
  }

  return (
    <div style={{ minHeight:"100vh", background:"#1a1510", color:"#fff", fontFamily:"'Inter',sans-serif" }}>
      {/* Header */}
      <div style={{ background:"linear-gradient(135deg,#8b5e3c,#2d2520)", padding:"1.5rem 2rem", display:"flex", alignItems:"center", gap:"1rem" }}>
        <i className="fa-solid fa-truck-fast" style={{ fontSize:"1.8rem", color:"var(--gold,#c9a84c)" }}></i>
        <div>
          <h1 style={{ margin:0, fontSize:"1.4rem", fontFamily:"'Playfair Display',serif" }}>Espace Livreur</h1>
          <p style={{ margin:0, fontSize:".82rem", opacity:.7 }}>Artisana — Gestion des livraisons</p>
        </div>
      </div>

      <div style={{ maxWidth:"800px", margin:"2rem auto", padding:"0 1rem" }}>

        {/* Sélection commande */}
        <div style={{ background:"rgba(255,255,255,0.05)", borderRadius:"16px", padding:"1.5rem", marginBottom:"1.5rem" }}>
          <h2 style={{ fontSize:"1rem", marginBottom:"1rem", display:"flex", alignItems:"center", gap:"8px" }}>
            <i className="fa-solid fa-box-open" style={{ color:"#c9a84c" }}></i>
            Commandes à livrer ({commandes.length})
          </h2>
          {commandes.length > 0 ? (
            <div style={{ display:"flex", flexDirection:"column", gap:"10px", marginBottom:"1rem" }}>
              {commandes.map(cmd => (
                <button key={cmd.id} onClick={() => { setSelected(cmd); setReference(cmd.reference); }}
                  style={{
                    background: selected?.id === cmd.id ? "rgba(139,94,60,0.4)" : "rgba(255,255,255,0.05)",
                    border: `1.5px solid ${selected?.id === cmd.id ? "#8b5e3c" : "rgba(255,255,255,0.1)"}`,
                    borderRadius:"12px", padding:"12px 16px", cursor:"pointer", color:"#fff", textAlign:"left",
                    display:"flex", justifyContent:"space-between", alignItems:"center"
                  }}>
                  <div>
                    <p style={{ margin:0, fontWeight:600, fontSize:".9rem" }}>
                      <i className="fa-solid fa-hashtag" style={{ marginRight:"4px", opacity:.6 }}></i>{cmd.reference}
                    </p>
                    <p style={{ margin:0, fontSize:".78rem", opacity:.6 }}>
                      <i className="fa-solid fa-user" style={{ marginRight:"4px" }}></i>{cmd.client}
                      &nbsp;·&nbsp;<i className="fa-solid fa-location-dot" style={{ marginRight:"3px" }}></i>
                      {cmd.adresse?.ville || "—"}
                    </p>
                  </div>
                  <span style={{ background:"rgba(201,168,76,0.2)", color:"#c9a84c", padding:"4px 10px", borderRadius:"20px", fontSize:".78rem" }}>
                    {cmd.total?.toLocaleString()} MAD
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <p style={{ opacity:.5, fontSize:".85rem" }}>
              <i className="fa-solid fa-circle-exclamation" style={{ marginRight:"6px" }}></i>
              Aucune commande en attente de livraison
            </p>
          )}

          <div style={{ display:"flex", gap:"10px" }}>
            <input
              value={reference} onChange={e => setReference(e.target.value)}
              placeholder="Ou entrez une référence manuellement…"
              style={{ flex:1, padding:"10px 14px", borderRadius:"10px", border:"1px solid rgba(255,255,255,0.2)", background:"rgba(255,255,255,0.05)", color:"#fff", fontSize:".88rem" }}
            />
          </div>
        </div>

        {/* Statut */}
        <div style={{ background:"rgba(255,255,255,0.05)", borderRadius:"16px", padding:"1.5rem", marginBottom:"1.5rem" }}>
          <h2 style={{ fontSize:"1rem", marginBottom:"1rem", display:"flex", alignItems:"center", gap:"8px" }}>
            <i className="fa-solid fa-list-check" style={{ color:"#c9a84c" }}></i>
            Mettre à jour le statut
          </h2>
          <div style={{ display:"flex", flexWrap:"wrap", gap:"10px" }}>
            {STATUTS.map(s => (
              <button key={s.key} onClick={() => updateStatut(s.key)}
                style={{
                  padding:"10px 16px", borderRadius:"30px", cursor:"pointer", fontWeight:600, fontSize:".82rem", transition:"all .2s",
                  background: statut===s.key ? "#8b5e3c" : "rgba(255,255,255,0.08)",
                  color: statut===s.key ? "#fff" : "rgba(255,255,255,0.7)",
                  border: `1.5px solid ${statut===s.key ? "#8b5e3c" : "rgba(255,255,255,0.15)"}`,
                }}>
                <i className={`fa-solid ${s.icon}`} style={{ marginRight:"6px" }}></i>
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* GPS */}
        <div style={{ background:"rgba(255,255,255,0.05)", borderRadius:"16px", padding:"1.5rem", marginBottom:"1.5rem" }}>
          <h2 style={{ fontSize:"1rem", marginBottom:"1rem", display:"flex", alignItems:"center", gap:"8px" }}>
            <i className="fa-solid fa-satellite-dish" style={{ color:"#c9a84c" }}></i>
            Partage de position GPS
          </h2>

          {position && (
            <div style={{ background:"rgba(39,174,96,0.15)", border:"1px solid rgba(39,174,96,0.4)", borderRadius:"10px", padding:"10px 14px", marginBottom:"12px", fontSize:".82rem" }}>
              <i className="fa-solid fa-location-crosshairs" style={{ marginRight:"6px", color:"#27ae60" }}></i>
              <strong>Position actuelle :</strong> {position.lat.toFixed(5)}, {position.lng.toFixed(5)}
            </div>
          )}

          <div style={{ display:"flex", gap:"12px" }}>
            <button onClick={tracking ? stopTracking : startTracking}
              disabled={!reference.trim()}
              style={{
                flex:1, padding:"14px", borderRadius:"12px", border:"none", cursor:"pointer", fontWeight:700, fontSize:"1rem",
                background: tracking ? "#e74c3c" : "#27ae60", color:"#fff",
                opacity: !reference.trim() ? 0.5 : 1,
              }}>
              <i className={`fa-solid ${tracking ? "fa-stop" : "fa-play"}`} style={{ marginRight:"8px" }}></i>
              {tracking ? "Arrêter le suivi GPS" : "Démarrer le suivi GPS"}
            </button>
          </div>

          {tracking && (
            <div style={{ marginTop:"12px", display:"flex", alignItems:"center", gap:"8px", fontSize:".82rem", color:"#27ae60" }}>
              <span style={{ width:"10px", height:"10px", background:"#27ae60", borderRadius:"50%", animation:"pulse 1.5s infinite" }}></span>
              Suivi actif — position envoyée en temps réel
            </div>
          )}

          {msg && (
            <p style={{ marginTop:"10px", fontSize:".82rem", color: msg.includes("✅") ? "#27ae60" : "#e67e22" }}>{msg}</p>
          )}
          {error && (
            <p style={{ marginTop:"10px", fontSize:".82rem", color:"#e74c3c" }}>
              <i className="fa-solid fa-triangle-exclamation" style={{ marginRight:"6px" }}></i>{error}
            </p>
          )}
        </div>

        {/* Instructions */}
        <div style={{ background:"rgba(201,168,76,0.08)", border:"1px solid rgba(201,168,76,0.2)", borderRadius:"16px", padding:"1.5rem" }}>
          <h3 style={{ fontSize:".9rem", color:"#c9a84c", marginBottom:"10px" }}>
            <i className="fa-solid fa-circle-info" style={{ marginRight:"6px" }}></i>Instructions
          </h3>
          <ol style={{ fontSize:".82rem", opacity:.7, lineHeight:2, paddingLeft:"16px", margin:0 }}>
            <li>Sélectionnez la commande à livrer dans la liste</li>
            <li>Mettez à jour le statut selon l'avancement</li>
            <li>Activez le GPS pour partager votre position en temps réel</li>
            <li>Le client voit votre position sur sa carte en direct</li>
            <li>Marquez "Livrée" une fois la livraison effectuée</li>
          </ol>
        </div>
      </div>
      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }`}</style>
    </div>
  );
}
