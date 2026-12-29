const MessageModel = require("../models/MessageModel");

// POST /api/messages
async function sendMessage(req, res) {
  try {
    const { id_destinataire, contenu, sujet, id_produit } = req.body;

    if (!id_destinataire || !contenu) {
      return res.status(400).json({
        message: "Le destinataire et le contenu sont obligatoires."
      });
    }

    const id = await MessageModel.create({
      id_expediteur: req.user.id,
      id_destinataire,
      contenu,
      sujet,
      id_produit
    });

    res.status(201).json({
      message: "Message envoyé avec succès",
      id
    });

  } catch (err) {
    console.error("sendMessage:", err);
    res.status(500).json({
      message: "Erreur serveur"
    });
  }
}

async function getConversation(req, res) {
  try {
    const messages = await MessageModel.findConversation(
      req.user.id,
      req.params.id
    );

    await MessageModel.markAsRead(req.user.id, req.params.id);

    res.json(messages);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
}

async function getConversations(req, res) {
  try {
    const conversations = await MessageModel.findConversations(req.user.id);
    res.json(conversations);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
}

module.exports = {
  sendMessage,
  getConversation,
  getConversations
};