const express = require('express');
const { createPost } = require('../controllers/posts'); // using posts.js
const router = express.Router();

router.post('/create', createPost);

module.exports = router;
