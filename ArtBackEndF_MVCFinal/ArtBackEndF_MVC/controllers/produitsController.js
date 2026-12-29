const ProduitModel = require("../models/ProduitModel");
const db = require("../config/db");
const bcrypt = require("bcryptjs");

// Formater un produit pour le frontend
function formatProduit(p) {
  let images = [];

  try {
    images = JSON.parse(p.images);
  } catch {
    if (p.images) {
      images = [p.images];
    }
  }

  images = images.map((img) => {
    if (img.startsWith("http")) return img;
    return `http://localhost:8000/${img.replace(/^\/+/, "")}`;
  });

  return {
    id: p.id,
    nom: p.nom,
    description: p.description,
    prix: parseFloat(p.prix),
    ancienPrix: parseFloat(p.prix) + 100,
    image: images[0] || "/uploads/default-product.jpg",
    images,
    boutique_nom: p.boutique_nom,
    artisan: p.boutique_nom,
    categorie: p.categorie,
    category: p.categorie,
    ville: p.ville || "Maroc",
    city: p.ville || "Maroc",
    verified: Boolean(p.verified),
    note_moyenne: Number(p.rating || 0).toFixed(1),
    rating: Number(p.rating || 0),
    nb_avis: p.nb_avis || 0,
    stock: p.stock,
    delai_fabrication: p.delai_fabrication,
    slug: p.slug,
  };
}

// GET /api/produits
async function getAll(req, res) {
  try {
    const { search, city, category, maxPrice, minPrice } = req.query;

    const produits = await ProduitModel.findAll({
      search,
      city,
      category,
      maxPrice,
      minPrice,
    });

    res.json(produits.map(formatProduit));
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Erreur serveur",
    });
  }
}

// GET /api/produits/:id
async function getById(req, res) {
  try {
    const produit = await ProduitModel.findById(req.params.id);

    if (!produit) {
      return res.status(404).json({
        message: "Produit introuvable",
      });
    }

    await ProduitModel.incrementVues(produit.id);

    res.json(formatProduit(produit));
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Erreur serveur",
    });
  }
}

// POST /api/seed
async function seed(req, res) {
  try {
    const nb = await ProduitModel.count();

    if (nb > 0) {
      return res.json({
        message: "Les données existent déjà.",
        seeded: false,
      });
    }

    // ======================
    // Catégories
    // ======================

    const categories = [
      ["Poterie", "poterie", "Poterie artisanale", "🏺"],
      ["Tissage", "tissage", "Tapis et tissus", "🧶"],
      ["Bijoux", "bijoux", "Bijoux artisanaux", "💎"],
      ["Maroquinerie", "maroquinerie", "Produits en cuir", "👜"],
      ["Bois sculpté", "bois", "Bois sculpté", "🪵"],
      ["Zellige", "zellige", "Zellige marocain", "🔷"],
    ];

    for (const c of categories) {
      await db.query(
        "INSERT IGNORE INTO categories(nom,slug,description,icone) VALUES(?,?,?,?)",
        c,
      );
    }

    // ======================
    // Artisans
    // ======================

    const password = await bcrypt.hash("artisan123", 10);

    const artisans = [
      ["Benali", "Fatima", "fatima@artisana.ma", "Fès"],
      ["Ouchikh", "Hassan", "hassan@artisana.ma", "Marrakech"],
      ["Semlali", "Youssef", "youssef@artisana.ma", "Rabat"],
      ["Bensouda", "Aicha", "aicha@artisana.ma", "Casablanca"],
    ];

    const artisanIds = [];

    for (const artisan of artisans) {
      const [user] = await db.query(
        "SELECT id FROM utilisateurs WHERE email=?",
        [artisan[2]],
      );

      let userId;

      if (user.length) {
        userId = user[0].id;
      } else {
        const [insertUser] = await db.query(
          "INSERT INTO utilisateurs(nom,prenom,email,mot_de_passe,role,actif) VALUES(?,?,?,?, 'ARTISAN',TRUE)",
          [artisan[0], artisan[1], artisan[2], password],
        );

        userId = insertUser.insertId;
      }

      const [art] = await db.query(
        "SELECT id FROM artisans WHERE id_utilisateur=?",
        [userId],
      );

      let artisanId;

      if (art.length) {
        artisanId = art[0].id;
      } else {
        const [insertArtisan] = await db.query(
          `INSERT INTO artisans
          (id_utilisateur,boutique_nom,region,verifie,note_moyenne)
          VALUES(?,?,?,TRUE,4.8)`,
          [userId, artisan[1] + " " + artisan[0], artisan[3]],
        );

        artisanId = insertArtisan.insertId;
      }

      artisanIds.push(artisanId);
    }

    // ======================
    // Produits
    // ======================

    const produits = [
      {
        nom: "Tajine en poterie",
        description: "Tajine fabriqué à la main.",
        prix: 350,
        categorie: 1,
        artisan: 0,
        delai: 5,
        image: '["/uploads/produits/tajine.jpg"]',
      },

      {
        nom: "Tapis berbère",
        description: "Tapis tissé à la main.",
        prix: 1200,
        categorie: 2,
        artisan: 1,
        delai: 7,
        image: '["/uploads/produits/tapis.jpg"]',
      },

      {
        nom: "Bracelet Amazigh",
        description: "Bracelet traditionnel.",
        prix: 250,
        categorie: 3,
        artisan: 2,
        delai: 2,
        image: '["/uploads/produits/bracelet.jpg"]',
      },
    ];

    for (const p of produits) {
      const slug =
        p.nom
          .toLowerCase()
          .replace(/\s+/g, "-")
          .replace(/[^a-z0-9-]/g, "") +
        "-" +
        Math.random().toString(36).slice(2, 7);

      await db.query(
        `INSERT INTO produits
        (
          id_artisan,
          id_categorie,
          nom,
          description,
          prix,
          stock,
          statut,
          images,
          actif,
          delai_fabrication,
          slug
        )
        VALUES
        (
          ?,?,?,?,?,?,
          'APPROUVE',
          ?,
          TRUE,
          ?,
          ?
        )`,
        [
          artisanIds[p.artisan],
          p.categorie,
          p.nom,
          p.description,
          p.prix,
          20,
          p.image,
          p.delai,
          slug,
        ],
      );
    }

    res.json({
      message: "Seed terminé avec succès.",
      seeded: true,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: err.message,
    });
  }
}

module.exports = {
  getAll,
  getById,
  seed,
};
