import React, { useEffect, useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import CardStat from "../../components/CardStat";
import axios from "axios";
import "./DashboardAdmin.css"; // Importation dial l-style l-jdid

export default function DashboardAdmin() {
  // Initialisation sécurisée pour éviter le crash au premier rendu
  const [stats, setStats] = useState({ artisans: 0, produits: 0, commandes: 0, clients: 0 });

  useEffect(() => {
    const fetchAdminStats = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:8000/api/admin/dashboard", {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        // Verifier si la réponse contient directement les données ou un objet stats
        if (res.data) {
          setStats(res.data);
        }
      } catch (err) {
        console.error("Erreur stats admin:", err);
      }
    };
    fetchAdminStats();
  }, []);

  return (
    <AdminLayout>
      <div className="mb-10">
        <h1 className="admin-title">Dashboard Admin</h1>
        <p className="admin-subtitle">Gestion complète de la plateforme artisanale</p>
      </div>

      {/* Utilisation du Nullish Coalescing (?? 0) pour sécuriser l'affichage avant le toString */}
      <div className="admin-stats-grid">
        <CardStat title="Artisans" value={(stats?.artisans ?? 0).toString()} />
        <CardStat title="Produits" value={(stats?.produits ?? 0).toString()} />
        <CardStat title="Commandes" value={(stats?.commandes ?? 0).toString()} />
        <CardStat title="Clients" value={(stats?.clients ?? 0).toString()} />
      </div>
    </AdminLayout>
  );
}