const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.render('index', { title: 'Trang chủ - My Store' });
});

module.exports = router;