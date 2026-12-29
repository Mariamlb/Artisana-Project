const Paiement = require("../models/paiementModel");

exports.createPaiement = (req, res) => {

    const {
        id_commande,
        montant,
        mode_paiement
    } = req.body;

    const paiement = {
        id_commande,
        montant,
        mode_paiement,
        statut:
            mode_paiement === "cash"
                ? "en_attente"
                : "paye",

        ref_passerelle:
            mode_paiement === "cash"
                ? null
                : "PAY-" + Date.now(),

        date_paiement:
            mode_paiement === "cash"
                ? null
                : new Date(),

        recu_pdf: null,
        montant_rembourse: 0
    };

    Paiement.create(paiement,(err,result)=>{

        if(err){
            return res.status(500).json(err);
        }

        res.status(201).json({
            message:"Paiement enregistré",
            paiementId:result.insertId
        });

    });

};