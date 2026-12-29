const PanierModel  = require("../models/PanierModel");
const db = require("../config/db");

// GET /api/paniers/:idClient
async function getByClient(req, res) {
  try {
    const idClient = parseInt(req.params.idClient);
    if (req.user.id !== idClient && req.user.role !== "ADMIN") {
      return res.status(403).json({ message: "Accès refusé" });
    }

    const rows = await PanierModel.findByClient(idClient);
    res.json(rows.map(r => {
      let images = [];
      try { images = r.images ? JSON.parse(r.images) : []; } catch {}
      return {
        id: r.id, id_produit: r.id_produit,
        quantite: r.quantite, nom: r.nom,
        prix: parseFloat(r.prix_snapshot || r.prix),
        image: images[0] || null,
        artisan: r.artisan, stock: r.stock,
      };
    }));
  } catch (err) {
    console.error("getByClient panier error:", err);
    res.status(500).json({ message: "Erreur serveur" });
  }
}

// POST /api/paniers
async function add(req, res) {
  try {
    const { id_client, id_produit, quantite = 1 } = req.body;
    if (!id_produit) return res.status(400).json({ message: "id_produit requis" });

    const [prodRows] = await db.query(
      "SELECT prix, stock FROM produits WHERE id = ? AND actif = TRUE", [id_produit]
    );
    if (prodRows.length === 0) return res.status(404).json({ message: "Produit non trouvé" });

    const produit   = prodRows[0];
    const clientId  = id_client || req.user.id;
    const existing  = await PanierModel.findItem(clientId, id_produit);

    if (existing) {
      const newQty = existing.quantite + quantite;
      if (newQty > produit.stock) return res.status(400).json({ message: "Stock insuffisant" });
      await PanierModel.updateQuantite(existing.id, newQty);
      return res.json({ message: "Quantité mise à jour", id: existing.id });
    }

    if (quantite > produit.stock) return res.status(400).json({ message: "Stock insuffisant" });
    const id = await PanierModel.add(clientId, id_produit, quantite, produit.prix);
    res.status(201).json({ message: "Ajouté au panier", id });
  } catch (err) {
    console.error("add panier error:", err);
    res.status(500).json({ message: "Erreur serveur" });
  }
}

// PUT /api/paniers/:id
async function update(req, res) {
  try {
    const { quantite } = req.body;
    if (!quantite || quantite < 1) return res.status(400).json({ message: "Quantité invalide" });

    const item = await PanierModel.findItemById(req.params.id);
    if (!item) return res.status(404).json({ message: "Article non trouvé" });
    if (item.id_client !== req.user.id && req.user.role !== "ADMIN") {
      return res.status(403).json({ message: "Accès refusé" });
    }

    await PanierModel.updateQuantite(req.params.id, quantite);
    res.json({ message: "Quantité mise à jour" });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
}

// DELETE /api/paniers/:id
async function remove(req, res) {
  try {
    const item = await PanierModel.findItemById(req.params.id);
    if (!item) return res.status(404).json({ message: "Article non trouvé" });
    if (item.id_client !== req.user.id && req.user.role !== "ADMIN") {
      return res.status(403).json({ message: "Accès refusé" });
    }

    await PanierModel.remove(req.params.id);
    res.json({ message: "Article supprimé du panier" });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
}

module.exports = { getByClient, add, update, remove };
