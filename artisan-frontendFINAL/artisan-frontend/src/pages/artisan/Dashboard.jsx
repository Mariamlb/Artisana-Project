import React, { useEffect, useState } from "react";
import ArtisanLayout from "../../layouts/ArtisanLayout";
import CardStat from "../../components/CardStat";
import axios from "axios";
import "./Dashboard.css"; // Importation dial l-style l-jdid

export default function Dashboard() {
  // L-initialisation dyal l-state
  const [data, setData] = useState({ 
    stats: { produits: 0, commandes: 0, messages: 0, avis: 0 }, 
    latestOrders: [] 
  });
  
  const userInfos = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:8000/api/artisan/dashboard", {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        // Verificaton: khass res.data tkon object w fiha l-data
        if (res.data) {
          setData(res.data);
        }
      } catch (err) { 
        console.error("Erreur dashboard:", err); 
      }
    };
    fetchDashboard();
  }, []);

  return (
    <ArtisanLayout>
      <div className="dashboard-header">
        <h1 className="dashboard-title">Tableau de bord</h1>
        <p className="dashboard-subtitle">Bienvenue, {userInfos.prenom || "Artisan"} dans votre atelier numérique</p>
      </div>

      {/* Version sécurisée m9adda b (?.) w (|| 0) bash match-crashi-sh la page */}
      <div className="dashboard-grid">
        <CardStat title="Produits" value={(data?.stats?.produits ?? 0).toString()} />
        <CardStat title="Commandes" value={(data?.stats?.commandes ?? 0).toString()} />
        <CardStat title="Messages" value={(data?.stats?.messages ?? 0).toString()} />
        <CardStat title="Avis" value={(data?.stats?.avis ?? 0).toString()} />
      </div>

      <div className="dashboard-card-table">
        <h2 className="dashboard-section-title">Dernières commandes</h2>
        <table className="dashboard-table">
          <thead>
            <tr className="dashboard-tr-head">
              <th className="dashboard-th">Client</th>
              <th className="dashboard-th">Produit</th>
              <th className="dashboard-th">Statut</th>
            </tr>
          </thead>
          <tbody>
            {!data?.latestOrders || data.latestOrders.length === 0 ? (
              <tr>
                <td colSpan="3" className="dashboard-td-empty">Aucune commande pour le moment.</td>
              </tr>
            ) : (
              data.latestOrders.map((order) => (
                <tr key={order.id} className="dashboard-tr-body">
                  <td className="dashboard-td-client">{order.client_nom}</td>
                  <td>{order.produit_nom || `ID Produit: ${order.produit_id}`}</td>
                  <td>
                    <span className="dashboard-badge-status">
                      {order.statut}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </ArtisanLayout>
  );
}