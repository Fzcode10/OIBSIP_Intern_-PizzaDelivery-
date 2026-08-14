const express = require('express');
const router = express.Router();
const { getBuilderOptions } = require('../controllers/inventoryController');

// Public route for the pizza builder (shows only in-stock options)
router.get('/options', getBuilderOptions);

module.exports = router;
