const express = require("express");
const router  = express.Router();
const produitsController = require("../controllers/produitsController");
const { authMiddleware, verifToken, optionalAuth, isAdmin, isArtisan } = require("../middleware/auth");

router.get("/",      optionalAuth, produitsController.getAll);
router.get("/:id",               produitsController.getById);
router.post("/seed",             produitsController.seed);

module.exports = router;
