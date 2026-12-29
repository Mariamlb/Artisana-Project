const express = require("express");

const router = express.Router();

const paiementController = require("../controllers/paiementController");

router.post("/", paiementController.createPaiement);

module.exports = router;