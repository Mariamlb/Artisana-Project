const express = require("express");
const router  = express.Router();
const { updatePosition, getPosition, getCommandesLivraison } = require("../controllers/miscControllers");

router.post("/position",           updatePosition);
router.get("/position/:reference", getPosition);
router.get("/commandes",           getCommandesLivraison);

module.exports = router;
