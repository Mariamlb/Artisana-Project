const express = require("express");
const router  = express.Router();
const paniersController = require("../controllers/paniersController");
const { authMiddleware, verifToken, optionalAuth, isAdmin, isArtisan } = require("../middleware/auth");

router.get("/:idClient", authMiddleware, paniersController.getByClient);
router.post("/",         authMiddleware, paniersController.add);
router.put("/:id",       authMiddleware, paniersController.update);
router.delete("/:id",    authMiddleware, paniersController.remove);

module.exports = router;
