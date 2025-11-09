const express = require('express');
const { getRooms, createRoom } = require('../controllers/roomController');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, getRooms);
router.post('/create', auth, createRoom);

module.exports = router;