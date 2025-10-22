const express = require('express');
const router = express.Router();
const controller = require('../controllers/stringsController');

// 1. Create / Analyze string
router.post('/', controller.createString);

// 2. Get specific string
router.get('/:string_value', controller.getString);

// 3. Get all strings with filtering
router.get('/', controller.getAllStrings);

// 4. Natural language filtering
router.get('/filter-by-natural-language', controller.filterByNaturalLanguage);

// 5. Delete string
router.delete('/:string_value', controller.deleteString);

module.exports = router;
