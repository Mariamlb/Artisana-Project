const AdminModel = require('../models/adminModel');

// 1. DASHBOARD
// 1. DASHBOARD (f adminController.js)
exports.getDashboard = async (req, res) => {
    try {
        const stats = await AdminModel.getDashboardStats();
        // Sifto l-stats direct kima rj3at mn l-model
        res.status(200).json(stats);
    } catch (error) {
        res.status(500).json({ message: "Erreur lors du chargement des statistiques admin", error: error.message });
    }
};

// 2. ARTISANS: GET ALL
exports.getArtisans = async (req, res) => {
    try {
        const artisans = await AdminModel.getAllArtisans();
        res.status(200).json(artisans || []);
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la récupération des artisans", error: error.message });
    }
};

// 2. ARTISANS: DELETE
exports.deleteArtisan = async (req, res) => {
    try {
        const { id_utilisateur } = req.params;
        
        // Verfication sghira au cas où
        if (!id_utilisateur) {
            return res.status(400).json({ message: "L'identifiant de l'artisan est requis" });
        }

        const success = await AdminModel.deleteArtisan(id_utilisateur);
        if (!success) {
            return res.status(404).json({ message: "Artisan introuvable ou action impossible" });
        }
        res.status(200).json({ message: "Artisan et tous ses produits ont été supprimés définitivement !" });
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la suppression de l'artisan", error: error.message });
    }
};

// 3. UTILISATEURS: GET ALL
exports.getUsers = async (req, res) => {
    try {
        const users = await AdminModel.getAllUsers();
        res.status(200).json(users || []);
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la récupération des utilisateurs", error: error.message });
    }
};

// 4. COMMANDES: GET ALL
exports.getOrders = async (req, res) => {
    try {
        const orders = await AdminModel.getAllOrders();
        res.status(200).json(orders || []);
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la récupération des commandes", error: error.message });
    }
};