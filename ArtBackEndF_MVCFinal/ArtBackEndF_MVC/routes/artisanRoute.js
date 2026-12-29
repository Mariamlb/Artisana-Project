const express = require('express');
const router = express.Router();
const artisanController = require('../controllers/artisanController'); 

const { authMiddleware, verifToken, optionalAuth, isAdmin, isArtisan } = require("../middleware/auth");
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); 
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

// Toutes les routes ici nécessitent d'être connecté en tant qu'Artisan
router.use(verifToken, isArtisan);

// Dashboard
router.get('/dashboard', artisanController.getDashboard);

// Produits
router.get('/produits', artisanController.getProducts);
router.post('/produits', upload.single('photo'), artisanController.addProduct); 
router.put('/produits/:id', upload.single('photo'), artisanController.updateProduct); 
router.delete('/produits/:id', artisanController.deleteProduct);
router.get('/produits/:id', artisanController.getProductById);

// Commandes
router.get('/commandes', artisanController.getOrders);
router.put('/commandes/livree/:id_ligne', artisanController.markAsDelivered);

// Messages
router.get('/messages', artisanController.getChatMessages);
router.post('/messages', artisanController.sendChatMessage);

// Avis
router.get('/avis', artisanController.getReviews);

// Profil (🔴 M9add daba b Multer upload)
router.get('/profil', artisanController.getProfil);
router.put('/profil', upload.single('photo'), artisanController.updateProfil); // 🟢 Zdna upload.single hna!

module.exports = router;