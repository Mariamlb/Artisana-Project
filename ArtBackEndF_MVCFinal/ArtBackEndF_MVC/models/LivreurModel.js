const db = require("../config/db");

// Créer la table si elle n'existe pas
async function ensureTable() {
  await db.query(`
    CREATE TABLE IF NOT EXISTS localisation_livreur (
      id INT AUTO_INCREMENT PRIMARY KEY,
      id_commande INT NOT NULL,
      lat DECIMAL(10,7) NOT NULL,
      lng DECIMAL(10,7) NOT NULL,
      statut VARCHAR(50) DEFAULT 'en_livraison',
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      UNIQUE KEY unique_commande (id_commande)
    ) ENGINE=InnoDB
  `).catch(() => {});
}
ensureTable();

// Trouver une commande par référence
async function findCommandeByRef(reference) {
  const [rows] = await db.query(
    "SELECT id, statut FROM commandes WHERE reference = ?",
    [reference]
  );
  return rows[0] || null;
}

// Mettre à jour ou créer la position du livreur
async function upsertPosition(id_commande, lat, lng, statut) {
  await db.query(
    `INSERT INTO localisation_livreur (id_commande, lat, lng, statut)
     VALUES (?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE lat = VALUES(lat), lng = VALUES(lng), statut = VALUES(statut), updated_at = NOW()`,
    [id_commande, lat, lng, statut || "en_livraison"]
  );
}

// Récupérer la position par référence commande
async function findPositionByRef(reference) {
  const [rows] = await db.query(
    `SELECT ll.lat, ll.lng, ll.statut, ll.updated_at
     FROM localisation_livreur ll
     JOIN commandes c ON ll.id_commande = c.id
     WHERE c.reference = ?`,
    [reference]
  );
  return rows[0] || null;
}

module.exports = { findCommandeByRef, upsertPosition, findPositionByRef };
