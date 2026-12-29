const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
// ✅ Dans toutes tes routes — un seul import
const { authMiddleware, verifToken, optionalAuth, isAdmin, isArtisan } = require("../middleware/auth");

// Sécurité: Uniquement accessible par l'Admin connecté
router.use(verifToken, isAdmin);

// Dashboard stats
router.get('/dashboard', adminController.getDashboard);

// Gestion des artisans
router.get('/artisans', adminController.getArtisans);
router.delete('/artisans/:id_utilisateur', adminController.deleteArtisan);

// Liste de tous les utilisateurs
router.get('/utilisateurs', adminController.getUsers);

// Liste de toutes les commandes globales
router.get('/commandes', adminController.getOrders);

module.exports = router;