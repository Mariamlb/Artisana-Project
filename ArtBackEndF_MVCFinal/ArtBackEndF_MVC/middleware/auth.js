const jwt = require("jsonwebtoken");
require("dotenv").config();

const SECRET = process.env.JWT_SECRET || "artisana_secret";

// ── Token obligatoire ─────────────────────────────────────────────────
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Token manquant ou invalide" });
  }
  try {
    req.user = jwt.verify(authHeader.split(" ")[1], SECRET);
    next();
  } catch {
    return res.status(401).json({ message: "Token expiré ou invalide" });
  }
};

// Alias pour compatibilité avec l'ancien code MVC
const verifToken = authMiddleware;

// ── Token optionnel (routes publiques) ───────────────────────────────
const optionalAuth = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  if (authHeader?.startsWith("Bearer ")) {
    try {
      req.user = jwt.verify(authHeader.split(" ")[1], SECRET);
    } catch {}
  }
  next();
};

// ── Rôles ─────────────────────────────────────────────────────────────
const isAdmin = (req, res, next) => {
  if (req.user?.role === "ADMIN") return next();
  return res.status(403).json({ message: "Accès réservé à l'administrateur" });
};

const isArtisan = (req, res, next) => {
  if (req.user?.role === "ARTISAN") return next();
  return res.status(403).json({ message: "Accès réservé aux artisans" });
};

const isClient = (req, res, next) => {
  if (req.user?.role === "CLIENT") return next();
  return res.status(403).json({ message: "Accès réservé aux clients" });
};

module.exports = { authMiddleware, verifToken, optionalAuth, isAdmin, isArtisan, isClient };