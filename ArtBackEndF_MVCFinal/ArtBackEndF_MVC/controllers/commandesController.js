const CommandeModel = require("../models/CommandeModel");
const PanierModel   = require("../models/PanierModel");
const db            = require("../config/db");

// Générer référence unique
function genRef() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let ref = "CMD-";
  for (let i = 0; i < 5; i++) ref += chars[Math.floor(Math.random() * chars.length)];
  return ref;
}


// POST /api/commandes
async function create(req, res) {
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();

    const { items, adresse_livraison, mode_paiement = "carte", note_commande, frais_livraison = 50 } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Panier vide" });
    }

    // Vérifier stock et calculer total
    let total_ht = 0;
    const lignes = [];

    for (const item of items) {
      const [prodRows] = await conn.query(
        "SELECT id, prix, stock, id_artisan FROM produits WHERE id = ? AND actif = TRUE",
        [item.id_produit || item.id]
      );
      if (prodRows.length === 0) throw new Error(`Produit introuvable`);

      const prod = prodRows[0];
      const qty  = item.quantite || item.qty || 1;
      if (prod.stock < qty) throw new Error(`Stock insuffisant pour "${prod.id}"`);

      const sousTotal = prod.prix * qty;
      total_ht += sousTotal;
      lignes.push({ id_produit: prod.id, id_artisan: prod.id_artisan, quantite: qty, prix_unitaire: prod.prix, sous_total: sousTotal });
    }

    const total_ttc  = total_ht + parseFloat(frais_livraison);
    const commission = total_ht * 0.05;
    const reference  = genRef();

    // Créer la commande
    const id_commande = await CommandeModel.create({
      id_client: req.user.id, total_ht, frais_livraison, total_ttc,
      mode_paiement, adresse_livraison, note_commande, commission, reference
    }, conn);

    // Créer les lignes + décrémenter stock
    for (const ligne of lignes) {
      await CommandeModel.addLigne({ id_commande, ...ligne }, conn);
      await CommandeModel.decrementStock(ligne.id_produit, ligne.quantite, conn);
    }
    const statutPaiement =
  mode_paiement === "cash"
    ? "EN_ATTENTE"
    : "PAYE";

const datePaiement =
  mode_paiement === "cash"
    ? null
    : new Date();
    // Créer paiement
    await conn.query(
  `INSERT INTO paiements
   (id_commande, montant, statut, mode_paiement, date_paiement)
   VALUES (?, ?, ?, ?, ?)`,
  [
    id_commande,
    total_ttc,
    statutPaiement,
    mode_paiement,
    datePaiement
  ]
);

    // Créer livraison
    await conn.query(
      "INSERT INTO livraisons (id_commande, mode, statut, adresse, frais) VALUES (?, 'standard', 'EN_ATTENTE', ?, ?)",
      [id_commande, JSON.stringify(adresse_livraison), frais_livraison]
    );

    // Vider le panier
    await PanierModel.clear(req.user.id, conn);

    // Notification
    await conn.query(
      "INSERT INTO notifications (id_utilisateur, type, contenu, reference_id, reference_type) VALUES (?, 'COMMANDE', ?, ?, 'commande')",
      [req.user.id, `Commande ${reference} créée avec succès !`, id_commande]
    );

    await conn.commit();
    res.status(201).json({ message: "Commande créée", id: id_commande, reference, total_ttc });

  } catch (err) {
    await conn.rollback();
    console.error("create commande error:", err);
    res.status(500).json({ message: err.message || "Erreur serveur" });
  } finally {
    conn.release();
  }
}

// GET /api/commandes/mes-commandes
async function getMesCommandes(req, res) {
  try {
    const rows = await CommandeModel.findByClient(req.user.id);

    const formatted = rows.map(c => {
      let items = [];
      try {
        items = (c.items || []).map(i => {
          let images = [];
          try { images = i.image ? JSON.parse(i.image) : []; } catch {}
          return { ...i, image: images[0] || null };
        });
      } catch {}
      let adresse = {};
      try { adresse = c.adresse_livraison ? JSON.parse(c.adresse_livraison) : {}; } catch {}

      return {
        _id: c.id, id: c.id,
        code_commande: c.reference,
        statut: c.statut ? c.statut.toLowerCase() : "en_attente",
        total: parseFloat(c.total_ttc || 0),
        createdAt: c.date_creation,
        items, adresse_livraison: adresse,
      };
    });

    res.json(formatted);
  } catch (err) {
    console.error("getMesCommandes error:", err);
    res.status(500).json({ message: "Erreur serveur" });
  }
}

// GET /api/commandes/:id
async function getById(req, res) {
  try {
    const commande = await CommandeModel.findById(req.params.id);
    if (!commande) return res.status(404).json({ message: "Commande non trouvée" });

    const lignes = await CommandeModel.findLignes(req.params.id);

    let adresse = {};
    try { adresse = commande.adresse_livraison ? JSON.parse(commande.adresse_livraison) : {}; } catch {}

    res.json({
      ...commande,
      adresse_livraison: adresse,
      statut: commande.statut ? commande.statut.toLowerCase() : "en_attente",
      items: lignes.map(l => {
        let images = [];
        try { images = l.images ? JSON.parse(l.images) : []; } catch {}
        return { ...l, image: images[0] };
      }),
    });
  } catch (err) {
    console.error("getById commande error:", err);
    res.status(500).json({ message: "Erreur serveur" });
  }
}

// GET /api/commandes/:id/tracking
async function getTracking(req, res) {
  try {
    const commande = await CommandeModel.findById(req.params.id);
    if (!commande) return res.status(404).json({ message: "Commande non trouvée" });

    const statut = commande.statut ? commande.statut.toLowerCase() : "en_attente";
    const STEPS  = ["en_attente","confirmee","en_preparation","expediee","en_livraison","livree"];
    const LABELS = {
      en_attente:     "Commande reçue",
      confirmee:      "Confirmée par l'artisan",
      en_preparation: "Préparation à l'atelier",
      expediee:       "Remis au transporteur",
      en_livraison:   "Livreur en route",
      livree:         "Livré avec succès",
    };

    const stepIdx  = STEPS.indexOf(statut);
    const tracking = STEPS.slice(0, stepIdx + 1).map((s, i) => ({
      statut: s,
      message: LABELS[s],
      date: new Date(new Date(commande.date_creation).getTime() + i * 24 * 3600000),
      localisation: { lat: 33.5731, lng: -7.5898 },
    }));

    res.json({ statut, reference: commande.reference, tracking, num_suivi: commande.num_suivi, transporteur: commande.transporteur });
  } catch (err) {
    console.error("getTracking error:", err);
    res.status(500).json({ message: "Erreur serveur" });
  }
}

module.exports = { create, getMesCommandes, getById, getTracking };
