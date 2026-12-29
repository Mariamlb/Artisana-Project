const db = require("../config/db");

// Envoyer un message
async function create({ id_expediteur, id_destinataire, contenu, sujet, id_produit }) {
  const [result] = await db.query(
    `INSERT INTO messages (id_expediteur, id_destinataire, id_produit, contenu, sujet, type_message)
     VALUES (?, ?, ?, ?, ?, 'NORMAL')`,
    [id_expediteur, id_destinataire, id_produit || null, contenu, sujet || null]
  );
  return result.insertId;
}

// Récupérer une conversation entre deux utilisateurs
async function findConversation(id1, id2) {
  const [rows] = await db.query(
    `SELECT m.id, m.contenu, m.date_envoi, m.lu, m.sujet, m.id_produit,
            m.id_expediteur, m.id_destinataire,
            u.nom AS exp_nom, u.prenom AS exp_prenom, u.photo AS exp_photo,
            p.nom AS produit_nom
     FROM messages m
     JOIN utilisateurs u ON m.id_expediteur = u.id
     LEFT JOIN produits p ON m.id_produit = p.id
     WHERE (m.id_expediteur = ? AND m.id_destinataire = ?)
        OR (m.id_expediteur = ? AND m.id_destinataire = ?)
     ORDER BY m.date_envoi ASC`,
    [id1, id2, id2, id1]
  );
  return rows;
}

// Marquer messages comme lus
async function markAsRead(id_destinataire, id_expediteur) {
  await db.query(
    "UPDATE messages SET lu = TRUE WHERE id_destinataire = ? AND id_expediteur = ? AND lu = FALSE",
    [id_destinataire, id_expediteur]
  );
}

// Liste des conversations d'un utilisateur
async function findConversations(id_utilisateur) {
  const [rows] = await db.query(
    `SELECT 
      CASE WHEN m.id_expediteur = ? THEN m.id_destinataire ELSE m.id_expediteur END AS interlocuteur_id,
      u.nom, u.prenom, u.photo,
      MAX(m.date_envoi) AS derniere_date,
      SUM(CASE WHEN m.id_destinataire = ? AND m.lu = FALSE THEN 1 ELSE 0 END) AS non_lus
     FROM messages m
     JOIN utilisateurs u ON u.id = CASE WHEN m.id_expediteur = ? THEN m.id_destinataire ELSE m.id_expediteur END
     WHERE m.id_expediteur = ? OR m.id_destinataire = ?
     GROUP BY interlocuteur_id
     ORDER BY derniere_date DESC`,
    [id_utilisateur, id_utilisateur, id_utilisateur, id_utilisateur, id_utilisateur]
  );
  return rows;
}

module.exports = { create, findConversation, markAsRead, findConversations };
