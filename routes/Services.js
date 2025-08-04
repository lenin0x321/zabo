const express = require('express');
const router = express.Router();
const { checksession_udemy } = require('../controllers/Services/Udemy');

router.get('/udemy', checksession_udemy);
router.get('/netflix', require('../controllers/Services/Netflix').checksession);
router.get('/motionarray', require('../controllers/Services/MotionArray').checksession);
router.get('/leonardo', require('../controllers/Services/Leonardo').checksession);
router.get('/envato', require('../controllers/Services/Envato').checksession);
router.get('/skillshare', require('../controllers/Services/Skillshare').checksession);
router.get('/chatgpt', require('../controllers/Services/ChatGPT').checksession);
router.get('/blackbox-ai', require('../controllers/Services/Blackbox-AI').checksession);
router.get('/coursera', require('../controllers/Services/Coursera').checksession);
router.get('/renderforest', require('../controllers/Services/Renderforest').checksession);
router.get('/canva', require('../controllers/Services/Canva').checksession);
router.get('/you', require('../controllers/Services/You').checksession);
router.get('/bypassgpt', require('../controllers/Services/BypassGPT').checksession);
router.get('/capcut', require('../controllers/Services/Capcut').checksession);


module.exports = router;
