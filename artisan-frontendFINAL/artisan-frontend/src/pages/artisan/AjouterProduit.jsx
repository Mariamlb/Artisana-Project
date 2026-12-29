import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import ArtisanLayout from "../../layouts/ArtisanLayout";
import axios from "axios";
import { Upload } from "lucide-react"; 
import "./AjouterProduit.css"; // Importation dial l-style l-jdid

const AjouterProduit = () => {
    const navigate = useNavigate();
    const fileInputRef = useRef(null); 
    const [formData, setFormData] = useState({
        nom: "",
        description: "",
        categorie: "", 
        prix: "",
        statut: "actif", 
        dispo: true 
    });
    const [photoFile, setPhotoFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleCheckboxChange = (e) => {
        setFormData({ ...formData, dispo: e.target.checked });
    };

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setPhotoFile(e.target.files[0]);
        }
    };

    const handleCustomBtnClick = () => {
        fileInputRef.current.click();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const data = new FormData();
            data.append("nom", formData.nom);
            data.append("description", formData.description);
            data.append("categorie", formData.categorie); 
            data.append("prix", formData.prix);
            data.append("statut", formData.statut);
            data.append("dispo", formData.dispo ? 1 : 0); 
            
            if (photoFile) {
                data.append("photo", photoFile);
            }

            const token = localStorage.getItem("token");
            await axios.post("http://localhost:8000/api/artisan/produits", data, {
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "multipart/form-data" 
                }
            });

            alert("Produit créé avec succès ! 🎉");
            navigate("/artisan/produits"); 
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || "Erreur lors de l'ajout du produit");
        } finally {
            document.documentElement.scrollTop = 0;
            setLoading(false);
        }
    };

    return (
        <ArtisanLayout>
            <div className="mb-8">
                <h1 className="add-prod-title">Ajouter un Nouveau Produit</h1>
                <p className="add-prod-subtitle">Mettez en valeur vos créations artisanales sur la plateforme</p>
            </div>

            <div className="add-prod-card">
                {error && (
                    <div className="add-prod-error">
                        {error}
                    </div>
                )}
                
                <form className="add-prod-form" onSubmit={handleSubmit}>
                    
                    <div className="md-col-span-2">
                        <label className="add-prod-label">Nom du produit</label>
                        <input 
                            type="text" 
                            name="nom" 
                            className="add-prod-input" 
                            placeholder="Ex: Tapis Zayan fait main" 
                            value={formData.nom} 
                            onChange={handleChange} 
                            required 
                        />
                    </div>

                    <div className="md-col-span-2">
                        <label className="add-prod-label">Description</label>
                        <textarea 
                            name="description" 
                            rows="4" 
                            className="add-prod-input" 
                            placeholder="Racontez l'histoire et les détails de cette pièce unique..." 
                            value={formData.description} 
                            onChange={handleChange} 
                            required 
                        />
                    </div>

                    <div>
                        <label className="add-prod-label">Catégorie</label>
                        <select 
                            name="categorie" 
                            className="add-prod-input" 
                            value={formData.categorie} 
                            onChange={handleChange} 
                            required
                        >
                            <option value="">-- Choisir une catégorie --</option>
                            <option value="1">Tissage (Zarbiya)</option>
                            <option value="2">Poterie (Fekhar)</option>
                            <option value="3">Cuir (Jeld)</option>
                            <option value="4">Bois (Kheb)</option>
                        </select>
                    </div>

                    <div>
                        <label className="add-prod-label">Prix (DH)</label>
                        <input 
                            type="number" 
                            name="prix" 
                            className="add-prod-input" 
                            placeholder="0.00" 
                            value={formData.prix} 
                            onChange={handleChange} 
                            required 
                        />
                    </div>

                    <div>
                        <label className="add-prod-label">Statut</label>
                        <select 
                            name="statut" 
                            className="add-prod-input" 
                            value={formData.statut} 
                            onChange={handleChange}
                        >
                            <option value="actif">Actif (Visible)</option>
                            <option value="inactif">Inactif (Masthour)</option>
                        </select>
                    </div>

                    <div>
                        <label className="add-prod-label">Photo du produit</label>
                        
                        <input 
                            type="file" 
                            ref={fileInputRef}
                            accept="image/*" 
                            onChange={handleFileChange}
                            className="hidden" 
                        />

                        <div onClick={handleCustomBtnClick} className="add-prod-file-btn">
                            <Upload size={18} />
                            Choisir une image
                        </div>

                        {photoFile && (
                            <p className="add-prod-file-name">
                                📁 {photoFile.name}
                            </p>
                        )}
                    </div>

                    <div className="md-col-span-2 add-prod-checkbox-row">
                        <input 
                            type="checkbox" 
                            id="dispo" 
                            checked={formData.dispo} 
                            onChange={handleCheckboxChange}
                            className="add-prod-checkbox" 
                        />
                        <label htmlFor="dispo" className="add-prod-checkbox-label">
                            Produit Disponible en Stock
                        </label>
                    </div>

                    <div className="md-col-span-2 pt-4">
                        <button type="submit" className="add-prod-submit-btn" disabled={loading}>
                            {loading ? "Création en cours..." : "Ajouter le Produit"}
                        </button>
                    </div>

                </form>
            </div>
        </ArtisanLayout>
    );
};

export default AjouterProduit;