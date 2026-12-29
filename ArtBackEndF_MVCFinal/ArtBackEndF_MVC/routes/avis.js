const express = require("express");
const router  = express.Router();
const { getAvisProduit, addAvis } = require("../controllers/miscControllers");
const { authMiddleware, verifToken, optionalAuth, isAdmin, isArtisan } = require("../middleware/auth");


router.get("/produit/:produitId", optionalAuth,   getAvisProduit);
router.post("/",                  authMiddleware, addAvis);

module.exports = router;
