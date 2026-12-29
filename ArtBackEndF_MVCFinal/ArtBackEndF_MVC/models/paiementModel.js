const db = require("../config/db");

const Paiement = {
  create: (data, callback) => {
    const sql = `
      INSERT INTO paiements
      (id_commande, montant, statut, ref_passerelle, mode_paiement, date_paiement, recu_pdf, montant_rembourse)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
      sql,
      [
        data.id_commande,
        data.montant,
        data.statut,
        data.ref_passerelle,
        data.mode_paiement,
        data.date_paiement,
        data.recu_pdf,
        data.montant_rembourse,
      ],
      callback
    );
  },

  getAll: (callback) => {
    db.query("SELECT * FROM paiements", callback);
  },

  getById: (id, callback) => {
    db.query(
      "SELECT * FROM paiements WHERE id=?",
      [id],
      callback
    );
  },
};

module.exports = Paiement;