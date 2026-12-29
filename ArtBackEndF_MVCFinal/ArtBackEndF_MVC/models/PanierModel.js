const db = require("../config/db");

// Récupérer le panier d'un client
async function findByClient(id_client) {
  const [rows] = await db.query(
    `SELECT pa.id, pa.id_produit, pa.quantite, pa.prix_snapshot, pa.date_ajout,
            p.nom, p.prix, p.images, p.stock,
            a.boutique_nom AS artisan
     FROM paniers pa
     JOIN produits p ON pa.id_produit = p.id
     JOIN artisans a ON p.id_artisan = a.id
     WHERE pa.id_client = ? AND p.actif = TRUE`,
    [id_client]
  );
  return rows;
}

// Vérifier si article déjà dans le panier
async function findItem(id_client, id_produit) {
  const [rows] = await db.query(
    "SELECT id, quantite FROM paniers WHERE id_client = ? AND id_produit = ?",
    [id_client, id_produit]
  );
  return rows[0] || null;
}

// Ajouter un article
async function add(id_client, id_produit, quantite, prix) {
  const [result] = await db.query(
    "INSERT INTO paniers (id_client, id_produit, quantite, prix_snapshot) VALUES (?, ?, ?, ?)",
    [id_client, id_produit, quantite, prix]
  );
  return result.insertId;
}

// Mettre à jour la quantité
async function updateQuantite(id, quantite) {
  await db.query("UPDATE paniers SET quantite = ? WHERE id = ?", [quantite, id]);
}

// Supprimer un article
async function remove(id) {
  await db.query("DELETE FROM paniers WHERE id = ?", [id]);
}

// Vider le panier d'un client
async function clear(id_client, conn) {
  const q = conn || db;
  await q.query("DELETE FROM paniers WHERE id_client = ?", [id_client]);
}

// Trouver un article par ID
async function findItemById(id) {
  const [rows] = await db.query(
    "SELECT id, id_client, id_produit FROM paniers WHERE id = ?", [id]
  );
  return rows[0] || null;
}

module.exports = { findByClient, findItem, add, updateQuantite, remove, clear, findItemById };
