const express = require("express");
const router  = express.Router();
const { getFavoris, addFavori, toggleFavori, removeFavori } = require("../controllers/miscControllers");
const { authMiddleware, verifToken, optionalAuth, isAdmin, isArtisan } = require("../middleware/auth");

router.get("/:idClient", authMiddleware, getFavoris);
router.post("/",         authMiddleware, addFavori);
router.post("/toggle",   authMiddleware, toggleFavori);
router.delete("/:id",    authMiddleware, removeFavori);

module.exports = router;
