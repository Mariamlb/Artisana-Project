const db = require('../config/db');

const AuthModel = {
    // 🟢 VERSION CORRIGÉE: 100% m9adda m3a les colonnes dyal la base de données dyalk
    findByEmail: async (email) => {
        try {
            const query = `
                SELECT 
                    u.id, u.nom, u.prenom, u.email, u.mot_de_passe, u.role, u.telephone, u.photo,
                    a.id AS id_artisan, a.boutique_nom, a.specialite, a.region, a.description, a.photo_profil, a.verifie
                FROM utilisateurs u
                LEFT JOIN artisans a ON u.id = a.id_utilisateur
                WHERE u.email = ?
            `;
            const [rows] = await db.query(query, [email]);
            return rows[0];
        } catch (error) {
            console.error("Erreur SQL dans findByEmail:", error);
            throw error;
        }
    },

    // Inscription Artisan kima 3ndk nishan fl-base
    createArtisanUser: async (userData, artisanData) => {
        const connection = await db.getConnection();
        try {
            await connection.beginTransaction();

            // 1. Insertion dans la table utilisateurs (fih photo w telephone)
            const queryUser = `
                INSERT INTO utilisateurs (nom, prenom, email, mot_de_passe, role, telephone, photo) 
                VALUES (?, ?, ?, ?, 'ARTISAN', ?, ?)
            `;
            const [userResult] = await connection.query(queryUser, [
                userData.nom, 
                userData.prenom, 
                userData.email, 
                userData.mot_de_passe,
                userData.telephone || null,
                userData.photo || null
            ]);

            const id_utilisateur = userResult.insertId;

            // 2. Insertion dans la table artisans (fih photo_profil o description)
            const queryArtisan = `
                INSERT INTO artisans (id_utilisateur, boutique_nom, specialite, region, description, photo_profil) 
                VALUES (?, ?, ?, ?, ?, ?)
            `;
            await connection.query(queryArtisan, [
                id_utilisateur, 
                artisanData.boutique_nom, 
                artisanData.specialite, 
                artisanData.region,
                artisanData.description || null,
                artisanData.photo_profil || null
            ]);

            await connection.commit();
            return id_utilisateur;
        } catch (error) {
            await connection.rollback();
            throw error;
        } finally {
            connection.release();
        }
    }
};

module.exports = AuthModel;