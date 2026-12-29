const db = require('../config/db');

const AdminModel = {
    // 1. DASHBOARD STATS: Corrigé pour renvoyer exactement ce que React attend
    getDashboardStats: async () => {
        try {
            // Count Artisans
            const [artisans] = await db.query("SELECT COUNT(*) as artisans FROM artisans");
            
            // Count Clients (les utilisateurs avec le rôle 'CLIENT')
            const [clients] = await db.query("SELECT COUNT(*) as clients FROM utilisateurs WHERE role = 'CLIENT'");
            
            // Count Commandes
            const [commandes] = await db.query("SELECT COUNT(*) as commandes FROM commandes");

            // 🟢 AJOUT: Count Produits (Bach mayb9ash ttal3 fih 0 f l-admin)
            const [produits] = await db.query("SELECT COUNT(*) as produits FROM produits").catch(() => [[{ produits: 0 }]]);

            return {
                artisans: artisans[0].artisans,
                clients: clients[0].clients,
                commandes: commandes[0].commandes,
                produits: produits[0].produits // Ghadi y-rj3 l-3adad dyal les produits nishan
            };
        } catch (error) {
            throw error;
        }
    },

    // 2. ARTISANS: Récupérer tous les artisans avec les infos de l'utilisateur
    getAllArtisans: async () => {
        try {
            const query = `
                SELECT a.id as id_artisan, a.boutique_nom, a.specialite, a.region, a.note_moyenne, a.verifie,
                       u.id as id_utilisateur, u.nom, u.prenom, u.email, u.telephone, u.date_inscription
                FROM artisans a
                JOIN utilisateurs u ON a.id_utilisateur = u.id
                ORDER BY u.date_inscription DESC
            `;
            const [rows] = await db.query(query);
            return rows;
        } catch (error) {
            throw error;
        }
    },

    // 2. ARTISANS: Supprimer un artisan (Cascade va supprimer l'utilisateur et sa boutique)
    deleteArtisan: async (id_utilisateur) => {
        try {
            const [result] = await db.query("DELETE FROM utilisateurs WHERE id = ? AND role = 'ARTISAN'", [id_utilisateur]);
            return result.affectedRows > 0;
        } catch (error) {
            throw error;
        }
    },

    // 3. UTILISATEURS: Récupérer tous les utilisateurs (Admin, Artisans, Clients)
    getAllUsers: async () => {
        try {
            const [rows] = await db.query(
                "SELECT id, nom, prenom, email, role, telephone, actif, date_inscription FROM utilisateurs ORDER BY date_inscription DESC"
            );
            return rows;
        } catch (error) {
            throw error;
        }
    },

    // 4. COMMANDES: Récupérer toutes les commandes de la plateforme avec détails du client
    getAllOrders: async () => {
        try {
            const query = `
                SELECT c.*, u.nom as client_nom, u.prenom as client_prenom, u.email as client_email
                FROM commandes c
                JOIN utilisateurs u ON c.id_client = u.id
                ORDER BY c.date_creation DESC
            `;
            const [rows] = await db.query(query);
            return rows;
        } catch (error) {
            throw error;
        }
    }
};

module.exports = AdminModel;