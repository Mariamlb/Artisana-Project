const ArtisanModel = require('../models/artisanModel'); 
const db = require('../config/db')

// 1. DASHBOARD
exports.getDashboard = async (req, res) => {
    try {
        const userId = req.user?.id || req.user?.id_utilisateur; 
        if (!userId) return res.status(401).json({ message: "Utilisateur non identifié" });

        const stats = await ArtisanModel.getDashboardStats(userId);
        if (!stats) return res.status(404).json({ message: "Artisan non trouvé" });
        res.status(200).json(stats);
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur", error: error.message });
    }
};

// 2. PRODUITS: Ajouter (Version Corrigée & Sécurisée)


exports.addProduct = async (req, res) => {
    // 🟢 1. أول حاجة نديرو طلة ف الـ Terminal نشوفو أشنو واصل للـ السيرفر
    console.log("=== DEBUG ADD PRODUCT ===");
    console.log("Body reçu:", req.body);
    console.log("Fichier reçu (Multer):", req.file);
    console.log("User connecté (depuis Token):", req.user);

    try {
        const { nom, description, categorie, prix, statut, dispo } = req.body;
        
        // 🟢 2. حماية: نأكدو واش الـ user والـ id_artisan كاينين أصلاً
        if (!req.user) {
            return res.status(401).json({ message: "Utilisateur non authentifié ou token invalide" });
        }
        
        // هنا كنشوفو واش مسمي id_artisan أو غير id (على حساب الـ Token اللي تسيفا ف الـ Login)
        const id_artisan = req.user.id_artisan || req.user.id; 

        if (!id_artisan) {
            return res.status(400).json({ message: "Impossible de trouver l'ID de l'artisan connecté" });
        }

        // 3. إدارة مسار التصويرة
        let imagePath = null;
        if (req.file) {
            imagePath = `uploads/${req.file.filename}`;
        } else {
            imagePath = `uploads/default-product.png`; 
        }

        // 4. الـ Query المطابقة مع قاعدة البيانات ديالك
        const query = `
            INSERT INTO produits (
                id_artisan, 
                id_categorie, 
                nom, 
                description, 
                prix, 
                stock, 
                statut, 
                images, 
                actif, 
                delai_fabrication
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;

        const [result] = await db.query(query, [
            id_artisan,
            categorie,                        
            nom,                              
            description,                      
            prix,                             
            dispo == "true" || dispo == 1 ? 1 : 0, // تأمين الـ boolean اللّي جاي من الـ FormData
            statut || 'actif',                
            imagePath,                        
            1,                                
            0                                 
        ]);

        res.status(201).json({
            message: "Produit créé avec succès ! 🎉",
            productId: result.insertId,
            product: { id: result.insertId, nom, images: imagePath }
        });

    } catch (error) {
        // 🟢 هنا غايتطبع الخطأ الحقيقي اللّي حابس السيرفر بالميليمتر!
        console.error("❌ ERREUR SQL EXACTE:", error.message);
        console.error(error);
        res.status(500).json({ message: "Erreur serveur lors de l'ajout du produit", error: error.message });
    }
};

// 2. PRODUITS: Afficher (Récupération des produits)
exports.getProducts = async (req, res) => {
    try {
        const id_utilisateur = req.user?.id || req.user?.id_utilisateur;
        if (!id_utilisateur) return res.status(401).json({ message: "Utilisateur non identifié" });
        
        const produits = await ArtisanModel.getProductsByUserId(id_utilisateur);
        return res.status(200).json(produits);
    } catch (error) {
        console.error("Erreur Backend getProducts:", error);
        return res.status(500).json({ message: "Erreur lors de la récupération des produits." });
    }
};

// 2. PRODUITS: Jib wa7d b l-ID
exports.getProductById = async (req, res) => {
    try {
        const { id } = req.params;
        const produit = await ArtisanModel.getProductById(id);
        
        if (!produit) {
            return res.status(404).json({ message: "Produit introuvable" });
        }
        
        res.status(200).json(produit);
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur", error: error.message });
    }
};

// 2. PRODUITS: Modifier
exports.updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user?.id || req.user?.id_utilisateur;
        if (!userId) return res.status(401).json({ message: "Utilisateur non identifié" });

        const { nom, id_categorie, description, prix, stock, statut } = req.body;

        const productData = {
            nom: nom,
            id_categorie: parseInt(id_categorie) || null,
            description: description,
            prix: parseFloat(prix) || 0,
            stock: parseInt(stock) || 0,
            statut: statut || 'EN_ATTENTE'
        };

        if (req.file) {
            productData.images = JSON.stringify([`/uploads/${req.file.filename}`]);
        }

        const success = await ArtisanModel.updateProduct(id, userId, productData);
        if (!success) {
            return res.status(403).json({ message: "Action impossible ou produit introuvable" });
        }
        
        res.status(200).json({ message: "Produit modifié avec succès ! 🎉" });
    } catch (error) {
        console.error("Erreur dans updateProduct (Controller):", error);
        res.status(500).json({ message: "Erreur serveur lors de la modification", error: error.message });
    }
};

// 2. PRODUITS: Supprimer
exports.deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user?.id || req.user?.id_utilisateur;
        const success = await ArtisanModel.deleteProduct(id, userId);
        if (!success) return res.status(403).json({ message: "Action impossible ou produit introuvable" });
        res.status(200).json({ message: "Produit supprimé définitivement ! 🗑️" });
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur", error: error.message });
    }
};

// 3. COMMANDES: Voir
exports.getOrders = async (req, res) => {
    try {
        const userId = req.user?.id || req.user?.id_utilisateur;
        const orders = await ArtisanModel.getOrdersByUserId(userId);
        res.status(200).json(orders || []);
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur", error: error.message });
    }
};

// 3. COMMANDES: Marquer Livrée
exports.markAsDelivered = async (req, res) => {
    try {
        const { id_ligne } = req.params;
        const userId = req.user?.id || req.user?.id_utilisateur;
        const success = await ArtisanModel.updateOrderLineStatus(id_ligne, userId);
        if (!success) return res.status(403).json({ message: "Mise à jour impossible" });
        res.status(200).json({ message: "Statut mis à jour !" });
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur", error: error.message });
    }
};

// 4. MESSAGES: Récupérer
exports.getChatMessages = async (req, res) => {
    try {
        const userId = req.user?.id || req.user?.id_utilisateur;
        const msgs = await ArtisanModel.getMessages(userId);
        res.status(200).json(msgs || []);
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur", error: error.message });
    }
};

// 4. MESSAGES: Envoyer
exports.sendChatMessage = async (req, res) => {
    try {
        const id_expediteur = req.user?.id || req.user?.id_utilisateur;
        const { id_destinataire, contenu } = req.body;
        const msgId = await ArtisanModel.sendMessage(id_expediteur, id_destinataire, contenu);
        res.status(201).json({ id: msgId, message: "Message envoyé !" });
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur", error: error.message });
    }
};

// 5. AVIS
exports.getReviews = async (req, res) => {
    try {
        const userId = req.user?.id || req.user?.id_utilisateur;
        const reviews = await ArtisanModel.getReviewsByUserId(userId);
        res.status(200).json(reviews || []);
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur", error: error.message });
    }
};

// 6. PROFIL: Voir
exports.getProfil = async (req, res) => {
    try {
        const userId = req.user?.id || req.user?.id_utilisateur;
        const profil = await ArtisanModel.getProfilInfo(userId);
        res.status(200).json(profil);
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur", error: error.message });
    }
};

// 6. PROFIL: Modifier
// 6. PROFIL: Modifier (Version Corrigée avec Multer)
exports.updateProfil = async (req, res) => {
    try {
        const userId = req.user?.id;
        await ArtisanModel.updateProfil(userId, req.body);
        
        // 🟢 N-rje3o l-data li t-modifat bach l-frontend y-t-haddath
        const updatedUser = await ArtisanModel.getProfilInfo(userId); 
        res.status(200).json(updatedUser); 
    } catch (error) {
        res.status(500).json({ message: "Erreur" });
    }
};