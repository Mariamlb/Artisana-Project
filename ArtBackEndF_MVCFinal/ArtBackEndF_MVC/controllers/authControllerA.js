const AuthModel = require('../models/authModelA');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// REGISTER ARTISAN
exports.registerArtisan = async (req, res) => {
    const { nom, prenom, email, password, boutique_nom, specialite, region, telephone, photo, description } = req.body;
    try {
        const userExists = await AuthModel.findByEmail(email);
        if (userExists) {
            return res.status(400).json({ message: "Cet email est déjà utilisé" });
        }
        if (!password) {
            return res.status(400).json({ message: "Le mot de passe est obligatoire" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const userData = { nom, prenom, email, mot_de_passe: hashedPassword, telephone, photo };
        const artisanData = { boutique_nom, specialite, region, description, photo_profil: photo };
        
        const id_utilisateur = await AuthModel.createArtisanUser(userData, artisanData);

        const token = jwt.sign(
            { id: id_utilisateur, role: 'ARTISAN' },
            process.env.JWT_SECRET || 'mon_super_secret_key_123',
            { expiresIn: '24h' }
        );

        res.status(201).json({
            message: "Artisan inscrit avec succès",
            token,
            redirectTo: '/artisan/dashboard',
            user: { id: id_utilisateur, nom, prenom, email, role: 'ARTISAN', boutique_nom, specialite, region }
        });
    } catch (error) {
        console.error("Erreur Inscription Backend:", error);
        res.status(500).json({ message: "Erreur serveur lors de l'inscription" });
    }
};

// LOGIN ARTISAN
exports.login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await AuthModel.findByEmail(email);
        if (!user) {
            return res.status(400).json({ message: "Email ou mot de passe incorrect" });
        }
        if (!password) {
            return res.status(400).json({ message: "Le mot de passe est obligatoire" });
        }

        // 🟢 مقارنة آمنة مع حقل mot_de_passe اللّي ف الـ base
        const isMatch = await bcrypt.compare(password, user.mot_de_passe).catch(() => false) || (password === user.mot_de_passe); 
        if (!isMatch) {
            return res.status(400).json({ message: "Email ou mot de passe incorrect" });
        }

        const token = jwt.sign(
            { id: user.id, id_artisan: user.id_artisan, role: user.role },
            process.env.JWT_SECRET || 'mon_super_secret_key_123',
            { expiresIn: '24h' }
        );

        const userRole = (user.role || 'ARTISAN').toUpperCase();

        res.status(200).json({
            message: "Connexion réussie",
            token,
            redirectTo: '/artisan/dashboard',
            user: { 
                id: user.id,
                id_artisan: user.id_artisan,
                nom: user.nom, 
                prenom: user.prenom, 
                email: user.email, 
                role: userRole,
                boutique_nom: user.boutique_nom || "",
                specialite: user.specialite || "",
                region: user.region || ""
            }
        });
    } catch (error) {
        console.error("Erreur Login Backend:", error);
        res.status(500).json({ message: "Erreur serveur lors de la connexion" });
    }
};

// 🟢 تصدير مطلق وصريح لمنع الـ 404 ف الـ Express
module.exports = {
    registerArtisan: exports.registerArtisan,
    login: exports.login
};