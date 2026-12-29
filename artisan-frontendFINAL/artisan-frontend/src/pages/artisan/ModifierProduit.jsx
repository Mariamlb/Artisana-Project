import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ArtisanLayout from "../../layouts/ArtisanLayout";
import axios from "axios";
import "./ModifierProduit.css"; // Importation dial l-style l-jdid

const ModifierProduit = () => {
    const { id } = useParams(); 
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        nom: "",
        description: "",
        id_categorie: "", 
        prix: "",
        stock: "0",       
        statut: "EN_ATTENTE" 
    });
    
    const [photoFile, setPhotoFile] = useState(null);
    const [currentPhoto, setCurrentPhoto] = useState(""); 
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProduit = async () => {
            try {
                const token = localStorage.getItem("token");
                const res = await axios.get(`http://localhost:8000/api/artisan/produits/${id}`, {
                    headers: { "Authorization": `Bearer ${token}` }
                });
                
                const p = res.data;
                
                setFormData({
                    nom: p.nom,
                    description: p.description,
                    id_categorie: p.id_categorie || "", 
                    prix: p.prix,
                    stock: p.stock || "0",
                    statut: p.statut || "EN_ATTENTE"
                });

                if (p.images) {
                    try {
                        const imgs = JSON.parse(p.images);
                        setCurrentPhoto(imgs[0] || "");
                    } catch (e) {
                        setCurrentPhoto(p.images); 
                    }
                }
            } catch (err) {
                console.error(err);
                setError("Impossible de charger les données du produit");
            }
        };
        fetchProduit();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleFileChange = (e) => {
        setPhotoFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const data = new FormData();
            data.append("nom", formData.nom);
            data.append("description", formData.description);
            data.append("id_categorie", formData.id_categorie);
            data.append("prix", formData.prix);
            data.append("stock", formData.stock);
            data.append("statut", formData.statut);
            
            if (photoFile) {
                data.append("photo", photoFile);
            }

            const token = localStorage.getItem("token");
            // 🟢 Reparihna l-port rje3 8000 hna ta howa dial l-API
            await axios.put(`http://localhost:8000/api/artisan/produits/${id}`, data, {
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "multipart/form-data"
                }
            });

            alert("Produit modifié avec succès ! 🎉");
            navigate("/artisan/produits");
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || "Erreur lors de la modification");
        } finally {
            setLoading(false);
        }
    };

    return (
        <ArtisanLayout>
            <div className="modifier-container">
                <h2 className="modifier-title">Modifier le Produit</h2>
                
                {error && <p className="modifier-error-box">{error}</p>}
                
                <form onSubmit={handleSubmit} className="modifier-form">
                    <div className="modifier-group">
                        <label className="modifier-label">Nom du produit :</label>
                        <input type="text" name="nom" value={formData.nom} onChange={handleChange} required className="modifier-input" />
                    </div>

                    <div className="modifier-group">
                        <label className="modifier-label">Description :</label>
                        <textarea name="description" value={formData.description} onChange={handleChange} required className="modifier-input modifier-textarea" />
                    </div>

                    <div className="modifier-group">
                        <label className="modifier-label">Catégorie :</label>
                        <select name="id_categorie" value={formData.id_categorie} onChange={handleChange} required className="modifier-input">
                            <option value="">-- Choisir une catégorie --</option>
                            <option value="1">Tissage</option>
                            <option value="2">Poterie</option>
                            <option value="3">Cuir</option>
                            <option value="4">Bois</option>
                        </select>
                    </div>

                    <div className="modifier-group">
                        <label className="modifier-label">Prix (DH) :</label>
                        <input type="number" name="prix" value={formData.prix} onChange={handleChange} required className="modifier-input" />
                    </div>

                    <div className="modifier-group">
                        <label className="modifier-label">Quantité en Stock :</label>
                        <input type="number" name="stock" value={formData.stock} onChange={handleChange} required className="modifier-input" />
                    </div>

                    <div className="modifier-group">
                        <label className="modifier-label">Photo actuelle :</label>
                        {currentPhoto && (
                            <img 
                                // 🟢 L-port rje3 8000 bsh t-charger l-photo nishan
                                src={currentPhoto.startsWith('http') ? currentPhoto : `http://localhost:8000/uploads/${currentPhoto}`} 
                                alt="Produit" 
                                width="120" 
                                height="120"
                                className="modifier-current-img"
                            />
                        )}
                        <label className="modifier-label" style={{ marginTop: "5px" }}>Changer la photo :</label>
                        <input type="file" accept="image/*" onChange={handleFileChange} className="modifier-file-input" />
                    </div>

                    <div className="modifier-group">
                        <label className="modifier-label">Statut de visibilité :</label>
                        <select name="statut" value={formData.statut} onChange={handleChange} className="modifier-input">
                            <option value="EN_ATTENTE">En attente de validation</option>
                            <option value="VALIDE">Validé (Visible)</option>
                            <option value="REJETE">Rejeté</option>
                        </select>
                    </div>

                    <button type="submit" disabled={loading} className="modifier-submit-btn">
                        {loading ? "Modification en cours..." : "Sauvegarder les modifications"}
                    </button>
                </form>
            </div>
        </ArtisanLayout>
    );
};

export default ModifierProduit;