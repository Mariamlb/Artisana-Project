const db = require("../config/db");

// Trouver un utilisateur par email
async function findByEmail(email) {
  const [rows] = await db.query(
    "SELECT * FROM utilisateurs WHERE email = ? AND actif = TRUE",
    [email]
  );
  return rows[0] || null;
}

// Trouver un utilisateur par ID
async function findById(id) {
  const [rows] = await db.query(
    "SELECT id, nom, prenom, email, role, telephone, photo, date_inscription FROM utilisateurs WHERE id = ?",
    [id]
  );
  return rows[0] || null;
}

// Créer un utilisateur
async function create({ nom, prenom, email, motDePasse, telephone }) {
  const [result] = await db.query(
    `INSERT INTO utilisateurs (nom, prenom, email, mot_de_passe, role, telephone, actif)
     VALUES (?, ?, ?, ?, 'CLIENT', ?, TRUE)`,
    [nom, prenom, email, motDePasse, telephone || null]
  );
  return result.insertId;
}

// Vérifier si email existe
async function emailExists(email) {
  const [rows] = await db.query(
    "SELECT id FROM utilisateurs WHERE email = ?",
    [email]
  );
  return rows.length > 0;
}

// Sauvegarder le refresh token
async function saveRefreshToken(id, token) {
  await db.query(
    "UPDATE utilisateurs SET refresh_token = ? WHERE id = ?",
    [token, id]
  );
}

// Supprimer le refresh token (logout)
async function clearRefreshToken(id) {
  await db.query(
    "UPDATE utilisateurs SET refresh_token = NULL WHERE id = ?",
    [id]
  );
}

module.exports = {
  findByEmail,
  findById,
  create,
  emailExists,
  saveRefreshToken,
  clearRefreshToken,
};
