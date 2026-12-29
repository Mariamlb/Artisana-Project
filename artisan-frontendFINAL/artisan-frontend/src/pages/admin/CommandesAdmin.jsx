import React, { useEffect, useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import axios from "axios";
import "./CommandesAdmin.css"; // Importation dial l-style l-jdid

export default function CommandesAdmin() {
  const [commandes, setCommandes] = useState([]);

  useEffect(() => {
    const fetchAllCommandes = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:8000/api/admin/commandes", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setCommandes(res.data);
      } catch (err) {
        console.error("Erreur fetch global commandes:", err);
      }
    };
    fetchAllCommandes();
  }, []);

  return (
    <AdminLayout>
      <h1 className="commandes-title">Gestion Commandes</h1>
      <p className="commandes-subtitle">Suivi des transactions et de l'héritage artisanal marocain.</p>
      
      <div className="table-container">
        <table className="commandes-table">
          <thead>
            <tr>
              <th className="commandes-th">Client</th>
              <th className="commandes-th">Produit</th>
              <th className="commandes-th">Artisan</th>
              <th className="commandes-th">Total (MAD)</th>
              <th className="commandes-th">Statut</th>
            </tr>
          </thead>
          <tbody className="commandes-tbody">
            {commandes.length === 0 ? (
              <tr>
                <td colSpan="5" className="commandes-empty-row">
                  Aucune commande globale enregistrée.
                </td>
              </tr>
            ) : (
              commandes.map((order) => (
                <tr key={order.id} className="commandes-tr">
                  <td className="commandes-td client-name">{order.client_nom}</td>
                  <td className="commandes-td product-name">{order.produit_nom}</td>
                  <td className="commandes-td artisan-name">
                    {order.artisan_nom || `ID: ${order.artisan_id}`}
                  </td>
                  <td className="commandes-td order-total">
                    {order.total || order.prix} MAD
                  </td>
                  <td className="commandes-td">
                    <span className={`status-badge ${order.statut === 'Expédiée' ? 'status-expediee' : 'status-pending'}`}>
                      {order.statut}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}