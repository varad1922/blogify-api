const express = require('express');
const postController = require('../controllers/post.controller.js');

const router = express.Router();

router.get('/', (req, res) => {
    res.send('Fetching all blog posts from the modular router!');
});
router.get('/:postId', postController.getPostById);


module.exports = router;

// In this file, we define a router for handling requests to the /posts endpoint. We set up a GET route that responds with a message indicating that all blog posts are being fetched. Finally, we export the router to be used in the main application file.