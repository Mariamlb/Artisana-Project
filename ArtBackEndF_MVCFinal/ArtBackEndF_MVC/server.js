const express = require("express");
const cors    = require("cors");
const path    = require("path");
require("dotenv").config();
const paiementRoutes = require("./routes/paiementRoute");

const app  = express();
const PORT = process.env.PORT || 8000;

// ── CORS ──────────────────────────────────────────────────────────────
app.use(cors({
  origin: [
    process.env.FRONTEND_URL || "http://localhost:5173",
    "http://localhost:3000",
    "http://localhost:5174",
    "http://localhost:5175",
    "http://127.0.0.1:5173",
  ],
  credentials: true,
  methods: ["GET","POST","PUT","PATCH","DELETE","OPTIONS"],
  allowedHeaders: ["Content-Type","Authorization"],
}));

// ── BODY PARSER ───────────────────────────────────────────────────────
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// ── STATIC ────────────────────────────────────────────────────────────
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ── ROUTES ────────────────────────────────────────────────────────────
app.use("/api/auth",      require("./routes/auth"));         // login, register
app.use("/api/auth-artisan", require("./routes/authRoutesA"));
app.use("/api/produits",  require("./routes/produits"));
app.use("/api/paniers",   require("./routes/paniers"));
app.use("/api/commandes", require("./routes/commandes"));
app.use("/api/messages",  require("./routes/messages"));
app.use("/api/avis",      require("./routes/avis"));
app.use("/api/favoris",   require("./routes/favoris"));
app.use("/api/livreur",   require("./routes/livreur"));
app.use("/api/artisan",   require("./routes/artisanRoute"));
app.use("/api/admin",     require("./routes/adminRoute"));
app.use("/api/paiements", paiementRoutes);
// ── SEED ──────────────────────────────────────────────────────────────
app.post("/api/seed", require("./controllers/produitsController").seed);

// ── HEALTH CHECK ──────────────────────────────────────────────────────
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Artisana API 🎨", timestamp: new Date().toISOString() });
});

// ── 404 ───────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.method} ${req.url} non trouvée` });
});

// ── ERROR HANDLER ─────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error("Erreur serveur:", err);
  res.status(err.status || 500).json({ message: err.message || "Erreur interne du serveur" });
});

// ── START ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Artisana Backend → http://localhost:${PORT}`);
  console.log(`📦 API              → http://localhost:${PORT}/api`);
  console.log(`❤️  Health          → http://localhost:${PORT}/api/health\n`);
});

module.exports = app;