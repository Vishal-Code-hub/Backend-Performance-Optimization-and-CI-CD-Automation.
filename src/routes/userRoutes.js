const express = require('express');
const { fetchUser } = require('../controllers/userController');

const router = express.Router();
router.get('/:id', fetchUser);

module.exports = router;