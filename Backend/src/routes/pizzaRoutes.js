const express = require('express');
const router = express.Router();
const { getMenuPizzas } = require('../controllers/pizzaController');

router.get('/', getMenuPizzas);

module.exports = router;
