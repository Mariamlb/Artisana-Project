const express = require('express');
const router = express.Router();
const authController = require('../controllers/authControllerA');

router.post('/register-artisan', authController.registerArtisan);
router.post('/login', authController.login);

module.exports = router;