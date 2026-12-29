const db = require('../config/db'); 

const ArtisanModel = {
    // 1. DASHBOARD: Stats
    getDashboardStats: async (userId) => {
        try {
            const [artisan] = await db.query(
                `SELECT u.nom, u.prenom, a.id as id_artisan, a.boutique_nom 
                 FROM utilisateurs u 
                 JOIN artisans a ON u.id = a.id_utilisateur 
                 WHERE u.id = ?`, [userId]
            );
            if (artisan.length === 0) return null;

            const idArtisan = artisan[0].id_artisan;

            const [produits] = await db.query(
                `SELECT COUNT(*) as produits FROM produits WHERE id_artisan = ?`, [idArtisan]
            );

            const [commandes] = await db.query(
                `SELECT COUNT(DISTINCT id_commande) as commandes 
                 FROM lignes_commande WHERE id_artisan = ?`, [idArtisan]
            );

            const [messages] = await db.query(
                `SELECT COUNT(*) as messages FROM messages WHERE id_destinataire = ?`, [userId]
            );

            const [avis] = await db.query(
                `SELECT COUNT(*) as avis FROM avis WHERE id_artisan = ?`, [idArtisan]
            );

            return {
                welcome: `${artisan[0].prenom} ${artisan[0].nom}`,
                boutique_nom: artisan[0].boutique_nom,
                stats: {
                    produits: produits[0].produits,
                    commandes: commandes[0].commandes,
                    messages: messages[0].messages,
                    avis: avis[0].avis
                }
            };
        } catch (error) {
            throw error;
        }
    },

    // 2. PRODUITS
    getProductsByUserId: async (userId) => {
        try {
            const query = `
                SELECT p.*, c.nom as categorie_nom 
                FROM produits p
                JOIN artisans a ON p.id_artisan = a.id
                LEFT JOIN categories c ON p.id_categorie = c.id
                WHERE a.id_utilisateur = ? 
                ORDER BY p.date_ajout DESC
            `;
            const [products] = await db.query(query, [userId]);
            return products;
        } catch (error) {
            throw error;
        }
    },

    getProductById: async (id_produit) => {
        try {
            const query = `
                SELECT p.*, c.nom as categorie_nom 
                FROM produits p
                LEFT JOIN categories c ON p.id_categorie = c.id
                WHERE p.id = ?
            `;
            const [rows] = await db.query(query, [id_produit]);
            return rows[0]; 
        } catch (error) {
            throw error;
        }
    },

    addProduct: async (userId, productData) => {
        try {
            const [artisan] = await db.query('SELECT id FROM artisans WHERE id_utilisateur = ?', [userId]);
            if (artisan.length === 0) throw new Error("Artisan non trouvé");
            
            const id_artisan = artisan[0].id;
            const finalImage = productData.imageFilename ? productData.imageFilename : "default-placeholder.jpg";
            const imagesJson = JSON.stringify([finalImage]);
            const slug = productData.nom.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now();

            const query = `
                INSERT INTO produits (id_artisan, id_categorie, nom, description, prix, stock, images, slug, statut)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            `;

            const [result] = await db.query(query, [
                id_artisan, productData.id_categorie, productData.nom, productData.description, 
                productData.prix, productData.stock, imagesJson, slug, productData.statut || 'EN_ATTENTE'
            ]);

            return result.insertId;
        } catch (error) {
            console.error("Erreur SQL dans addProduct:", error);
            throw error;
        }
    },

    updateProduct: async (id_produit, userId, productData) => {
        try {
            const [artisan] = await db.query('SELECT id FROM artisans WHERE id_utilisateur = ?', [userId]);
            if (artisan.length === 0) return false;
            const id_artisan = artisan[0].id;
            const slug = productData.nom.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now();

            let query = `UPDATE produits SET nom = ?, id_categorie = ?, description = ?, prix = ?, stock = ?, statut = ?, slug = ?`;
            let params = [productData.nom, productData.id_categorie, productData.description, productData.prix, productData.stock, productData.statut, slug];

            if (productData.images) {
                query += `, images = ? `;
                params.push(productData.images);
            }

            query += ` WHERE id = ? AND id_artisan = ?`;
            params.push(id_produit, id_artisan);

            const [result] = await db.query(query, params);
            return result.affectedRows > 0;
        } catch (error) {
            console.error("Erreur SQL dans updateProduct:", error);
            throw error;
        }
    },

    deleteProduct: async (id_produit, userId) => {
        try {
            const [artisan] = await db.query('SELECT id FROM artisans WHERE id_utilisateur = ?', [userId]);
            if (artisan.length === 0) return false;
            const [result] = await db.query('DELETE FROM produits WHERE id = ? AND id_artisan = ?', [id_produit, artisan[0].id]);
            return result.affectedRows > 0;
        } catch (error) {
            throw error;
        }
    },

    // 3. COMMANDES
    getOrdersByUserId: async (userId) => {
        try {
            const query = `
                SELECT lc.id as id_ligne, lc.quantite, lc.prix_unitaire, lc.statut_artisan, lc.id_commande,
                       p.nom as produit_nom, p.images, u.nom as client_nom, u.prenom as client_prenom, 
                       c.adresse_livraison, c.date_creation
                FROM lignes_commande lc
                JOIN produits p ON lc.id_produit = p.id
                JOIN artisans a ON lc.id_artisan = a.id
                JOIN commandes c ON lc.id_commande = c.id
                JOIN utilisateurs u ON c.id_client = u.id
                WHERE a.id_utilisateur = ? ORDER BY c.date_creation DESC
            `;
            const [orders] = await db.query(query, [userId]);
            return orders;
        } catch (error) {
            throw error;
        }
    },

    updateOrderLineStatus: async (ligneId, userId) => {
        try {
            const [check] = await db.query(
                `SELECT lc.id FROM lignes_commande lc JOIN artisans a ON lc.id_artisan = a.id WHERE lc.id = ? AND a.id_utilisateur = ?`, 
                [ligneId, userId]
            );
            if (check.length === 0) return false;
            await db.query("UPDATE lignes_commande SET statut_artisan = 'LIVREE', date_statut = CURRENT_TIMESTAMP WHERE id = ?", [ligneId]);
            return true;
        } catch (error) {
            throw error;
        }
    },

    // 4. MESSAGES
    getMessages: async (userId) => {
        try {
            const query = `SELECT m.*, u.nom as exp_nom, u.prenom as exp_prenom FROM messages m JOIN utilisateurs u ON m.id_expediteur = u.id WHERE m.id_destinataire = ? OR m.id_expediteur = ? ORDER BY m.date_envoi ASC`;
            const [msgs] = await db.query(query, [userId, userId]);
            return msgs;
        } catch (error) {
            throw error;
        }
    },

    sendMessage: async (id_expediteur, id_destinataire, contenu) => {
        try {
            const [result] = await db.query(`INSERT INTO messages (id_expediteur, id_destinataire, contenu) VALUES (?, ?, ?)`, [id_expediteur, id_destinataire, contenu]);
            return result.insertId;
        } catch (error) {
            throw error;
        }
    },

    // 5. AVIS
    getReviewsByUserId: async (userId) => {
        try {
            const query = `SELECT av.*, u.nom as client_nom, u.prenom as client_prenom, p.nom as produit_nom FROM avis av JOIN artisans a ON av.id_artisan = a.id JOIN utilisateurs u ON av.id_client = u.id JOIN produits p ON av.id_produit = p.id WHERE a.id_utilisateur = ? ORDER BY av.date_avis DESC`;
            const [reviews] = await db.query(query, [userId]);
            return reviews;
        } catch (error) {
            throw error;
        }
    },

    // 6. PROFIL
    getProfilInfo: async (userId) => {
        try {
            const query = `SELECT u.nom, u.prenom, u.email, u.telephone, u.photo, a.boutique_nom, a.specialite, a.region, a.description, a.photo_profil FROM utilisateurs u LEFT JOIN artisans a ON u.id = a.id_utilisateur WHERE u.id = ?`;
            const [profil] = await db.query(query, [userId]);
            return profil[0];
        } catch (error) {
            throw error;
        }
    },

    updateProfil: async (userId, data) => {
        const connection = await db.getConnection();
        try {
            await connection.beginTransaction();
            await connection.query(`UPDATE utilisateurs SET nom = ?, prenom = ?, telephone = ?, photo = ? WHERE id = ?`, [data.nom, data.prenom, data.telephone, data.photo, userId]);
            await connection.query(`UPDATE artisans SET boutique_nom = ?, specialite = ?, region = ?, description = ?, photo_profil = ? WHERE id_utilisateur = ?`, [data.boutique_nom, data.specialite, data.region, data.description, data.photo || data.photo_profil, userId]);
            await connection.commit();
            return true;
        } catch (error) {
            await connection.rollback();
            throw error;
        } finally {
            connection.release();
        }
    }
};

module.exports = ArtisanModel;