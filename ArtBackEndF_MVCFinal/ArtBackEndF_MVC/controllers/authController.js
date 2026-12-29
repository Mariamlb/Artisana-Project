const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const UserModel = require("../models/UserModel");
require("dotenv").config();

const JWT_SECRET = process.env.JWT_SECRET || "artisana_secret";
const JWT_EXPIRE  = process.env.JWT_EXPIRE  || "7d";

// POST /api/auth/register
async function register(req, res) {
  try {
    const { nom, prenom, email, motDePasse, telephone } = req.body;

    if (!nom || !prenom || !email || !motDePasse) {
      return res.status(400).json({ message: "Champs obligatoires manquants" });
    }

    const exists = await UserModel.emailExists(email);
    if (exists) {
      return res.status(409).json({ message: "Cet email est déjà utilisé" });
    }

    const hashedPwd = await bcrypt.hash(motDePasse, 12);
    const userId    = await UserModel.create({ nom, prenom, email, motDePasse: hashedPwd, telephone });

    const token = jwt.sign(
      { id: userId, email, role: "CLIENT", nom, prenom },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRE }
    );

    await UserModel.saveRefreshToken(userId, token);

    res.status(201).json({ token, id: userId, nom, prenom, email, role: "CLIENT", telephone });
  } catch (err) {
    console.error("register error:", err);
    res.status(500).json({ message: "Erreur serveur lors de l'inscription" });
  }
}

// POST /api/auth/login
async function login(req, res) {
  try {
    const { email, motDePasse } = req.body;

    if (!email || !motDePasse) {
      return res.status(400).json({ message: "Email et mot de passe requis" });
    }

    const user = await UserModel.findByEmail(email);
    if (!user) {
      return res.status(401).json({ message: "Email ou mot de passe incorrect" });
    }

    const valid = await bcrypt.compare(motDePasse, user.mot_de_passe);
    if (!valid) {
      return res.status(401).json({ message: "Email ou mot de passe incorrect" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role, nom: user.nom, prenom: user.prenom },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRE }
    );

    await UserModel.saveRefreshToken(user.id, token);

    res.json({
      token,
      id: user.id, nom: user.nom, prenom: user.prenom,
      email: user.email, role: user.role,
      telephone: user.telephone, photo: user.photo,
    });
  } catch (err) {
    console.error("login error:", err);
    res.status(500).json({ message: "Erreur serveur lors de la connexion" });
  }
}

// POST /api/auth/logout
async function logout(req, res) {
  try {
    const authHeader = req.headers["authorization"];
    if (authHeader) {
      const token = authHeader.split(" ")[1];
      try {
        const decoded = jwt.verify(token, JWT_SECRET);
        await UserModel.clearRefreshToken(decoded.id);
      } catch {}
    }
    res.json({ message: "Déconnexion réussie" });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
}

module.exports = { register, login, logout };
