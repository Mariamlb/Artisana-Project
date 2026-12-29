import React, { useState, useEffect } from "react";
import ArtisanLayout from "../../layouts/ArtisanLayout";
import axios from "axios";
import { User } from "lucide-react";
import "./Profil.css"; // Importation dial l-style l-jdid

export default function Profil() {
  const [formData, setFormData] = useState({
    nom: "", prenom: "", email: "", telephone: "",
    photo: "", boutique_nom: "", specialite: "",
    region: "", description: ""
  });
  
  const [displayData, setDisplayData] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:8000/api/artisan/profil", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFormData(res.data);
      setDisplayData(res.data);
      localStorage.setItem("user", JSON.stringify(res.data));
    } catch (err) { 
      console.error("Erreur fetch:", err); 
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.put("http://localhost:8000/api/artisan/profil", formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setDisplayData(formData); 
      localStorage.setItem("user", JSON.stringify(formData));
      window.dispatchEvent(new Event("storage"));
      
      alert("Profil mis à jour avec succès ! 🎉");
    } catch (err) { 
      console.error(err);
      alert("Erreur lors de la modification."); 
    }
  };

  if (!displayData) return <div className="profil-loading">Chargement...</div>;

  return (
    <ArtisanLayout>
      <div className="mb-8">
        <h1 className="profil-title">Mon Profil</h1>
      </div>
      
      <div className="profil-card">
        <div className="profil-header-zone">
          <div className="profil-avatar-wrapper">
            {displayData.photo ? (
              <img src={displayData.photo} alt="Profil" className="profil-avatar-img" />
            ) : (
              <User size={48} className="profil-avatar-icon" />
            )}
          </div>
          <h2 className="profil-display-name">{displayData.prenom} {displayData.nom}</h2>
        </div>

        <form className="profil-form" onSubmit={handleSave}>
          <div>
            <label className="profil-label">Nom</label>
            <input name="nom" type="text" className="profil-input" value={formData.nom} onChange={handleInputChange} />
          </div>
          
          <div>
            <label className="profil-label">Prénom</label>
            <input name="prenom" type="text" className="profil-input" value={formData.prenom} onChange={handleInputChange} />
          </div>
          
          <div>
            <label className="profil-label">Email</label>
            <input type="email" className="profil-input" value={formData.email} disabled />
          </div>
          
          <div>
            <label className="profil-label">Téléphone</label>
            <input name="telephone" type="text" className="profil-input" value={formData.telephone} onChange={handleInputChange} />
          </div>
          
          <div className="profil-md-span-2">
            <label className="profil-label">URL Photo de Profil</label>
            <input name="photo" type="text" className="profil-input" value={formData.photo} onChange={handleInputChange} placeholder="https://..." />
          </div>
          
          <div>
            <label className="profil-label">Nom Boutique</label>
            <input name="boutique_nom" type="text" className="profil-input" value={formData.boutique_nom} onChange={handleInputChange} />
          </div>
          
          <div>
            <label className="profil-label">Spécialité</label>
            <input name="specialite" type="text" className="profil-input" value={formData.specialite} onChange={handleInputChange} />
          </div>
          
          <div>
            <label className="profil-label">Région</label>
            <input name="region" type="text" className="profil-input" value={formData.region} onChange={handleInputChange} />
          </div>
          
          <div className="profil-md-span-2">
            <label className="profil-label">Description</label>
            <textarea name="description" rows="4" className="profil-input" value={formData.description} onChange={handleInputChange} />
          </div>
          
          <button type="submit" className="profil-md-span-2 profil-submit-btn">Enregistrer</button>
        </form>
      </div>
    </ArtisanLayout>
  );
}