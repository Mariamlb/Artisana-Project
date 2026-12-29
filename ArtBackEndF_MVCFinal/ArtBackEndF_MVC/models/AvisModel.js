const db = require("../config/db");

// Récupérer les avis d'un produit
async function findByProduit(id_produit) {
  const [rows] = await db.query(
    `SELECT a.id, a.note, a.commentaire, a.reponse_artisan, a.date_avis,
            u.nom, u.prenom, u.photo
     FROM avis a
     JOIN utilisateurs u ON a.id_client = u.id
     WHERE a.id_produit = ? AND a.valide = TRUE
     ORDER BY a.date_avis DESC`,
    [id_produit]
  );
  return rows;
}

// Vérifier si avis existe déjà
async function findExisting(id_client, id_produit) {
  const [rows] = await db.query(
    "SELECT id FROM avis WHERE id_client = ? AND id_produit = ?",
    [id_client, id_produit]
  );
  return rows[0] || null;
}

// Créer un avis
async function create({ id_client, id_artisan, id_produit, id_commande, note, commentaire }) {
  const [result] = await db.query(
    `INSERT INTO avis (id_client, id_artisan, id_produit, id_commande, note, commentaire, valide)
     VALUES (?, ?, ?, ?, ?, ?, TRUE)`,
    [id_client, id_artisan, id_produit, id_commande, note, commentaire || null]
  );
  return result.insertId;
}

// Mettre à jour la note moyenne d'un artisan
async function updateNoteMoyenne(id_artisan) {
  await db.query(
    `UPDATE artisans SET note_moyenne = (
      SELECT AVG(note) FROM avis WHERE id_artisan = ? AND valide = TRUE
    ) WHERE id = ?`,
    [id_artisan, id_artisan]
  );
}

module.exports = { findByProduit, findExisting, create, updateNoteMoyenne };
