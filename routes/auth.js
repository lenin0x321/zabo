const express = require('express');
const router = express.Router();
const { signup, login } = require('../controllers/authController');
const { checksession } = require('../controllers/Services/Udemy');

router.post('/signup', signup);
router.post('/login', login);
// router.get('/udemy-session', checksession);

module.exports = router;
