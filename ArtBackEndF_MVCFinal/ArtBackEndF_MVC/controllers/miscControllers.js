const MessageModel = require("../models/MessageModel");
const AvisModel    = require("../models/AvisModel");
const FavoriModel  = require("../models/FavoriModel");
const LivreurModel = require("../models/LivreurModel");
const CommandeModel = require("../models/CommandeModel");
const db = require("../config/db");

// ══════════════════════════════════════════
// MESSAGES
// ══════════════════════════════════════════

async function sendMessage(req, res) {
  try {
    const { id_destinataire, contenu, id_produit, sujet } = req.body;
    if (!id_destinataire || !contenu) {
      return res.status(400).json({ message: "Destinataire et contenu requis" });
    }

    const [destRows] = await db.query(
      "SELECT id FROM utilisateurs WHERE id = ? AND actif = TRUE", [id_destinataire]
    );
    if (destRows.length === 0) return res.status(404).json({ message: "Destinataire non trouvé" });

    const id = await MessageModel.create({
      id_expediteur: req.user.id, id_destinataire, contenu, sujet, id_produit
    });

    // Notification
    await db.query(
      "INSERT INTO notifications (id_utilisateur, type, contenu, reference_id, reference_type) VALUES (?, 'MESSAGE', ?, ?, 'message')",
      [id_destinataire, `Nouveau message de ${req.user.prenom} ${req.user.nom}`, id]
    );

    res.status(201).json({ message: "Message envoyé", id });
  } catch (err) {
    console.error("sendMessage error:", err);
    res.status(500).json({ message: "Erreur serveur" });
  }
}

async function getConversation(req, res) {
  try {
    const { id1, id2 } = req.params;
    if (req.user.id !== parseInt(id1) && req.user.id !== parseInt(id2) && req.user.role !== "ADMIN") {
      return res.status(403).json({ message: "Accès refusé" });
    }

    const rows = await MessageModel.findConversation(id1, id2);
    await MessageModel.markAsRead(req.user.id, id1 === String(req.user.id) ? id2 : id1);

    res.json(rows.map(m => ({
      id: m.id, from: m.id_expediteur === parseInt(id1) ? "user" : "artisan",
      text: m.contenu, time: m.date_envoi, lu: m.lu,
      expediteur: `${m.exp_prenom} ${m.exp_nom}`,
      sujet: m.sujet, produit_nom: m.produit_nom,
    })));
  } catch (err) {
    console.error("getConversation error:", err);
    res.status(500).json({ message: "Erreur serveur" });
  }
}

async function getMesConversations(req, res) {
  try {
    const rows = await MessageModel.findConversations(req.user.id);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
}

// ══════════════════════════════════════════
// AVIS
// ══════════════════════════════════════════

async function getAvisProduit(req, res) {
  try {
    const rows = await AvisModel.findByProduit(req.params.produitId);
    res.json(rows.map(r => ({
      _id: r.id, id: r.id, note: r.note,
      commentaire: r.commentaire, reponse_artisan: r.reponse_artisan,
      createdAt: r.date_avis,
      nom_utilisateur: `${r.prenom} ${r.nom}`, photo: r.photo,
    })));
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
}

async function addAvis(req, res) {
  try {
    const id_produit = req.body.id_produit || req.body.produitId;
    const { note, commentaire, id_commande } = req.body;

    if (!id_produit || !note) return res.status(400).json({ message: "Produit et note requis" });
    if (note < 1 || note > 5)  return res.status(400).json({ message: "Note entre 1 et 5" });

    const [prodRows] = await db.query(
      "SELECT id, id_artisan FROM produits WHERE id = ? AND actif = TRUE", [id_produit]
    );
    if (prodRows.length === 0) return res.status(404).json({ message: "Produit non trouvé" });

    const existing = await AvisModel.findExisting(req.user.id, id_produit);
    if (existing) return res.status(409).json({ message: "Vous avez déjà laissé un avis pour ce produit" });

    const id_artisan = prodRows[0].id_artisan;
    let cmdId = id_commande;
    if (!cmdId) {
      const [cmdRows] = await db.query(
        `SELECT c.id FROM commandes c JOIN lignes_commande lc ON lc.id_commande = c.id
         WHERE c.id_client = ? AND lc.id_produit = ? LIMIT 1`,
        [req.user.id, id_produit]
      );
cmdId = cmdRows.length > 0 ? cmdRows[0].id : null;    }

    const id = await AvisModel.create({ id_client: req.user.id, id_artisan, id_produit, id_commande: cmdId, note, commentaire });
    await AvisModel.updateNoteMoyenne(id_artisan);

    res.status(201).json({
      _id: id, id, note, commentaire,
      nom_utilisateur: `${req.user.prenom} ${req.user.nom}`,
      createdAt: new Date(),
    });
  } catch (err) {
    console.error("addAvis error:", err);
    res.status(500).json({ message: "Erreur serveur" });
  }
}

// ══════════════════════════════════════════
// FAVORIS
// ══════════════════════════════════════════

async function getFavoris(req, res) {
  try {
    const idClient = parseInt(req.params.idClient);
    if (req.user.id !== idClient && req.user.role !== "ADMIN") {
      return res.status(403).json({ message: "Accès refusé" });
    }
    const rows = await FavoriModel.findByClient(idClient);
    res.json(rows.map(r => {
      let images = [];
      try { images = r.images ? JSON.parse(r.images) : []; } catch {}
      return {
        id: r.id, id_produit: r.id_produit, nom: r.nom,
        prix: parseFloat(r.prix), image: images[0] || null,
        artisan: r.artisan, ville: r.ville, rating: parseFloat(r.rating || 0),
      };
    }));
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
}

async function addFavori(req, res) {
  try {
    const { id_client, id_produit } = req.body;
    if (!id_produit) return res.status(400).json({ message: "id_produit requis" });
    const id = await FavoriModel.add(id_client || req.user.id, id_produit);
    res.status(201).json({ message: "Ajouté aux favoris", id });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
}

async function toggleFavori(req, res) {
  try {
    const { id_client, id_produit } = req.body;
    const clientId = id_client || req.user.id;
    const existing = await FavoriModel.findItem(clientId, id_produit);
    if (existing) {
      await FavoriModel.remove(existing.id);
      return res.json({ action: "removed", message: "Retiré des favoris" });
    }
    const id = await FavoriModel.add(clientId, id_produit);
    res.json({ action: "added", message: "Ajouté aux favoris", id });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
}

async function removeFavori(req, res) {
  try {
    const favori = await FavoriModel.findById(req.params.id);
    if (!favori) return res.status(404).json({ message: "Favori non trouvé" });
    if (favori.id_client !== req.user.id && req.user.role !== "ADMIN") {
      return res.status(403).json({ message: "Accès refusé" });
    }
    await FavoriModel.remove(req.params.id);
    res.json({ message: "Supprimé des favoris" });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
}

// ══════════════════════════════════════════
// LIVREUR
// ══════════════════════════════════════════

async function updatePosition(req, res) {
  try {
    const { reference, lat, lng, statut } = req.body;
    if (!reference || !lat || !lng) {
      return res.status(400).json({ message: "reference, lat, lng requis" });
    }

    const commande = await LivreurModel.findCommandeByRef(reference);
    if (!commande) return res.status(404).json({ message: "Commande non trouvée" });

    await LivreurModel.upsertPosition(commande.id, lat, lng, statut);

    if (statut) {
      await CommandeModel.updateStatut(commande.id, statut.toUpperCase().replace(/ /g, "_"));
      await db.query("UPDATE livraisons SET statut = ? WHERE id_commande = ?",
        [statut.toUpperCase(), commande.id]);
    }

    res.json({ message: "Position mise à jour" });
  } catch (err) {
    console.error("updatePosition error:", err);
    res.status(500).json({ message: "Erreur serveur" });
  }
}

async function getPosition(req, res) {
  try {
    const position = await LivreurModel.findPositionByRef(req.params.reference);
    if (!position) return res.json({ lat: null, lng: null, statut: null });
    res.json({ lat: parseFloat(position.lat), lng: parseFloat(position.lng), statut: position.statut, updated_at: position.updated_at });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
}

async function getCommandesLivraison(req, res) {
  try {
    const rows = await CommandeModel.findEnLivraison();
    res.json(rows.map(r => {
      let adresse = {};
      try { adresse = r.adresse_livraison ? JSON.parse(r.adresse_livraison) : {}; } catch (err){
        console.error("Erreur envoi message:", err.response?.data || err.message);
       alert("Impossible d'envoyer le message. Vérifiez votre connexion.");
      }
      return { id: r.id, reference: r.reference, statut: r.statut?.toLowerCase(), adresse, client: `${r.prenom} ${r.nom}`, telephone: r.telephone, total: parseFloat(r.total_ttc || 0) };
    }));
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
}

module.exports = {
  sendMessage, getConversation, getMesConversations,
  getAvisProduit, addAvis,
  getFavoris, addFavori, toggleFavori, removeFavori,
  updatePosition, getPosition, getCommandesLivraison,
};
