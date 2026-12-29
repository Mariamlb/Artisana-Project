import React, { useEffect, useState } from "react";
import ArtisanLayout from "../../layouts/ArtisanLayout";
import axios from "axios";
import "./Commandes.css"; // Importation dial l-style l-jdid

export default function Commandes() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:8000/api/artisan/commandes", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(res.data);
    } catch (err) { 
      console.error("Erreur commandes:", err); 
    }
  };

  useEffect(() => { fetchOrders(); }, []);

  const handleDeliver = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(`http://localhost:8000/api/artisan/commandes/${id}`, { statut: "Expédiée" }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchOrders(); 
    } catch (err) { 
      console.error("Erreur statut livraison:", err); 
    }
  };

  return (
    <ArtisanLayout>
      <h1 className="commandes-title">Commandes</h1>
      
      <div className="commandes-card-table">
        <table className="commandes-table">
          <thead>
            <tr className="commandes-tr-head">
              <th className="commandes-th">Client</th>
              <th className="commandes-th">Produit</th>
              <th className="commandes-th">Statut</th>
              <th className="commandes-th">Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan="4" className="commandes-td-empty">Aucune commande reçue pour le moment.</td>
              </tr>
            ) : (
              orders.map(order => (
                <tr key={order.id} className="commandes-tr-body">
                  <td className="commandes-td-client">{order.client_nom}</td>
                  <td className="commandes-td-produit">{order.produit_nom}</td>
                  <td>
                    <span className={`badge-order-status ${order.statut === 'Expédiée' ? 'status-expediee' : 'status-en-attente'}`}>
                      {order.statut}
                    </span>
                  </td>
                  <td>
                    {order.statut !== "Expédiée" && (
                      <button onClick={() => handleDeliver(order.id)} className="btn-mark-delivered">
                        Marquer Expédiée
                      </button>
                    )}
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