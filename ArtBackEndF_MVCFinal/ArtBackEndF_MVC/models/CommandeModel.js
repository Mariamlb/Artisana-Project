const db = require("../config/db");

// Créer une commande (retourne la connexion pour transaction)
async function create({ id_client, total_ht, frais_livraison, total_ttc, mode_paiement, adresse_livraison, note_commande, commission, reference }, conn) {
  const [result] = await conn.query(
    `INSERT INTO commandes (id_client, statut, total_ht, frais_livraison, total_ttc, mode_paiement, adresse_livraison, note_commande, commission, reference)
     VALUES (?, 'EN_ATTENTE', ?, ?, ?, ?, ?, ?, ?, ?)`,
    [id_client, total_ht, frais_livraison, total_ttc, mode_paiement, JSON.stringify(adresse_livraison), note_commande, commission, reference]
  );
  return result.insertId;
}

// Ajouter une ligne de commande
async function addLigne({ id_commande, id_produit, id_artisan, quantite, prix_unitaire, sous_total }, conn) {
  await conn.query(
    `INSERT INTO lignes_commande (id_commande, id_produit, id_artisan, quantite, prix_unitaire, statut_artisan, sous_total)
     VALUES (?, ?, ?, ?, ?, 'EN_ATTENTE', ?)`,
    [id_commande, id_produit, id_artisan, quantite, prix_unitaire, sous_total]
  );
}

// Décrémenter le stock d'un produit
async function decrementStock(id_produit, quantite, conn) {
  await conn.query(
    "UPDATE produits SET stock = stock - ?, nb_ventes = nb_ventes + ? WHERE id = ?",
    [quantite, quantite, id_produit]
  );
}

// Récupérer les commandes d'un client
async function findByClient(id_client) {
  const [rows] = await db.query(
    `SELECT c.id, c.reference, c.statut, c.total_ttc, c.date_creation, c.adresse_livraison,
            c.mode_paiement, c.frais_livraison,
            JSON_ARRAYAGG(JSON_OBJECT(
              'id', lc.id,
              'nom', p.nom,
              'image', p.images,
              'quantite', lc.quantite,
              'prix', lc.prix_unitaire,
              'sous_total', lc.sous_total,
              'statut_artisan', lc.statut_artisan
            )) AS items
     FROM commandes c
     LEFT JOIN lignes_commande lc ON lc.id_commande = c.id
     LEFT JOIN produits p ON lc.id_produit = p.id
     WHERE c.id_client = ?
     GROUP BY c.id
     ORDER BY c.date_creation DESC`,
    [id_client]
  );
  return rows;
}

// Récupérer une commande par ID
async function findById(id) {
  const [rows] = await db.query(
    `SELECT c.*, l.num_suivi, l.transporteur, l.statut AS statut_livraison,
            l.date_expedition, l.date_livraison
     FROM commandes c
     LEFT JOIN livraisons l ON l.id_commande = c.id
     WHERE c.id = ?`,
    [id]
  );
  return rows[0] || null;
}

// Récupérer les lignes d'une commande
async function findLignes(id_commande) {
  const [rows] = await db.query(
    `SELECT lc.*, p.nom, p.images, a.boutique_nom AS artisan
     FROM lignes_commande lc
     JOIN produits p ON lc.id_produit = p.id
     JOIN artisans a ON lc.id_artisan = a.id
     WHERE lc.id_commande = ?`,
    [id_commande]
  );
  return rows;
}

// Mettre à jour le statut
async function updateStatut(id, statut) {
  await db.query("UPDATE commandes SET statut = ? WHERE id = ?", [statut, id]);
}

// Commandes en livraison (pour livreur)
async function findEnLivraison() {
  const [rows] = await db.query(
    `SELECT c.id, c.reference, c.statut, c.adresse_livraison, c.total_ttc,
            u.nom, u.prenom, u.telephone
     FROM commandes c
     JOIN utilisateurs u ON c.id_client = u.id
     WHERE c.statut IN ('EXPEDIEE','EN_LIVRAISON','CONFIRMEE','EN_PREPARATION')
     ORDER BY c.date_creation DESC`
  );
  return rows;
}

module.exports = {
  create, addLigne, decrementStock,
  findByClient, findById, findLignes,
  updateStatut, findEnLivraison,
};
