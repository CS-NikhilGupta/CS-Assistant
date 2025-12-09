const express = require('express');
const router = express.Router();
const quotationController = require('../controllers/quotationController');
const { authMiddleware } = require('../middleware/authMiddleware');

router.get('/', authMiddleware, quotationController.getAllQuotations);
router.post('/', authMiddleware, quotationController.createQuotation);

module.exports = router;
