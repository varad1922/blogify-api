const express = require('express');
const {
  getAllPosts,
  getPostById
} = require('../controllers/posts.controller.js');

const router = express.Router();

// GET all posts
router.get('/', getAllPosts);

// GET post by ID
router.get('/:postId', getPostById);

module.exports = router;
