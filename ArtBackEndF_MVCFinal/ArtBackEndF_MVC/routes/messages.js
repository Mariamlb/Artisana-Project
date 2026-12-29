const express = require("express");
const router = express.Router();

const {
  sendMessage,
  getConversation,
  getConversations,
} = require("../controllers/MessageController");

const { authMiddleware } = require("../middleware/auth");

// Envoyer un message
router.post("/", authMiddleware, sendMessage);

// Liste des conversations de l'utilisateur connecté
router.get("/mes-conversations", authMiddleware, getConversations);

// Conversation avec un utilisateur
router.get("/conversation/:id", authMiddleware, getConversation);

module.exports = router;