const express = require("express");
const router  = express.Router();
const commandesController = require("../controllers/commandesController");
const { authMiddleware, verifToken, optionalAuth, isAdmin, isArtisan } = require("../middleware/auth");


router.post("/",             authMiddleware, commandesController.create);
router.get("/mes-commandes", authMiddleware, commandesController.getMesCommandes);
router.get("/:id",           authMiddleware, commandesController.getById);
router.get("/:id/tracking",  authMiddleware, commandesController.getTracking);

module.exports = router;
