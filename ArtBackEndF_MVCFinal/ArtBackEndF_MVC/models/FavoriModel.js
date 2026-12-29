const db = require("../config/db");

// Créer la table si elle n'existe pas
async function ensureTable() {
  await db.query(`
    CREATE TABLE IF NOT EXISTS favoris (
      id INT AUTO_INCREMENT PRIMARY KEY,
      id_client INT NOT NULL,
      id_produit INT NOT NULL,
      date_ajout TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE KEY unique_favori (id_client, id_produit),
      FOREIGN KEY (id_client) REFERENCES utilisateurs(id) ON DELETE CASCADE,
      FOREIGN KEY (id_produit) REFERENCES produits(id) ON DELETE CASCADE
    ) ENGINE=InnoDB
  `).catch(() => {});
}
ensureTable();

// Récupérer les favoris d'un client
async function findByClient(id_client) {
  const [rows] = await db.query(
    `SELECT f.id, p.id AS id_produit, p.nom, p.prix, p.images, p.description,
            a.boutique_nom AS artisan, a.region AS ville, a.note_moyenne AS rating
     FROM favoris f
     JOIN produits p ON f.id_produit = p.id
     JOIN artisans a ON p.id_artisan = a.id
     WHERE f.id_client = ? AND p.actif = TRUE`,
    [id_client]
  );
  return rows;
}

// Vérifier si favori existe
async function findItem(id_client, id_produit) {
  const [rows] = await db.query(
    "SELECT id FROM favoris WHERE id_client = ? AND id_produit = ?",
    [id_client, id_produit]
  );
  return rows[0] || null;
}

// Ajouter un favori
async function add(id_client, id_produit) {
  const [result] = await db.query(
    "INSERT IGNORE INTO favoris (id_client, id_produit) VALUES (?, ?)",
    [id_client, id_produit]
  );
  return result.insertId;
}

// Supprimer un favori
async function remove(id) {
  await db.query("DELETE FROM favoris WHERE id = ?", [id]);
}

// Trouver par ID
async function findById(id) {
  const [rows] = await db.query(
    "SELECT id, id_client FROM favoris WHERE id = ?", [id]
  );
  return rows[0] || null;
}

module.exports = { findByClient, findItem, add, remove, findById };
