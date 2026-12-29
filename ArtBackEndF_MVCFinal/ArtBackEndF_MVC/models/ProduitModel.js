const db = require("../config/db");

// Récupérer tous les produits avec filtres
async function findAll({ search, city, category, maxPrice, minPrice } = {}) {
  let query = `
    SELECT 
      p.id, p.nom, p.description, p.prix, p.stock, p.statut,
      p.images, p.delai_fabrication, p.date_ajout, p.nb_vues, p.nb_ventes, p.slug,
      a.boutique_nom, a.specialite, a.region AS ville, a.verifie AS verified,
      a.note_moyenne, a.photo_profil,
      c.nom AS categorie,
      u.nom AS artisan_nom, u.prenom AS artisan_prenom,
      COALESCE(AVG(av.note), 0) AS rating,
      COUNT(DISTINCT av.id) AS nb_avis
    FROM produits p
    JOIN artisans a ON p.id_artisan = a.id
    JOIN utilisateurs u ON a.id_utilisateur = u.id
    JOIN categories c ON p.id_categorie = c.id
    LEFT JOIN avis av ON av.id_produit = p.id AND av.valide = TRUE
    WHERE p.actif = TRUE AND p.statut IN ('APPROUVE','disponible','actif')
  `;
  const params = [];

  if (search) {
    query += ` AND (p.nom LIKE ? OR a.boutique_nom LIKE ? OR c.nom LIKE ? OR p.description LIKE ?)`;
    const s = `%${search}%`;
    params.push(s, s, s, s);
  }
  if (city)     { query += ` AND a.region LIKE ?`;  params.push(`%${city}%`); }
  if (category) { query += ` AND c.nom LIKE ?`;     params.push(`%${category}%`); }
  if (maxPrice) { query += ` AND p.prix <= ?`;      params.push(Number(maxPrice)); }
  if (minPrice) { query += ` AND p.prix >= ?`;      params.push(Number(minPrice)); }

  query += ` GROUP BY p.id ORDER BY p.date_ajout DESC`;

  const [rows] = await db.query(query, params);
  return rows;
}

// Récupérer un produit par ID
async function findById(id) {
  const [rows] = await db.query(
    `SELECT 
      p.*, a.boutique_nom, a.region AS ville, a.verifie AS verified,
      a.note_moyenne, a.photo_profil, a.description AS artisan_bio,
      c.nom AS categorie,
      u.nom AS artisan_nom, u.prenom AS artisan_prenom,
      COALESCE(AVG(av.note), 0) AS rating,
      COUNT(DISTINCT av.id) AS nb_avis
     FROM produits p
     JOIN artisans a ON p.id_artisan = a.id
     JOIN utilisateurs u ON a.id_utilisateur = u.id
     JOIN categories c ON p.id_categorie = c.id
     LEFT JOIN avis av ON av.id_produit = p.id AND av.valide = TRUE
     WHERE p.id = ? AND p.actif = TRUE
     GROUP BY p.id`,
    [id]
  );
  return rows[0] || null;
}

// Incrémenter les vues
async function incrementVues(id) {
  await db.query("UPDATE produits SET nb_vues = nb_vues + 1 WHERE id = ?", [id]);
}

// Compter les produits
async function count() {
  const [rows] = await db.query("SELECT COUNT(*) AS cnt FROM produits");
  return rows[0].cnt;
}

module.exports = { findAll, findById, incrementVues, count };
